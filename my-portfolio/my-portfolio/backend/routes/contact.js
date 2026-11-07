const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const db = require('../db');

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

function formatContact(row) {
  if (!row) return null;
  return {
    _id: String(row.id),
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    status: row.status,
    createdAt: row.createdAt
  };
}

// POST - Submit contact form
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 1000 })
  ],
  async (req, res) => {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const { name, email, message } = req.body;

      // Save to SQLite
      const stmt = db.prepare(`
        INSERT INTO contacts (name, email, message, status)
        VALUES (?, ?, ?, 'new')
      `);
      const info = stmt.run(name, email, message);

      // Send email notification
      try {
        if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
          await transporter.sendMail({
            from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
            to: process.env.EMAIL_TO || process.env.EMAIL_USER,
            subject: `New Contact Form Submission from ${name}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Message:</strong></p>
              <p>${message}</p>
              <hr>
              <p><small>Received at: ${new Date().toLocaleString()}</small></p>
            `
          });
        }
      } catch (emailError) {
        console.error('Email sending failed (message still saved in database):', emailError.message);
      }

      res.status(201).json({
        success: true,
        message: 'Message sent successfully! I will get back to you soon.'
      });
    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to send message. Please try again later.'
      });
    }
  }
);

// GET - Get all contact messages
router.get('/', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM contacts ORDER BY createdAt DESC').all();
    const formatted = rows.map(formatContact);

    res.json({
      success: true,
      count: formatted.length,
      data: formatted
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contacts'
    });
  }
});

// PATCH - Update contact status
router.patch('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const existing = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    db.prepare('UPDATE contacts SET status = ? WHERE id = ?').run(status, req.params.id);
    const updated = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id);

    res.json({
      success: true,
      data: formatContact(updated)
    });
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update contact'
    });
  }
});

module.exports = router;
