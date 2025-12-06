# Task Manager — Server (Node.js + Express + MongoDB)

This is the backend API for the Task Manager application.  
It provides **JWT-protected REST endpoints** for creating, reading, updating, and deleting **user-specific** tasks stored in MongoDB.

---

## Features

- **JWT Authentication**
  - Register (`/api/auth/register`)
  - Login (`/api/auth/login`)
  - Get current user (`/api/auth/me`)
- **Per-user Tasks**
  - Tasks belong to a specific user
  - Users can only access their own tasks
- **RESTful CRUD API** for tasks
- Task model with fields:
  - `user`
  - `title`
  - `description`
  - `priority`
  - `dueDate`
  - `status`
  - `completed`
- MongoDB + Mongoose ORM
- CORS enabled (for Vite frontend)
- Environment variables via `.env` (with `.env.example` template)

---

## Project Structure

```
server/
  middleware/
    auth.js          # JWT authentication middleware
  models/
    Task.js          # Task schema (belongs to user)
    User.js          # User schema for auth
  routes/
    auth.js          # Register, login, me
    tasks.js         # CRUD operations for tasks (protected)
  server.js          # Express server entry point
  .env               # Private environment variables
  .env.example       # Template for .env
  package.json
```

---

## Environment Variables

Create `.env` (do NOT commit it):

```env
MONGO_URI=your-mongodb-connection-string
PORT=5000
JWT_SECRET=your-very-secret-jwt-key-change-me
```

Use `.env.example` to show required variables:

```env
# Example environment configuration
MONGO_URI=
PORT=5000
JWT_SECRET=
```

---

## Installation

```bash
cd server
npm install
```

---

## Start the Development Server

```bash
npm run dev
```

Server runs at:

```
http://localhost:5000
```

---

## Start for Production

```bash
npm start
```

---

## Authentication API

All protected routes require:

```
Authorization: Bearer <jwt-token>
```

---

### POST /api/auth/register

Register a new user.

**Body example:**

```json
{
  "name": "Arthur",
  "email": "arthur@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "jwt-token",
  "user": {
    "_id": "user-id",
    "name": "Arthur",
    "email": "arthur@example.com"
  }
}
```

---

### POST /api/auth/login

Log in a user.

**Body example:**

```json
{
  "email": "arthur@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "jwt-token",
  "user": {
    "_id": "user-id",
    "name": "Arthur",
    "email": "arthur@example.com"
  }
}
```

---

### GET /api/auth/me

Fetch the authenticated user's profile.

**Headers:**

```
Authorization: Bearer <jwt-token>
```

---

## Task API (Protected)

### GET /api/tasks

Get all tasks belonging to the current user.

---

### POST /api/tasks

Create a new task.

**Body example:**

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

---

### PATCH /api/tasks/:id

Update part of a task (status, title, description, etc.).

---

### DELETE /api/tasks/:id

Delete a task belonging to the current user.

---

## Tech Stack

- Node.js + Express
- MongoDB Atlas / Local MongoDB
- Mongoose ORM
- bcryptjs (password hashing)
- jsonwebtoken (JWT)
- dotenv
- CORS

---

## To-Do (Future Improvements)

- Refresh tokens
- Password reset
- Admin roles
- Pagination for tasks
- File uploads
- Real-time task syncing (Socket.io)
- Activity logs / revisions

---

## Author

Created by **Arjun** as part of a full-stack learning project.
