require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');

const app = express();

const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: clientOrigin, credentials: true }));
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
    },
}));

const appealRoutes = require('./routes/appeals');
app.use('/api', appealRoutes);

const adminRoutes = require('./routes/admin');
app.use('/api', adminRoutes);

const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);

const donorRoutes = require('./routes/donor');
app.use('/api', donorRoutes);

const driveRoutes = require('./routes/drives');
app.use('/api', driveRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Not found.' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));