# Task Manager — Server (Node.js + Express + MongoDB)

This is the backend API for the Task Manager application.
Provides REST endpoints for creating, reading, updating, and deleting tasks stored in MongoDB.

---

## Features

- RESTful CRUD API
- Task Model with:
  - title
  - description
  - priority
  - due date
  - status
  - completed flag
- MongoDB + Mongoose ORM
- CORS enabled for Vite frontend
- Environment variables via `.env`

---

## Project Structure

```
server/
  models/
    Task.js
  routes/
    tasks.js
  index.js
  .env
```

---

## Environment Variables

Create `.env`:

```env
MONGO_URI=your-mongodb-connection-string
PORT=5000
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

## API Endpoints

### **GET /api/tasks**

Retrieve all tasks.

### **POST /api/tasks**

Create a new task.

**Body Example:**

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

### **PATCH /api/tasks/:id**

Update fields on an existing task.

### **DELETE /api/tasks/:id**

Delete a task.

---

## Tech Stack

- **Node.js**
- **Express**
- **MongoDB Atlas**
- **Mongoose**
- **Dotenv**
- **CORS**

---

## To-Do (Future Improvements)

- Add authentication (JWT)
- Pagination
- Activity logs
- File uploads
- Real-time syncing using WebSockets

---

## Author

Created by **Arthur** as part of a full-stack learning project.
