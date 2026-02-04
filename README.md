# 🔐 Authentication Application (Node.js + React)

A full-stack **Authentication System** built using **Node.js, Express, JWT, and React**.  
This project implements secure user authentication with email verification, password reset, and token-based authorization.

---

## 🚀 Features

### ✅ Authentication
- User Registration
- User Login
- Secure Logout
- JWT-based Authentication
- Access & Refresh Token mechanism

### 📧 Email Verification
- Email verification on registration
- Resend verification email
- Secure verification token handling

### 🔑 Password Management
- Forgot Password
- Reset Password using token
- Change password (authenticated users)

### 👤 User Management
- Get current logged-in user
- Protected routes using JWT middleware

---

## 🛠 Tech Stack

### Backend
- **Node.js**
- **Express.js**
- **JWT (JSON Web Tokens)**
- **MongoDB / Mongoose**
- **Cookie-based Authentication**
- **Nodemailer** (for email services)

### Frontend
- **React (Vite)**
- **Axios**
- **React Router DOM**
- **Context API** (Auth state)

## 📂 Project Structure

Authentication/ 

├── server/
│ ├── src/
│ │ ├── controllers/
│ │ ├── middlewares/
│ │ ├── routes/
│ │ ├── utils/
│ │ └── app.js
│ └── server.js
│
├── client/
│ ├── src/
│ │ ├── api/
│ │ ├── auth/
│ │ ├── pages/
│ │ └── App.jsx
│ └── main.jsx
│
└── README.md




## 🔐 API Routes

### Public Routes (No JWT Required)
- `POST /register`
- `POST /login`
- `POST /verify-email/:verificationToken`
- `POST /refresh-token`
- `POST /forgot-password`
- `POST /reset-password/:resetToken`

### Protected Routes (JWT Required)
- `POST /logout`
- `POST /current-user`
- `POST /change-password`
- `POST /resend-email-verification`

---

## 🧠 Authentication Flow

1. User registers → verification email sent
2. User verifies email via token
3. User logs in → JWT stored in **httpOnly cookie**
4. Protected routes validated using `verifyJWT` middleware
5. Refresh token used for session continuity

---

## ⚙️ Environment Variables

Create a `.env` file in `server/`:

```env
PORT=5000
CORS_ORIGIN=*
MONGO_URI=your_database_url
ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY
MAILTRAP_SMTP_HOST
MAILTRAP_SMTP_PORT
MAILTRAP_SMTP_USER
MAILTRAP_SMTP_PASS
FORGOT_PASSWORD_REDIRECT_URL
CLIENT_URL=http://localhost:XXXX

