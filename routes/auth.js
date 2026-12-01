// routes/auth.js - Authentication routes for Google, GitHub, and Logout
const express = require('express');
const passport = require('passport');
const router = express.Router();

// Render login options page
router.get('/login', (req, res) => {
  res.render('login', { title: 'Sign In' });
});

// Google OAuth triggers
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/auth/login' }),
  (req, res) => res.redirect('/exercises')
);

// GitHub OAuth triggers
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: '/auth/login' }),
  (req, res) => res.redirect('/exercises')
);

// Logout route
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/');
  });
});

module.exports = router;