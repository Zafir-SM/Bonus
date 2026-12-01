// config/passport.js - Passport Google and GitHub OAuth 2.0 strategies
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

// Save user ID into session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Retrieve full user object from session ID
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Google OAuth Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
    proxy: true // Required so Render HTTPS callback URLs resolve properly
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ provider: 'google', providerId: profile.id });
      if (!user) {
        user = await User.create({
          provider: 'google',
          providerId: profile.id,
          displayName: profile.displayName,
          email: profile.emails?.[0]?.value || ''
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));

// GitHub OAuth Strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: '/auth/github/callback',
    proxy: true
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ provider: 'github', providerId: profile.id });
      if (!user) {
        user = await User.create({
          provider: 'github',
          providerId: profile.id,
          displayName: profile.displayName || profile.username,
          email: profile.emails?.[0]?.value || ''
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));

module.exports = passport;