
import React, { useState } from 'react';

// Main App component for sending email notifications
function App() {
  // State for form fields
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  // State for UI feedback
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // Handles form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);
    // Basic validation
    if (!email || !subject || !message) {
      setStatus("Please fill in all fields.");
      setLoading(false);
      return;
    }
    try {
      // Send data to backend API (URL from .env)
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/api/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: email, subject, text: message })
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Email sent successfully!");
        setEmail(""); setSubject(""); setMessage("");
      } else {
        setStatus("Failed to send email: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      setStatus("Error connecting to backend.");
    }
    setLoading(false);
  };

  // Simple, modern UI with comments for learning
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f5f6fa' }}>
      <div style={{ background: '#fff', padding: 32, borderRadius: 12, boxShadow: '0 2px 12px #0001', width: 350 }}>
        <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Send Yourself a Gmail Notification</h2>
        {/* Email Notification Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: 4 }}>Your Gmail Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@gmail.com"
              style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
              required
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="subject" style={{ display: 'block', marginBottom: 4 }}>Subject</label>
            <input
              id="subject"
              type="text"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="Notification Subject"
              style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
              required
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="message" style={{ display: 'block', marginBottom: 4 }}>Message</label>
            <textarea
              id="message"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your message here..."
              rows={4}
              style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc', resize: 'vertical' }}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{ width: '100%', padding: 10, borderRadius: 4, background: '#1976d2', color: '#fff', border: 'none', fontWeight: 'bold', fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Sending...' : 'Send Notification'}
          </button>
        </form>
        {/* Status message */}
        {status && <div style={{ marginTop: 18, color: status.includes('success') ? 'green' : 'crimson', textAlign: 'center' }}>{status}</div>}
      </div>
      {/* Footer for learning purpose */}
      <div style={{ marginTop: 32, color: '#888', fontSize: 14 }}>
        Microservice Demo &mdash; Frontend &mdash; <span style={{ fontStyle: 'italic' }}>React + Vite</span>
      </div>
    </div>
  );
}

export default App;
