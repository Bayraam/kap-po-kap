const express = require('express');
const db = require('../db');
const { requireLogin } = require('../middleware/auth');
const { canDonate } = require('../shared/canDonate');

const router = express.Router();

const VALID_BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Fetch donor profile and calculate donation eligibility
router.get('/donor-profile', requireLogin, async (req, res, next) => {
    try {
        const [rows] = await db.query(
            'SELECT user_id, blood_type, city, last_donation_date FROM donor_profiles WHERE user_id = ?',
            [req.session.user.id]
        );

        if (rows.length === 0) {
            return res.json(null);
        }

        const profile = rows[0];
        const eligibility = canDonate(profile.last_donation_date);

        res.json({
            ...profile,
            ...eligibility, // adds allowed (boolean) and remainingDays (number)
        });
    } catch (err) {
        next(err);
    }
});

// Create or update donor profile (UPSERT)
router.put('/donor-profile', requireLogin, async (req, res, next) => {
    try {
        const { blood_type, city, last_donation_date } = req.body;
        const errors = [];

        if (!VALID_BLOOD_TYPES.includes(blood_type)) {
            errors.push('Please select a valid blood type.');
        }
        if (!city || !city.trim()) {
            errors.push('City is required.');
        }

        let cleanDate = null;
        if (last_donation_date) {
            const parsed = new Date(last_donation_date);
            const today = new Date();
            today.setHours(23, 59, 59, 999);

            if (isNaN(parsed.getTime())) {
                errors.push('Invalid last donation date.');
            } else if (parsed > today) {
                errors.push('Last donation date cannot be in the future.');
            } else {
                cleanDate = last_donation_date;
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        await db.query(
            `INSERT INTO donor_profiles (user_id, blood_type, city, last_donation_date)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               blood_type = VALUES(blood_type),
               city = VALUES(city),
               last_donation_date = VALUES(last_donation_date)`,
            [req.session.user.id, blood_type, city.trim(), cleanDate]
        );

        const eligibility = canDonate(cleanDate);

        res.json({
            message: 'Donor profile saved.',
            profile: {
                user_id: req.session.user.id,
                blood_type,
                city: city.trim(),
                last_donation_date: cleanDate,
                ...eligibility,
            },
        });
    } catch (err) {
        next(err);
    }
});

// Fetch approved active appeals matching the donor's blood type and city
router.get('/appeals-for-me', requireLogin, async (req, res, next) => {
    try {
        const userId = req.session.user.id;

        const [profiles] = await db.query(
            'SELECT blood_type, city, last_donation_date FROM donor_profiles WHERE user_id = ?',
            [userId]
        );

        if (profiles.length === 0) {
            return res.json({
                hasProfile: false,
                eligibility: null,
                appeals: [],
            });
        }

        const profile = profiles[0];
        const eligibility = canDonate(profile.last_donation_date);

        const [appeals] = await db.query(
            `SELECT id, blood_type, city, hospital, urgency, deadline, description, created_at
             FROM appeals
             WHERE status = 'approved'
               AND deadline >= CURDATE()
               AND blood_type = ?
               AND LOWER(city) = LOWER(?)
               AND user_id != ?
             ORDER BY FIELD(urgency, 'high', 'medium', 'low'), deadline ASC`,
            [profile.blood_type, profile.city, userId]
        );

        res.json({
            hasProfile: true,
            profile: {
                blood_type: profile.blood_type,
                city: profile.city,
            },
            eligibility,
            appeals,
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;