📌 Online Voting System (Real-Time)
📖 Project Description
This project is a real-time Online Voting System built using:
Node.js
Express.js
PostgreSQL (Neon)
Prisma ORM
React.js
Socket.IO
The system allows users to:
Register / Login
View candidates
Cast vote (only once)
See real-time vote updates
🛠 Backend Setup
Navigate to backend folder:
cd backend
Install dependencies:
npm install
Create a .env file using .env.example.
Run migrations:
npx prisma migrate dev
Start server:
node app.js
Server runs on:
http://localhost:4444
🎨 Frontend Setup
Navigate to frontend folder:
cd frontend
Install dependencies:
npm install
Start development server:
npm run dev
App runs on:
http://localhost:5173
⚡ Features
JWT Authentication
One user can vote only once
UUID-based database schema
Real-time vote updates using Socket.IO
Protected routes in frontend
PostgreSQL with proper foreign key relations