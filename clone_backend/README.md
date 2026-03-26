# FreelanceHub Backend API Documentation

This document assumes your local development server is running strongly on `http://localhost:5001`.

## Authentication Endpoints

### 1. Register a New User
Creates a new user account and returns an authentication token.

- **URL:** `/api/auth/register`
- **Method:** `POST`
- **Headers:** `Content-Type: application/json`

**Request Body Example:**
```json
{
  "fullName": "Max Robinson",
  "email": "m@example.com",
  "password": "yourpassword123",
  "role": "Freelancer" 
}
```
*(Note: `role` must be either `"Client"` or `"Freelancer"`)*

**Success Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1...",
  "user": {
    "id": "64bfb00...",
    "fullName": "Max Robinson",
    "email": "m@example.com",
    "role": "Freelancer"
  }
}
```

---

### 2. Login User
Authenticates an existing user and returns a session token.

- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Headers:** `Content-Type: application/json`

**Request Body Example:**
```json
{
  "email": "m@example.com",
  "password": "yourpassword123"
}
```

**Success Response (200 OK):**
```json
{
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1...",
  "user": {
    "id": "64bfb00...",
    "fullName": "Max Robinson",
    "email": "m@example.com",
    "role": "Freelancer"
  }
}
```

**Error Responses (400 Bad Request):**
```json
{
  "message": "Invalid email or password"
}
```

## Running the Server
If you need to start the backend manually again, run the following from within the `clone_backend` folder:

```bash
npm run dev
```

This will run the server using `nodemon`, automatically applying any saved changes to the codebase.
