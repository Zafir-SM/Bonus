// middleware/auth.js - Protects Create, Update, and Delete routes from unauthenticated access
module.exports = {
  ensureAuth: (req, res, next) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.redirect('/auth/login');
  }
};