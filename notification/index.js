

// Notification microservice for sending emails
require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json()); // Parse JSON bodies

// Configure your Gmail SMTP credentials from .env
const transporter = nodemailer.createTransport({
  service: process.env.SERVICE,
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASSWORD,
  },
});


/**
 * POST /send-email
 * Receives: { to: string, subject: string, text: string }
 * Sends an email using Nodemailer
 * Returns: { success: boolean, error?: string }
 */
app.post('/send-email', async (req, res) => {
  const { to, subject, text } = req.body;
  // Log the incoming request for debugging
  console.log('[Notification] Received request:', { to, subject, text });
  // Input validation
  if (!to || !subject || !text) {
    console.error('[Notification] Missing fields:', { to, subject, text });
    return res.status(400).json({ success: false, error: 'Missing fields: to, subject, and text are required.' });
  }
  try {
    // Send the email
    const info = await transporter.sendMail({
      from: `"Microservice Demo" <${process.env.EMAIL_USERNAME}>`, // Sender name and email from env
      to,
      subject,
      text
    });
    // Log the result from nodemailer
    console.log('[Notification] Email sent:', info.response);
    res.json({ success: true });
  } catch (err) {
    // Log detailed error
    console.error('[Notification] Error sending email:', err);
    res.status(500).json({ success: false, error: 'Failed to send email: ' + err.message });
  }
});

// Health check endpoint (optional)
app.get('/', (req, res) => {
  res.send('Notification service is running.');
});

// Start the notification service
const PORT = process.env.NOTIFICATION_PORT ? parseInt(process.env.NOTIFICATION_PORT) : 6000;
app.listen(PORT, () => console.log(`Notification server running on port ${PORT}`));