# SportsHub — Sports Management System

A full-stack web application for browsing and booking sports courts (Baseball, Pickleball, Cricket) with JWT-based authentication.

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS        |
| Backend    | Node.js, Express                    |
| Database   | MongoDB + Mongoose                  |
| Auth       | JWT (JSON Web Tokens) + bcryptjs    |
| HTTP       | Axios (with request interceptors)   |

---

## Project Structure

```
sports-management/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT protect middleware
│   ├── models/
│   │   ├── User.js               # User schema (hashed passwords)
│   │   ├── Court.js              # Court schema
│   │   └── Booking.js            # Booking schema (double-booking prevention)
│   ├── routes/
│   │   ├── auth.js               # POST /api/auth/signup & /login
│   │   ├── courts.js             # GET /api/courts & /courts/:id
│   │   └── bookings.js           # GET/POST/PUT /api/bookings
│   ├── seeds/
│   │   └── seedCourts.js         # Seed 6 courts (2 per sport)
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js          # Axios instance + JWT interceptor
    │   ├── components/
    │   │   ├── Navbar.jsx        # Responsive nav with auth state
    │   │   ├── ProtectedRoute.jsx
    │   │   └── CourtCard.jsx     # Reusable court card
    │   ├── context/
    │   │   └── AuthContext.jsx   # Auth state (login/signup/logout)
    │   ├── pages/
    │   │   ├── Home.jsx          # Hero, gallery, sports overview
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Courts.jsx        # Courts list with sport filter
    │   │   ├── CourtDetail.jsx   # Court detail + image gallery
    │   │   ├── BookingForm.jsx   # Date + time slot booking
    │   │   └── MyBookings.jsx    # User's bookings with cancel
    │   ├── App.jsx               # Routes
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js            # Proxy /api → localhost:5000
    ├── tailwind.config.js
    └── package.json
```

---

## Prerequisites

- **Node.js** v16 or higher — https://nodejs.org
- **MongoDB** running locally on port 27017 **OR** a free MongoDB Atlas cluster

---

## Setup & Run

### 1. Clone / navigate to the project

```bash
cd sports-management
```

### 2. Backend setup

```bash
cd backend

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

Open `backend/.env` and set your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/sports-management
JWT_SECRET=replace_this_with_a_long_random_secret
```

> For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

```bash
# Seed the database with 6 sample courts
npm run seed

# Start the backend (development with auto-reload)
npm run dev

# OR start in production mode
npm start
```

Backend runs on → **http://localhost:5000**

---

### 3. Frontend setup

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Frontend runs on → **http://localhost:3000**

> The Vite dev server proxies all `/api` requests to `http://localhost:5000` automatically — no CORS issues.

---

## API Reference

### Auth

| Method | Endpoint           | Body                          | Auth | Description       |
|--------|--------------------|-------------------------------|------|-------------------|
| POST   | /api/auth/signup   | `{ name, email, password }`   | No   | Create account    |
| POST   | /api/auth/login    | `{ email, password }`         | No   | Login, get token  |

### Courts

| Method | Endpoint           | Query              | Auth | Description            |
|--------|--------------------|--------------------|------|------------------------|
| GET    | /api/courts        | `?sport=baseball`  | No   | List all courts        |
| GET    | /api/courts/:id    | —                  | No   | Get single court       |

### Bookings

| Method | Endpoint                          | Description                          |
|--------|-----------------------------------|--------------------------------------|
| GET    | /api/bookings/my                  | Get current user's bookings (JWT)    |
| GET    | /api/bookings/availability/:id    | Get booked slots for a court + date  |
| POST   | /api/bookings                     | Create a booking (JWT)               |
| PUT    | /api/bookings/:id/cancel          | Cancel a booking (JWT, owner only)   |

---

## Key Features

- **Double-booking prevention** — MongoDB compound unique index on `(court, date, timeSlot)` with a partial filter for `status: confirmed`. Cancellations free up the slot.
- **JWT auth** — Tokens stored in `localStorage`, auto-attached via Axios request interceptor.
- **Protected routes** — Unauthenticated users are redirected to `/login` and sent back after login.
- **Sport filtering** — Courts page supports `?sport=` query param, synced with URL for shareable links.
- **Responsive navbar** — Mobile hamburger menu with slide-down panel.
- **Image gallery** — Court detail page with thumbnail switcher.
- **Booking status filter** — MyBookings page filters by confirmed/cancelled.

---

## Building for Production

```bash
# Build frontend
cd frontend && npm run build
# Output → frontend/dist/

# The backend can serve the dist folder (or deploy separately)
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `MongoServerError: connect ECONNREFUSED` | Make sure MongoDB is running: `brew services start mongodb-community` (macOS) |
| `CORS error` in browser | Ensure you're using the Vite dev server (`npm run dev`) not opening `index.html` directly |
| Seed command shows "already exists" | The seed script clears courts first, so re-running is safe |
| JWT expired / 401 errors | Log out and log back in to get a fresh 7-day token |
