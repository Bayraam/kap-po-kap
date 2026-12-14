const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/register', async (req, res, next) => {
    try {
        const { full_name, email, password } = req.body;
        const errors = [];

        if (!full_name || !full_name.trim()) errors.push('Name is required.');
        if (!EMAIL_PATTERN.test(email || '')) errors.push('Please enter a valid email.');
        if (!password || password.length < 6) errors.push('Password must have at least 6 characters.');

        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const [result] = await db.query(
            `INSERT IGNORE INTO users (full_name, email, password_hash, role)
             VALUES (?, ?, ?, 'user')`,
            [full_name.trim(), email.trim().toLowerCase(), passwordHash]
        );
        if (result.affectedRows === 0) {
            return res.status(409).json({ errors: ['This email is already registered.'] });
        }

        req.session.user = { id: result.insertId, role: 'user' };
        res.status(201).json({ id: result.insertId, role: 'user' });
    } catch (err) {
        next(err);
    }
});



router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const [users] = await db.query(
            'SELECT id, full_name, password_hash, role FROM users WHERE email = ?',
            [(email || '').trim().toLowerCase()]
        );

        const user = users[0];
        const passwordMatches = user && (await bcrypt.compare(password || '', user.password_hash));
        if (!passwordMatches) {
            return res.status(401).json({ error: 'Wrong email or password.' });
        }

        req.session.user = { id: user.id, role: user.role };
        res.json({ id: user.id, full_name: user.full_name, role: user.role });
    } catch (err) {
        next(err);
    }
});

router.post('/logout', (req, res, next) => {
    req.session.destroy((err) => {
        if (err) return next(err);
        res.clearCookie('connect.sid');
        res.json({ message: 'Logged out.' });
    });
});

router.get('/me', async (req, res, next) => {
    try {
        if (!req.session.user) {
            return res.json(null);
        }
        const [users] = await db.query(
            'SELECT id, full_name, role FROM users WHERE id = ?',
            [req.session.user.id]
        );
        res.json(users[0] || null);
    } catch (err) {
        next(err);
    }
});


module.exports = router;