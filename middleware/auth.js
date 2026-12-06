// Pusti dalje samo prijavljene korisnike
function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
}

// Pusti dalje samo admina
function requireAdmin(req, res, next) {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).render('error', { message: 'Access denied.' });
    }
    next();
}

module.exports = { requireLogin, requireAdmin };