// app.js - Main application entry point with session and Passport OAuth setup
require('dotenv').config();

const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const session = require('express-session');
const passport = require('passport');
const connectDB = require('./config/db');

// Connect to MongoDB and load Passport strategies
connectDB();
require('./config/passport');

const indexRouter = require('./routes/index');
const exercisesRouter = require('./routes/exercises');
const authRouter = require('./routes/auth');

const app = express();
app.set('trust proxy', 1); // Needed for secure cookies/callbacks behind Render proxy

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
app.use('/bootstrap-icons', express.static(path.join(__dirname, 'node_modules/bootstrap-icons/font')));

// Session & Passport middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'ironindex_secret_key',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Make logged-in user available in every EJS template
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});

// Routes
app.use('/', indexRouter);
app.use('/exercises', exercisesRouter);
app.use('/auth', authRouter);

app.use((req, res, next) => {
  next(createError(404));
});

app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;