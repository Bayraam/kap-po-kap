const express = require('express');
const db = require('../db');
const { requireLogin } = require('../middleware/auth');

const router = express.Router();

// Javna lista nadolazećih akcija darivanja krvi (s opcionalnim filterom po gradu)
router.get('/drives', async (req, res, next) => {
    try {
        const { city } = req.query;
        let sql = `
            SELECT d.id, d.title, d.city, d.location, d.drive_date, d.description, d.created_at,
                   u.full_name AS organizer_name
            FROM drives d
            JOIN users u ON u.id = d.created_by
            WHERE d.drive_date >= CURDATE()
        `;
        const params = [];

        if (city && city.trim()) {
            sql += ' AND d.city LIKE ?';
            params.push(`%${city.trim()}%`);
        }

        sql += ' ORDER BY d.drive_date ASC';

        const [drives] = await db.query(sql, params);
        res.json(drives);
    } catch (err) {
        next(err);
    }
});

// Detalji jedne akcije darivanja krvi
router.get('/drives/:id', async (req, res, next) => {
    try {
        const [rows] = await db.query(
            `SELECT d.id, d.created_by, d.title, d.city, d.location, d.drive_date,
                    d.description, d.created_at, u.full_name AS organizer_name
             FROM drives d
             JOIN users u ON u.id = d.created_by
             WHERE d.id = ?`,
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Blood drive not found.' });
        }

        res.json(rows[0]);
    } catch (err) {
        next(err);
    }
});

// Kreiranje nove akcije darivanja krvi (samo prijavljeni korisnici)
router.post('/drives', requireAdmin, async (req, res, next) => {
    try {
        const { title, city, location, drive_date, description } = req.body;
        const errors = [];

        if (!title || !title.trim()) errors.push('Title is required.');
        if (!city || !city.trim()) errors.push('City is required.');
        if (!location || !location.trim()) errors.push('Location is required.');

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (!drive_date || isNaN(new Date(drive_date)) || new Date(drive_date) < today) {
            errors.push('Drive date must be today or a future date.');
        }

        if ((description || '').length > 1000) {
            errors.push('Description must be at most 1000 characters.');
        }

        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        const [result] = await db.query(
            `INSERT INTO drives (created_by, title, city, location, drive_date, description)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
                req.session.user.id,
                title.trim(),
                city.trim(),
                location.trim(),
                drive_date,
                (description || '').trim() || null,
            ]
        );

        res.status(201).json({
            id: result.insertId,
            message: 'Blood drive created successfully.',
        });
    } catch (err) {
        next(err);
    }
});



module.exports = router;