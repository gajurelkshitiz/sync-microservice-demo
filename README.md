# Microservice Email Notification System

This project demonstrates a simple microservice architecture using Node.js and React, where a user can send themselves an email notification through a web interface. The system is split into three main services:

- **Frontend** (React + Vite)
- **Backend API** (Express)
- **Notification Service** (Express + Nodemailer)

Each service is isolated, runs independently, and communicates synchronously over HTTP.

---

## 1. Frontend (`frontend/`)

- **Tech:** React, Vite
- **Role:** Provides a user interface for sending email notifications.
- **How it works:**
  - User enters their Gmail address, subject, and message in a form.
  - On submit, the frontend sends a POST request to the backend API (`/api/send-email`).
  - The backend API URL is configurable via `.env` (`VITE_API_URL`).
  - Displays success or error messages based on the backend response.
- **Dev command:** `npm run dev`

---

## 2. Backend (`backend/`)

- **Tech:** Node.js, Express
- **Role:** Acts as an API gateway and validation layer between the frontend and the notification service.
- **How it works:**
  - Exposes a POST endpoint `/api/send-email`.
  - Receives email, subject, and message from the frontend.
  - Validates the input (checks for missing fields and valid email format).
  - Forwards the request to the notification service (`/send-email`) using Axios.
  - Returns the notification service's response to the frontend.
  - All URLs and ports are configurable via `.env`.
- **Dev command:** `npm run dev`

---

## 3. Notification Service (`notification/`)

- **Tech:** Node.js, Express, Nodemailer
- **Role:** Handles the actual sending of emails using Gmail SMTP.
- **How it works:**
  - Exposes a POST endpoint `/send-email`.
  - Receives email, subject, and message from the backend.
  - Uses Nodemailer to send the email via Gmail SMTP.
  - Returns success or error status.
  - All SMTP credentials and port are set in `.env` (never hardcoded).
- **Dev command:** `npm run dev`

---

## Synchronous Communication

All communication between services is **synchronous** and happens over HTTP:

1. **Frontend → Backend:**
   - The frontend sends a POST request to the backend and waits for a response.
2. **Backend → Notification Service:**
   - The backend, upon receiving the request, immediately forwards it to the notification service and waits for its response.
3. **Notification Service → Gmail SMTP:**
   - The notification service sends the email and waits for Gmail's SMTP server to respond.
4. **Responses propagate back up the chain** so the user sees the result in the frontend UI.

This means each service waits for the next one to finish before responding, ensuring the user gets immediate feedback about success or failure.

---

## How to Run

1. **Install dependencies in each directory:**
   ```sh
   cd frontend && npm install
   cd ../backend && npm install
   cd ../notification && npm install
   ```
2. **Set up `.env` files in each directory** (see sample `.env` in each folder).
3. **Start each service in a separate terminal:**
   ```sh
   cd notification && npm run dev
   cd ../backend && npm run dev
   cd ../frontend && npm run dev
   ```
4. **Open the frontend in your browser** (usually at http://localhost:5173).

---

## Services Overview

| Service        | Port   | Main Role                | Key Endpoint(s)         |
| -------------- | ------ | ------------------------ | ----------------------- |
| Frontend       | 5173   | User interface           | N/A                     |
| Backend        | 5000   | API & proxy to notifier  | POST /api/send-email    |
| Notification   | 6000   | Sends emails             | POST /send-email        |

---

## Security Notes
- **Never commit real credentials to version control.** Use `.env` files and `.gitignore`.
- Use Gmail App Passwords, not your real Gmail password.
- This is a demo; for production, add authentication, rate limiting, and better error handling.

---

## Learning Points
- **Microservice separation:** Each service is independent and can be scaled or replaced.
- **Synchronous HTTP communication:** Each service waits for the next, making debugging and tracing easy.
- **Environment-based configuration:** All secrets and ports are in `.env` files for security and flexibility.
- **Frontend-backend separation:** The UI is decoupled from the backend logic.

---

Happy learning!
