# Node.js Auth API

A beginner-friendly REST API built with **Node.js**, **Express.js**, and **MongoDB** featuring JWT authentication and full CRUD operations.

---

## Folder Structure

```
node-auth-api/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   └── userController.js      # Route handler logic
├── middleware/
│   └── authMiddleware.js      # JWT protection middleware
├── models/
│   └── User.js                # Mongoose User schema
├── routes/
│   └── userRoutes.js          # API route definitions
├── .env.example               # Environment variable template
├── .gitignore
├── package.json
└── server.js                  # Entry point
```

---

## API Endpoints

| Method | Endpoint         | Access    | Description           |
|--------|------------------|-----------|-----------------------|
| POST   | /api/register    | Public    | Register new user     |
| POST   | /api/login       | Public    | Login & get JWT token |
| GET    | /api/users       | Protected | Get all users         |
| GET    | /api/user/:id    | Protected | Get user by ID        |
| PUT    | /api/user/:id    | Protected | Update user           |
| DELETE | /api/user/:id    | Protected | Delete user           |

---

## Setup & Run

### 1. Clone / copy the project

```bash
cd node-auth-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/node_auth_db
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
```

> **MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string.

### 4. Run the server

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:5000`

---

## Testing the API (with curl or Postman)

### Register
```bash
POST /api/register
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

### Login
```bash
POST /api/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "secret123"
}
# Returns a JWT token — copy it for protected routes
```

### Get all users (Protected)
```bash
GET /api/users
Authorization: Bearer <your_token_here>
```

### Update user (Protected)
```bash
PUT /api/user/<user_id>
Authorization: Bearer <your_token_here>
Content-Type: application/json

{
  "name": "Jane Smith"
}
```

### Delete user (Protected)
```bash
DELETE /api/user/<user_id>
Authorization: Bearer <your_token_here>
```

---

## Tech Stack

- **Node.js** — Runtime
- **Express.js** — Web framework
- **MongoDB + Mongoose** — Database & ODM
- **bcryptjs** — Password hashing
- **jsonwebtoken** — JWT auth
- **dotenv** — Environment variables
- **cors** — Cross-origin support
- **nodemon** — Dev auto-restart
