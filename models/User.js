// models/User.js - Mongoose schema for OAuth authenticated users
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  provider: { type: String, required: true }, // 'google' or 'github'
  providerId: { type: String, required: true },
  displayName: { type: String, required: true },
  email: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);