const express = require('express');
const db = require('../db');
const { requireLogin } = require('../middleware/auth');

const router = express.Router();

const VALID_BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const VALID_URGENCY = ['low', 'medium', 'high'];

// Prikaz prazne forme
router.get('/appeals/new', requireLogin, (req, res) => {
    res.render('appeals/new', { errors: [], form: {} });
});

// Prijem forme: validacija + upis u bazu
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
            return res.status(400).render('appeals/new', { errors, form: req.body });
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

        res.redirect('/my-appeals');
    } catch (err) {
        next(err);
    }
});

module.exports = router;