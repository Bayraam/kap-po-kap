const express = require('express');
const db = require('../db');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/admin/appeals', requireAdmin, async (req, res, next) => {
    try {
        const [appeals] = await db.query(
            `SELECT id, user_id, blood_type, city, hospital, urgency, deadline,
              description, phone, status, created_at
       FROM appeals
       WHERE status = 'pending'
       ORDER BY created_at ASC`
        );
        res.json(appeals);
    } catch (err) {
        next(err);
    }
});

function updateStatus(newStatus) {
    return async (req, res, next) => {
        try {
            const [result] = await db.query(
                `UPDATE appeals SET status = ?
                 WHERE id = ? AND status = 'pending'`,
                [newStatus, req.params.id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Pending appeal not found.' });
            }
            res.json({ message: `Appeal ${newStatus}.` });
        } catch (err) {
            next(err);
        }
    };
}

router.post('/admin/appeals/:id/approve', requireAdmin, updateStatus('approved'));
router.post('/admin/appeals/:id/reject', requireAdmin, updateStatus('rejected'));






module.exports = router;