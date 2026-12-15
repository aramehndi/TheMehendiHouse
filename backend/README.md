# MehandiHouse Backend — Step 6

## Requirements
- Node.js 20+
- MongoDB Atlas account (or a local MongoDB instance)

## Setup
1. Open a terminal in this `backend` folder.
2. Install packages:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Replace `MONGODB_URI` with your own MongoDB connection string. Never commit `.env`.
5. Make sure your MongoDB Atlas Network Access allows your development IP and your database user has the needed permissions.
6. Start the API:
   ```bash
   npm run dev
   ```

Expected server URL: `http://localhost:5000`
Health check: `http://localhost:5000/api/health`

The server starts only after MongoDB connects. A database connection error means the API will not start; check the URI, database password, IP allowlist, and Atlas database user.

## Included in this step
- Express API entry point
- MongoDB connection helper
- Mongoose models: User, Artist, Service, Booking
- CORS, Helmet, JSON request size limit, and API rate limiting
- JSON 404 and error handlers
- Health-check route

## Important
This is the backend foundation, not production-ready authentication. Registration/login routes, password hashing, JWT/session handling, role authorization, booking endpoints, and server-side price calculations will be implemented in later steps. Never accept a password from the client as a stored value; only a secure hash belongs in `passwordHash`. Do not use real customer data until security and validation are complete.
