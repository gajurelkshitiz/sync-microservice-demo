

// Backend API for microservice demo
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors()); // Allow cross-origin requests from frontend
app.use(express.json()); // Parse JSON bodies

const PORT = process.env.BACKEND_PORT || 5000;
const NOTIFICATION_URL = process.env.NOTIFICATION_URL || 'http://localhost:6000';

/**
 * POST /api/send-email
 * Receives: { to: string, subject: string, text: string }
 * Forwards the request to the notification service
 * Returns: { success: boolean, error?: string }
 */
app.post('/api/send-email', async (req, res) => {
  const { to, subject, text } = req.body;
  // Log the incoming request for debugging
  console.log('[Backend] Received request:', { to, subject, text });
  // Input validation
  if (!to || !subject || !text) {
    console.error('[Backend] Missing fields:', { to, subject, text });
    return res.status(400).json({ success: false, error: 'Missing fields: to, subject, and text are required.' });
  }
  if (!/^\S+@\S+\.\S+$/.test(to)) {
    console.error('[Backend] Invalid email address:', to);
    return res.status(400).json({ success: false, error: 'Invalid email address format.' });
  }
  try {
    console.log('[Backend] Before Sending message to the notification server.')
    // Forward the request to the notification microservice
    const notifRes = await axios.post(`${NOTIFICATION_URL}/send-email`, { to, subject, text });
    // Log the response from notification service
    console.log('[Backend] Notification service response:', notifRes.data);
    res.json({ success: notifRes.data.success, error: notifRes.data.error });
  } catch (err) {
    // Log detailed error
    if (err.response) {
      // Notification service responded with error
      console.error('[Backend] Notification service error:', err.response.data);
      res.status(502).json({ success: false, error: 'Notification service error: ' + (err.response.data.error || 'Unknown error') });
    } else if (err.request) {
      // No response from notification service
      console.error('[Backend] No response from notification service:', err.request);
      res.status(504).json({ success: false, error: 'No response from notification service.' });
    } else {
      // Other errors
      console.error('[Backend] Error:', err.message);
      res.status(500).json({ success: false, error: 'Internal server error: ' + err.message });
    }
  }
});

// Health check endpoint (optional, for debugging)
app.get('/', (req, res) => {
  res.send('Backend API is running.');
});

// Start the backend server
app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));