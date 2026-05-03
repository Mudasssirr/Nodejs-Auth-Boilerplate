# Node.js OTP Authentication Boilerplate

A professional, production-ready authentication system built with Node.js, Express, and MongoDB. This boilerplate features user registration, OTP-based verification (stored in database), secure login with JWT, and brute-force protection.

## Features
- User Signup with hashed passwords (bcryptjs).
- OTP generation and database storage for account verification.
- Secure Login with JWT (JSON Web Tokens).
- Protected Profile Route (Access restricted to authenticated users).
- Brute Force Protection (Rate limiting for API endpoints).
- Input Validation (Joi).
- Request Logging (Morgan).
- CORS enabled for cross-platform integration.

## Packages Used
- express: Web framework for Node.js.
- mongoose: MongoDB object modeling tool.
- jsonwebtoken: For generating and verifying authentication tokens.
- bcryptjs: For password hashing and security.
- dotenv: For managing environment variables.
- cors: To allow cross-origin requests.
- joi: For schema-based data validation.
- morgan: HTTP request logger middleware.
- express-rate-limit: To prevent brute-force attacks.

## Prerequisites
- Node.js installed on your machine.
- MongoDB Atlas account or a local MongoDB instance.
- A tool like Postman to test the APIs.

## Installation and Setup

1. Clone the repository:
   git clone <your-repository-url>

2. Install dependencies:
   npm install

3. Create a .env file in the root directory and add the following:
   PORT=8080
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_random_secret_key

4. Run the application:
   # For production
   npm start
   
   # For development (with nodemon)
   npm run dev

## API Endpoints

### Authentication
- POST /api/auth/signup : Register a new user (generates OTP in DB).
- POST /api/auth/verify-otp : Verify account using email and OTP.
- POST /api/auth/login : Authenticate user and receive JWT.

### User
- GET /api/auth/profile : Get current user details (Requires Authorization Header).

## Customization
- Password Length: Change the min() value in controllers/authController.js.
- Token Expiry: Adjust expiresIn in the jwt.sign() function.
- Rate Limit: Change max requests and time window in index.js.
- OTP Expiry: Modify the otpExpires logic in the signup controller.