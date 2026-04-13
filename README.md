<div align="center">

# MERN Backend Authentication System

### A secure, production-ready authentication backend built with Node.js, Express, and MongoDB — featuring JWT-based login, protected routes, and password hashing.

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-Framework-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-Authentication-FB015B?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](#)
[![bcrypt](https://img.shields.io/badge/bcrypt-Password%20Hashing-7952B3?style=for-the-badge)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](License)

</div>

---

## Overview

Authentication is the backbone of any secure web application. This project implements a **complete, production-ready authentication system** for the MERN stack — handling everything from user registration and login to JWT token generation and protected route access.

Built entirely with **Node.js, Express, and MongoDB**, the system follows clean MVC architecture with dedicated layers for routes, models, and middleware. It's designed to serve as a **plug-and-play auth backend** for any MERN stack project.

---

## Features

- **User Registration** — Create accounts with hashed password storage
- **Secure Login** — Authenticate users and issue signed JWT tokens
- **Protected Routes** — Middleware-based route guarding with JWT verification
- **Password Hashing** — Passwords stored securely using bcrypt
- **MongoDB Integration** — Persistent user data via Mongoose ODM
- **Clean MVC Structure** — Separated routes, models, and middleware
- **Environment Config** — Sensitive values managed via `.env`

---

## Project Structure

```
Mern_Backend_Auth_System_Demo/
│
├── middleware/
│   └── authMiddleware.js    # JWT verification — protects private routes
│
├── models/
│   └── User.js              # Mongoose User schema (name, email, password)
│
├── routes/
│   └── authRoutes.js        # Register, Login, and protected route endpoints
│
├── server.js                # Express app entry point — DB connect + route mount
├── package.json
├── .gitignore
└── License
```

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Runtime** | Node.js | JavaScript server environment |
| **Framework** | Express.js | HTTP server and routing |
| **Database** | MongoDB + Mongoose | User data persistence |
| **Authentication** | JSON Web Tokens (JWT) | Stateless auth tokens |
| **Security** | bcrypt | Secure password hashing |
| **Config** | dotenv | Environment variable management |

---

## Authentication Flow

```
                        ┌──────────────────────────────┐
                        │        REGISTRATION          │
                        └──────────────┬───────────────┘
                                       │
         User sends name, email, password
                                       │
                                       ▼
                        ┌──────────────────────────────┐
                        │  Hash password with bcrypt   │
                        │  Save User to MongoDB        │
                        │  Return success response     │
                        └──────────────────────────────┘


                        ┌──────────────────────────────┐
                        │           LOGIN              │
                        └──────────────┬───────────────┘
                                       │
              User sends email + password
                                       │
                                       ▼
                        ┌──────────────────────────────┐
                        │  Find user by email          │
                        │  Compare password with bcrypt│
                        │  Sign JWT token              │
                        │  Return token to client      │
                        └──────────────────────────────┘


                        ┌──────────────────────────────┐
                        │     PROTECTED ROUTE ACCESS   │
                        └──────────────┬───────────────┘
                                       │
         Client sends request + JWT in Authorization header
                                       │
                                       ▼
                        ┌──────────────────────────────┐
                        │  authMiddleware verifies JWT │
                        ├──────────────────────────────┤
                        │  Valid  → Allow access       │
                        │  Invalid → 401 Unauthorized  │
                        └──────────────────────────────┘
```

---

## API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login and receive a JWT token |
| `GET` | `/api/auth/profile` | Protected | Get the logged-in user's profile |

### Request & Response Examples

**Register**
```json
POST /api/auth/register
{
  "name": "Jasvi",
  "email": "jasvi@example.com",
  "password": "securepassword123"
}

// Response
{ "message": "User registered successfully" }
```

**Login**
```json
POST /api/auth/login
{
  "email": "jasvi@example.com",
  "password": "securepassword123"
}

// Response
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Protected Route**
```http
GET /api/auth/profile
Authorization: Bearer <your_jwt_token>

// Response
{
  "_id": "...",
  "name": "Jasvi",
  "email": "jasvi@example.com"
}
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

```bash
# Clone the repository
git clone https://github.com/jasvi05/Mern_Backend_Auth_System_Demo.git
cd Mern_Backend_Auth_System_Demo

# Install dependencies
npm install
```

### Environment Setup

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern_auth
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

### Run the Server

```bash
node server.js

# Server starts at:
# http://localhost:5000
```

> Use [Postman](https://www.postman.com/) or [Thunder Client](https://www.thunderclient.com/) to test the API endpoints.

---

## Security Highlights

| Practice | Implementation |
|---|---|
| **Password Hashing** | bcrypt with salt rounds — raw passwords are never stored |
| **JWT Signing** | Tokens signed with a secret key and expiry time |
| **Protected Routes** | All private endpoints require a valid Bearer token |
| **Environment Variables** | Secrets kept out of source code via `.env` |
| **gitignore** | `.env` and `node_modules` excluded from version control |

---

## How to Integrate with a MERN Frontend

1. **Register/Login** via the API and store the returned JWT token in `localStorage` or a cookie
2. **Attach the token** to every protected request in the `Authorization` header:
   ```javascript
   headers: { Authorization: `Bearer ${token}` }
   ```
3. Connect this backend to a **React frontend** for a complete MERN authentication flow

---

## Future Scope

- **Email Verification** — Confirm user email on registration via Nodemailer
- **Refresh Tokens** — Implement token rotation for longer sessions
- **Forgot Password** — Password reset via email OTP or link
- **Role-Based Access Control (RBAC)** — Admin, User, and Guest roles
- **Rate Limiting** — Prevent brute-force login attacks
- **Deployment** — Host on Render / Railway with MongoDB Atlas

---

## Author

**Jasvi Desai** — [@jasvi05](https://github.com/jasvi05)

> *This project demonstrates core backend security concepts — JWT authentication, bcrypt password hashing, protected middleware, and clean MVC architecture — forming a solid foundation for any MERN stack application.*

---

</div>
