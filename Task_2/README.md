# CodeOrbit Task 2 - User Authentication API

A REST API using Node.js, Express.js, JSON file storage, bcryptjs and JWT.

## Features
- Signup and login endpoints
- Basic input validation and duplicate-email check
- Password hashing with bcryptjs
- JWT token after successful login
- Protected profile endpoint
- JSON success/error responses

## Setup
1. Open this folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to a new file named `.env`.
4. In `.env`, set a long random `JWT_SECRET` value.
5. Run `npm start`.
6. Visit `http://localhost:3000/`.

## Endpoints

### Signup
`POST http://localhost:3000/api/auth/signup`

Body (raw JSON):
```json
{
  "name": "Maaz",
  "email": "maaz@example.com",
  "password": "maaz123"
}
```
Expected status: `201 Created`.

### Login
`POST http://localhost:3000/api/auth/login`

Body (raw JSON):
```json
{
  "email": "maaz@example.com",
  "password": "maaz123"
}
```
Expected status: `200 OK`. Copy the returned JWT token.

### Profile (Protected)
`GET http://localhost:3000/api/auth/profile`

Add this header:
`Authorization: Bearer YOUR_JWT_TOKEN`

Expected status: `200 OK`.

## Status Codes
- 200: Successful request
- 201: User registered
- 400: Missing or invalid input
- 401: Invalid login or missing/invalid token
- 409: Email already registered
- 404: Route not found
- 500: Server error

## Project Structure
```text
controllers/authController.js
data/users.json
middleware/authMiddleware.js
routes/authRoutes.js
utils/userStorage.js
.env.example
.gitignore
package.json
server.js
README.md
postman/CodeOrbit_User_Authentication_API.postman_collection.json
```

## Security Notes
Passwords are hashed and never saved as plain text. Keep `.env` private; `.gitignore` excludes it from Git. This is a learning project using a local JSON file, not a production authentication system.
