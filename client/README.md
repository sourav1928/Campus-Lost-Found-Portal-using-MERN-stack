📦 Campus Lost & Found Portal

A MERN Stack Web Application for reporting and retrieving lost or found items inside a campus environment.

📘 Overview

The Campus Lost & Found Portal is a full-stack web application designed to help students easily report lost items, post found items, and browse listings to reconnect items with their rightful owners.

The system supports:
✔ User authentication
✔ Multiple image uploads
✔ Real-time listings
✔ Local image storage
✔ A clean, responsive UI

🚀 Features
🔐 Authentication

Signup & Login using JWT

Passwords securely hashed with bcrypt

Users stay logged in with token-based sessions

📤 Post Lost/Found Items

Upload multiple images (up to 5)

Images stored locally using Multer

Post includes: name, description, location, type, date, contact number

🔍 Explore Items

Separate pages for Lost, Found, and My Listings

Pagination for smooth browsing

Image previews via uploaded thumbnails

🎨 UI & Experience

Built with React + MUI

Page animations via Framer Motion

Fully mobile-responsive

🛠 Tech Stack
Frontend

React.js

Axios

Material UI

Formik + Yup

React Router

Framer Motion

Backend

Node.js

Express.js

MongoDB + Mongoose

Multer (file uploads)

JWT Authentication

dotenv

⚙️ Installation & Running the Project (Complete Guide)

Follow these steps to run the project from start to finish on your system.

🖥 1. Clone or Download the Project

If using Git:

git clone <your-repository-link>


Otherwise, download the ZIP and extract it.

🛠 2. Setup & Run the Backend
Step 1 — Navigate to backend
cd backend

Step 2 — Install dependencies
npm install

Step 3 — Create .env file

Inside /backend, create .env:

PORT=4000
DB=mongodb://localhost:27017/student-details
SECRET_KEY=your_secret_key_here


🔹 If using MongoDB Atlas, replace the DB value with your connection string.

Step 4 — Create the uploads directory

Create this folder manually:

backend/uploads/items


This is where item images will be stored.

Step 5 — Start the backend
npm run dev


If everything is correct, you should see:

Connected to LOCAL MongoDB
Server running on port 4000


Backend is now live at:
👉 http://localhost:4000

🌐 3. Setup & Run the Frontend
Step 1 — Navigate to frontend
cd ../frontend

Step 2 — Install dependencies
npm install

Step 3 — Start the frontend
npm start


Your frontend will open automatically at:
👉 http://localhost:3000

🎯 4. Using the Application
✔ Step 1 — Signup

Create a new account via /sign-up.

✔ Step 2 — Login

You will receive a JWT token stored in localStorage.

✔ Step 3 — Post Item

Go to:
👉 Post Lost/Found Item
Upload images (multiple allowed), fill details, submit.

✔ Step 4 — View Listings

You can browse:

Lost Items

Found Items

My Listings

Images load directly from:
http://localhost:4000/uploads/items/<filename>

🧪 5. Testing the System
✔ Test if backend is working

Open in browser:

http://localhost:4000/items


Should return list of items (or empty array).

✔ Test image preview

After uploading an item, check:

http://localhost:4000/uploads/items/<filename>

✔ Test protected routes

Posting item requires token; error means JWT/token setup needs verification.

📌 Troubleshooting
❗ No items appearing?

Check backend terminal for schema errors

Make sure /items route returns items

Ensure MongoDB is running

Remove Firebase/Cloudinary code (if mixed earlier)

❗ Image not uploading?

Ensure backend/uploads/items/ exists

Check multer middleware is active

Verify form uses multipart/form-data

❗ CORS issues?

Restart both backend & frontend

Ensure backend CORS origin = http://localhost:3000