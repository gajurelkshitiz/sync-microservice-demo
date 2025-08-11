# Microservice Frontend

## Setup

1. Install dependencies:
   ```sh
   cd frontend
   npm install
   ```
2. Start the frontend dev server:
   ```sh
   npm run dev
   ```
   The app will run at http://localhost:5173

## Integration
- The frontend expects your backend at http://localhost:3000 and notification service at http://localhost:4000.
- Adjust the URLs in `App.jsx` if your services run on different ports.

## Usage
- Click "Call Backend" to hit the backend service.
- Click "Call Notification" to hit the notification service.

---

This is a minimal React UI for your microservice project.
