# 🛍 Micro Marketplace App

A full-stack micro marketplace application built with Node.js, Express, MongoDB, React, and JWT authentication.

This project supports Web + Backend + Mobile-ready architecture.

---

## 🚀 Live Demo

Frontend: [Add Vercel Link Here]  
Backend API: [Add Render Link Here]

---

## 📦 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt (Password Hashing)

### Frontend (Web)
- React (Vite)
- Axios
- React Router

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT based authentication
- Protected routes
- Password hashing

### 📦 Products
- Create, Update, Delete (Protected)
- Product Listing
- Product Detail Page
- Search (Partial match, case-insensitive)
- Pagination

### ❤️ Favorites
- Add/Remove favorites
- Protected (Login required)
- Redirect to login if unauthenticated
- Micro interaction (heart animation)

### 🎨 UI Enhancements
- Debounced search (500ms delay)
- Card hover animations
- Responsive layout
- Auth-aware navbar (Login/Register/Logout)

---

## 🛠 Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/nadeemahmed12/reputation-roots-assignment
cd reputation-roots-assignment


2️⃣ Backend Setup
Go to backend folder:
cd backend
npm install

Create a .env file:
MONGO_URI=mongodb+srv://YOUR_DB_USER:YOUR_DB_PASSWORD@cluster0.mongodb.net/micro-market-place?retryWrites=true&w=majority
JWT_SECRET=yourSecretKey
PORT=3000

Run backend:
1: node server.js
2: nodemon server.js

3️⃣ Frontend Setup
1: cd frontend
2: npm install
3: npm run dev

📡 API Endpoints
Auth

POST /auth/register

POST /auth/login

Products

GET /products

GET /products/:id

POST /products (Protected)

PUT /products/:id (Protected)

DELETE /products/:id (Protected)

POST /products/:id/favorite (Protected)