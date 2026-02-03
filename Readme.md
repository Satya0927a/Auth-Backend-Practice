# Authentication Backend API

### A simple and secure user authentication backend built with Node.js, Express, and MongoDB. Implements JWT-based authentication with role-based access control.

## Features
- User signup & login
- Password hashing (bcrypt)
- JWT authentication
- Protected routes
- Role-based access (user / admin)
- Token expiry handling
- Centralized error handling
- MongoDB with Mongoose

## Tech Stack
- Node.js
- Express
- MongoDB + Mongoose
- JWT
- bcrypt

## How to run locally
```
  npm install
  npm run dev
```
## Before running
- create a .env file with 
```
  MONGO_URI = your mongodb uri
  SECRET = any string to be used by the jwt for token generation
```
### And you are good to go
