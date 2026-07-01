const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// This runs when someone submits the form
router.post('/', async (req, res) => {
  try {
    // Get the data from the form
    const { name, email, phone, message } = req.body;

    // Save it to MongoDB
    const newMessage = new Contact({ name, email, phone, message });
    await newMessage.save();

    // Send success response back
    res.json({ success: true, message: 'Message received!' });

  } catch (error) {
    res.json({ success: false, message: 'Something went wrong!' });
  }
});

module.exports = router;
