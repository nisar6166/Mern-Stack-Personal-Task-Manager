# ⚙️ Personal Task Manager - Backend

This is the server-side API and database management part of the project. It is built using Node.js, Express, and MongoDB.

## ✨ Features
- **User Authentication:** Secure login and registration system.
- **Data Security:** Password hashing using BcryptJS and secure sessions with JWT.
- **Task API:** RESTful API endpoints to Create, Read, and Delete tasks.
- **Database:** Cloud data storage using MongoDB Atlas.

## 🛠️ Tech Stack
- **Runtime Environment:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Security:** JSON Web Tokens (JWT) & BcryptJS

## 📂 Folder Structure
```text
server/
├── models/       # Database schemas (User, Task)
├── routes/       # API endpoints (auth.js, tasks.js)
├── middleware/   # Authentication logic (auth middleware)
└── server.js     # Main server entry point

🔗 API Endpoints
POST /api/auth/register : Register a new user

POST /api/auth/login : Login user and get token

GET /api/tasks : Get all tasks of logged-in user

POST /api/tasks : Create a new task

DELETE /api/tasks/:id : Delete a specific task