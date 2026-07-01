const mongoose = require('mongoose');

// This defines what data we save
const contactSchema = new mongoose.Schema({
  name:    { type: String },
  email:   { type: String },
  phone:   { type: String },
  message: { type: String },
  date:    { type: Date, default: Date.now }
});

module.exports = mongoose.model('Contact', contactSchema);
