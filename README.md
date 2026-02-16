# Next.js Authentication API

This project implements authentication APIs for Next.js using MongoDB (Mongoose) as the database.

## Features

- User signup with validation
- User login with JWT authentication
- Multi-language support
- Role-based authentication (student, teacher, parent)
- Password hashing with bcrypt
- Protected routes with middleware

## Setup

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env.local` file based on `.env.local.example`:
   ```
   MONGODB_URI=mongodb://localhost:27017/auth-api
   JWT_SECRET=your-secure-jwt-secret-key
   ```
4. Start the development server:
   ```
   npm run dev
   ```

## API Endpoints

### Signup

**POST /api/auth/signup**

Request body:
```json
{
  "fullName": "John Doe",
  "emailOrUsername": "john@example.com",
  "password": "password123",
  "school": "Example School",
  "age": 15,
  "class": "10th",
  "gender": "male",
  "role": "student",
  "language": "en",
  "termsAccepted": true
}
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "fullName": "John Doe",
    "emailOrUsername": "john@example.com",
    "role": "student",
    "language": "en"
  }
}
```

### Login

**POST /api/auth/login**

Request body:
```json
{
  "emailOrUsername": "john@example.com",
  "password": "password123",
  "role": "student",
  "language": "en"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "fullName": "John Doe",
    "role": "student",
    "language": "en"
  }
}
```

### Get User Profile (Protected Route)

**GET /api/user/profile**

Headers:
```
Authorization: Bearer jwt_token
```

Response:
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "fullName": "John Doe",
    "emailOrUsername": "john@example.com",
    "school": "Example School",
    "age": 15,
    "class": "10th",
    "gender": "male",
    "role": "student",
    "language": "en"
  }
}
```

## Using Authentication in Frontend

1. Store the JWT token in localStorage or cookies after login
2. Include the token in the Authorization header for protected API requests:
   ```javascript
   const fetchUserProfile = async () => {
     const response = await fetch('/api/user/profile', {
       headers: {
         'Authorization': `Bearer ${token}`
       }
     });
     const data = await response.json();
     // Handle the response
   };
   ```

3. Use the language preference from the user object to set the UI language