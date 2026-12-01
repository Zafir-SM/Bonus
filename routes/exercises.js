// routes/exercises.js - Public Read + Protected Create, Update, Delete
const express = require('express');
const router = express.Router();
const Exercise = require('../models/Exercise');
const { ensureAuth } = require('../middleware/auth');

// PUBLIC READ: Anyone can view all exercises
router.get('/', async (req, res, next) => {
  try {
    const exercises = await Exercise.find().sort({ createdAt: -1 });
    res.render('exercises/index', { title: 'Exercise Directory', exercises });
  } catch (err) {
    next(err);
  }
});

// PROTECTED CREATE: Only logged-in users can add exercises
router.get('/add', ensureAuth, (req, res) => {
  res.render('exercises/add', { title: 'Add Exercise' });
});

router.post('/add', ensureAuth, async (req, res, next) => {
  try {
    await Exercise.create(req.body);
    res.redirect('/exercises');
  } catch (err) {
    next(err);
  }
});

// PROTECTED UPDATE: Only logged-in users can edit exercises
router.get('/edit/:id', ensureAuth, async (req, res, next) => {
  try {
    const exercise = await Exercise.findById(req.params.id);
    res.render('exercises/edit', { title: 'Edit Exercise', exercise });
  } catch (err) {
    next(err);
  }
});

router.post('/edit/:id', ensureAuth, async (req, res, next) => {
  try {
    await Exercise.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/exercises');
  } catch (err) {
    next(err);
  }
});

// PROTECTED DELETE: Only logged-in users can delete exercises
router.get('/delete/:id', ensureAuth, async (req, res, next) => {
  try {
    await Exercise.findByIdAndDelete(req.params.id);
    res.redirect('/exercises');
  } catch (err) {
    next(err);
  }
});

module.exports = router;