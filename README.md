# Library Management System

A modern, premium MERN (MongoDB, Express, React, Node.js) application for managing library inventory, user borrowing, and reviews.

## 🚀 Features
- **Premium UI/UX**: Built with React, Tailwind CSS, and Framer Motion for a smooth, high-end experience.
- **Role-Based Access**: Separate interfaces for Readers and Administrators.
- **Real-Time Search**: Instant filtering of the entire book catalog.
- **Interactive Reviews**: Share and read community feedback on every book.
- **Admin Dashboard**: Manage inventory, track borrowing stats, and edit books directly.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: MongoDB (Mongoose).
- **Security**: JWT (JSON Web Tokens) for authentication.

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repository-link>
cd library
```

### 2. Setup Server
```bash
cd server
npm install
# Create a .env file with your MONGO_URI and JWT_SECRET
npm run dev
```

### 3. Setup Client
```bash
cd ../client
npm install
npm run dev
```

## 📄 License
MIT
