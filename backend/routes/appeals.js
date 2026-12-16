const express = require('express');
const db = require('../db');
const { requireLogin } = require('../middleware/auth');
const { canDonate } = require('../shared/canDonate');

const router = express.Router();

const VALID_BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const VALID_URGENCY = ['low', 'medium', 'high'];

// Submit a new appeal: validation + database insert
router.post('/appeals', requireLogin, async (req, res, next) => {
    try {
        const { blood_type, city, hospital, urgency, deadline, description, phone } = req.body;
        const errors = [];

        if (!VALID_BLOOD_TYPES.includes(blood_type)) errors.push('Please choose a valid blood type.');
        if (!city || !city.trim()) errors.push('City is required.');
        if (!hospital || !hospital.trim()) errors.push('Hospital is required.');
        if (!VALID_URGENCY.includes(urgency)) errors.push('Please choose a valid urgency.');

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (!deadline || isNaN(new Date(deadline)) || new Date(deadline) < today) {
            errors.push('Deadline must be today or a future date.');
        }

        if (!/^[0-9 +\-]{6,20}$/.test(phone || '')) {
            errors.push('Phone must contain only digits, spaces, + or - (6 to 20 characters).');
        }
        if ((description || '').length > 500) errors.push('Description must be at most 500 characters.');

        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        await db.query(
            `INSERT INTO appeals (user_id, blood_type, city, hospital, urgency, deadline, description, phone, status)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
            [
                req.session.user.id,
                blood_type,
                city.trim(),
                hospital.trim(),
                urgency,
                deadline,
                (description || '').trim() || null,
                phone.trim(),
            ]
        );

        res.status(201).json({ message: 'Appeal submitted for approval.' });
    } catch (err) {
        next(err);
    }
});

// List of current user's appeals (all statuses) with response count
router.get('/my-appeals', requireLogin, async (req, res, next) => {
    try {
        const [appeals] = await db.query(
            `SELECT a.id, a.blood_type, a.city, a.hospital, a.urgency, a.deadline,
                    a.status, a.created_at, COUNT(r.id) AS response_count
             FROM appeals a
             LEFT JOIN responses r ON r.appeal_id = a.id
             WHERE a.user_id = ?
             GROUP BY a.id
             ORDER BY a.created_at DESC`,
            [req.session.user.id]
        );
        res.json(appeals);
    } catch (err) {
        next(err);
    }
});

// Close an appeal (owner only, approved appeals only)
router.post('/appeals/:id/close', requireLogin, async (req, res, next) => {
    try {
        const [result] = await db.query(
            `UPDATE appeals SET status = 'closed'
             WHERE id = ? AND user_id = ? AND status = 'approved'`,
            [req.params.id, req.session.user.id]
        );
        if (result.affectedRows === 0) {
            return res.status(403).json({ error: 'You cannot close this appeal.' });
        }
        res.json({ message: 'Appeal closed.' });
    } catch (err) {
        next(err);
    }
});

// Public list of active approved appeals with optional blood type and city filters
router.get('/appeals', async (req, res, next) => {
    try {
        const { blood_type, city } = req.query;
        let sql = `SELECT id, blood_type, city, hospital, urgency, deadline, description, created_at
                   FROM appeals
                   WHERE status = 'approved' AND deadline >= CURDATE()`;
        const params = [];

        if (blood_type) {
            sql += ' AND blood_type = ?';
            params.push(blood_type);
        }
        if (city) {
            sql += ' AND city LIKE ?';
            params.push(`%${city}%`);
        }
        sql += ` ORDER BY FIELD(urgency, 'high', 'medium', 'low'), deadline ASC`;

        const [appeals] = await db.query(sql, params);
        res.json(appeals);
    } catch (err) {
        next(err);
    }
});

// Appeal details (phone is exposed only to owner, admin, or responded donor)
router.get('/appeals/:id', async (req, res, next) => {
    try {
        const [rows] = await db.query(
            `SELECT id, user_id, blood_type, city, hospital, urgency, deadline,
                    description, status, created_at
             FROM appeals
             WHERE id = ?`,
            [req.params.id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Appeal not found.' });
        }
        const appeal = rows[0];

        const user = req.session.user;
        const isOwner = user && appeal.user_id === user.id;
        const isAdmin = user && user.role === 'admin';

        if (appeal.status !== 'approved' && !isOwner && !isAdmin) {
            return res.status(404).json({ error: 'Appeal not found.' });
        }

        let hasResponded = false;
        if (user) {
            const [responses] = await db.query(
                'SELECT id FROM responses WHERE appeal_id = ? AND donor_id = ?',
                [appeal.id, user.id]
            );
            hasResponded = responses.length > 0;
        }

        if (isOwner || isAdmin || hasResponded) {
            const [phoneRows] = await db.query(
                'SELECT phone FROM appeals WHERE id = ?',
                [appeal.id]
            );
            appeal.phone = phoneRows[0].phone;
        }

        res.json({ ...appeal, hasResponded, isOwner: Boolean(isOwner) });
    } catch (err) {
        next(err);
    }
});

// Donor response to an approved appeal (enforces donor profile and 90-day eligibility)
router.post('/appeals/:id/respond', requireLogin, async (req, res, next) => {
    try {
        const userId = req.session.user.id;

        const [appeals] = await db.query(
            `SELECT id, user_id FROM appeals WHERE id = ? AND status = 'approved'`,
            [req.params.id]
        );
        if (appeals.length === 0) {
            return res.status(404).json({ error: 'Appeal not found.' });
        }
        if (appeals[0].user_id === userId) {
            return res.status(403).json({ error: 'You cannot respond to your own appeal.' });
        }

        const [profiles] = await db.query(
            'SELECT last_donation_date FROM donor_profiles WHERE user_id = ?',
            [userId]
        );
        if (profiles.length === 0) {
            return res.status(400).json({ error: 'Please create your donor profile first.' });
        }

        const { allowed, remainingDays } = canDonate(profiles[0].last_donation_date);
        if (!allowed) {
            return res.status(403).json({
                error: `You can donate again in ${remainingDays} days.`,
                remainingDays,
            });
        }

        const [result] = await db.query(
            'INSERT IGNORE INTO responses (appeal_id, donor_id) VALUES (?, ?)',
            [appeals[0].id, userId]
        );
        if (result.affectedRows === 0) {
            return res.status(409).json({ error: 'You have already responded to this appeal.' });
        }

        res.status(201).json({ message: 'Thank you! The contact phone is now visible.' });
    } catch (err) {
        next(err);
    }
});

// List of donors who responded to an appeal (owner or admin only)
router.get('/appeals/:id/responses', requireLogin, async (req, res, next) => {
    try {
        const user = req.session.user;

        const [appeals] = await db.query(
            'SELECT user_id FROM appeals WHERE id = ?',
            [req.params.id]
        );
        if (appeals.length === 0) {
            return res.status(404).json({ error: 'Appeal not found.' });
        }
        if (appeals[0].user_id !== user.id && user.role !== 'admin') {
            return res.status(403).json({ error: 'Access denied.' });
        }

        const [responses] = await db.query(
            `SELECT u.full_name, dp.blood_type, dp.city, r.created_at
             FROM responses r
             JOIN users u ON u.id = r.donor_id
             JOIN donor_profiles dp ON dp.user_id = r.donor_id
             WHERE r.appeal_id = ?
             ORDER BY r.created_at ASC`,
            [req.params.id]
        );
        res.json(responses);
    } catch (err) {
        next(err);
    }
});

module.exports = router;