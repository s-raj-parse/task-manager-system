# Task Management System

A full-stack Task Management System built as part of a software engineering assessment.  
The application allows users to register, log in, and manage their tasks securely.

---

## 🔧 Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- SQLite
- JWT Authentication

### Frontend
- Next.js (App Router)
- TypeScript
- Fetch API
- Basic CSS for responsive UI

---

## ✨ Features

### Authentication
- User Registration
- User Login
- JWT-based authentication
- Protected API routes

### Task Management
- Create new tasks
- View all tasks
- Edit task title
- Toggle task completion status
- Delete tasks
- Tasks are user-specific

### Dashboard
- Search tasks by title
- Filter tasks (All / Completed / Pending)
- Responsive design (desktop & mobile)
- Simple toast notifications (alerts)

---

## 📁 Project Structure

task-manager-system/
├── task-manager-backend/
│ ├── src/
│ ├── prisma/
│ └── package.json
│
├── task-manager-frontend/
│ ├── app/
│ └── package.json
│
└── README.md


---

 🚀 Getting Started

 1️⃣ Clone the repository

```bash
git clone https://github.com/s-raj-parse/task-manager-system.git
cd task-manager-system

2️⃣ Backend Setup

cd task-manager-backend
npm install

Create a .env file in task-manager-backend:
DATABASE_URL="file:./dev.db"
JWT_SECRET="supersecret"

Run Prisma migrations:
npx prisma migrate dev

Start the backend server:
npm run dev

Backend runs on:
http://localhost:4000
3️⃣ Frontend Setup

Open a new terminal:
cd task-manager-frontend
npm install
npm run dev

Frontend runs on:
http://localhost:3000

🔐 API Authentication Flow

1.Register a user

2.Login to receive accessToken

3.Send token in headers:
Authorization: Bearer <token>

4.Access protected task routes

🧠 Notes

JWT tokens are stored in localStorage

Backend enforces authorization using middleware

Each user can access only their own tasks

👤 Author

Shubhankar Raj
