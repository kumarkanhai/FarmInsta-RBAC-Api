# Project Management API

A RESTful API built with Node.js, Express, MongoDB, and JWT Authentication. The project implements Authentication, Authorization, Role-Based Access Control (RBAC), Refresh Tokens, and Project Management APIs.

---

## Features

### Authentication
- User Registration
- User Login
- Refresh Token
- Logout

### RBAC Roles
- USER
- MANAGER
- ADMIN

### User Permissions
#### USER
- View own profile
- Update own profile
- View projects

#### MANAGER
- All USER permissions
- Create projects
- Update own projects

#### ADMIN
- All MANAGER permissions
- Delete projects
- View all users
- Change user roles

---

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd project-management-api
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_access_token_secret

JWT_REFRESH_SECRET=your_refresh_token_secret

NODE_ENV=development
```

### Run Server

```bash
npm run dev
```

Server will start at:

```text
http://localhost:5000
```

---

## API Endpoints

### Authentication

| Method | Endpoint |
|----------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| POST | /api/auth/refresh-token |
| POST | /api/auth/logout |

### Users

| Method | Endpoint |
|----------|----------|
| GET | /api/users/me |
| PUT | /api/users/me |
| GET | /api/users |
| PATCH | /api/users/:id/role |

### Projects

| Method | Endpoint |
|----------|----------|
| GET | /api/projects |
| POST | /api/projects |
| PUT | /api/projects/:id |
| DELETE | /api/projects/:id |

---

## Security Features

- Password Hashing using bcryptjs
- JWT Authentication
- Refresh Token Flow
- Role-Based Access Control
- Environment Variables
- Error Handling Middleware
- Secure API Access

---

## Project Structure

```text
project-management-api/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
│
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

---

## Author

Kanhai Kumar