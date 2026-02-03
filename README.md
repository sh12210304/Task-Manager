# **Task Manager – Full Stack Assignment**

## Project Goal

A secure, scalable **Task Manager** demonstrating REST APIs, JWT authentication, CRUD operations, and a functional React frontend.

---

## Tech Stack

**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt, express-validator
**Frontend:** React.js, Axios, React Router, CSS
**Tools:** GitHub, Postman

---

## Core Features

* **Auth:** Register, Login, JWT-protected routes
* **Tasks:** Create, Read, Update status (todo/done), Delete
* **Security:** Password hashing, JWT auth, input validation
* **UI:** Protected Dashboard, real-time updates, error handling

---

## API Endpoints

**Auth**
POST `/api/auth/register` – Register user
POST `/api/auth/login` – Login user

**Tasks (Protected)**
GET `/api/tasks` – List tasks
POST `/api/tasks` – Create task
PUT `/api/tasks/:id` – Update task
DELETE `/api/tasks/:id` – Delete task

---

## Project Structure

```
backend/   → APIs, models, middleware
frontend/  → React pages, components, api.js
postman_collection.json
```

---

## How to Run

**Backend:** `npm install` → `npm run dev` (PORT 5000)
**Frontend:** `npm install` → `npm start` (PORT 3000)

---


