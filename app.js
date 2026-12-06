require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

// Kažemo Expressu da stranice pravi pomoću EJS-a i gdje su
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Čitanje podataka iz formi i služenje CSS-a
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Pamćenje ko je prijavljen
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
}));

// PRIVREMENO: lažni korisnik dok kolega ne napravi login. OBRISATI pri spajanju.
app.use((req, res, next) => {
    if (!req.session.user) req.session.user = { id: 1, role: 'admin' };
    next();
});

// Daje svim stranicama pristup podatku o korisniku
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

app.get('/', (req, res) => res.render('home'));


const appealRoutes = require('./routes/appeals');
app.use('/', appealRoutes);

// Ovdje će ići tvoje rute (apeli, admin...)


// Ako nijedna ruta ne odgovara: stranica 404
app.use((req, res) => {
    res.status(404).render('error', { message: 'Page not found.' });
});

// Ako se desi greška u kodu: stranica 500
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('error', { message: 'Something went wrong.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));