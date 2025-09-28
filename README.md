# Login Project

This repository contains a simple login/signup example with a Node/Express backend and a Next.js frontend.

Structure
- backend/ — Express server (uses dotenv, MongoDB, sessions)
- my-app/ — Next.js frontend

Quick start

1. Install dependencies

   From the repository root (recommended):

   npm install

   Then install frontend and backend deps if needed:

   cd backend; npm install; cd ..
   cd my-app; npm install; cd ..

2. Create backend .env

   In `backend/.env` add the following environment variables:

   MONGO_URI=your_mongo_connection_string
   SESSION_SECRET=a_long_random_secret

3. Run

   - Run both server and client concurrently (root script):
     npm start

   - Or run individually:
     npm run server   # runs the backend (nodemon)
     npm run client   # runs the Next.js dev server

Backend: http://localhost:3001
Frontend: http://localhost:3000

Notes
- The backend expects sessions and a MongoDB URI in `backend/.env`.
- If you need to reinitialize git, this repository includes a README and .gitignore to get started.

Troubleshooting
- If commits fail because global git user is not set, run:

  git config user.name "Your Name"
  git config user.email "you@example.com"
