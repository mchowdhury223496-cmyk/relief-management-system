# Relief Management System - Setup Guide

## Overview

A full-stack web application for managing donations and relief events. Features include:

- User authentication (Normal User, Volunteer, Supervisor, Admin)
- Donation management (money & items)
- Event management
- Notification system
- User profiles & feedback

## Project Structure

```
relief-management-system/
├── backend/           # Express.js server
│   ├── controllers/   # Business logic
│   ├── routes/        # API endpoints
│   ├── middleware/    # Auth & validation
│   ├── server.js      # Server entry point
│   ├── db.js          # Database connection
│   ├── package.json
│   └── .env           # Environment variables (create this)
│
└── frontend/          # React app
    ├── src/
    │   ├── pages/     # Dashboard pages
    │   ├── components/# Reusable components
    │   ├── services/  # API calls
    │   ├── styles/    # CSS
    │   └── App.js     # Main routing
    └── package.json
```

## Prerequisites

- Node.js (v14+)
- MySQL Server
- npm or yarn

## Installation

### 1. Clone Repository

```bash
cd relief-management-system
```

### 2. Setup Backend

```bash
cd backend
npm install
```

**Create `.env` file** with:

```
JWT_SECRET=relief-management-system-secret-key-2024-production
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=relief_system
PORT=5000
NODE_ENV=development
```

### 3. Setup Database

**Option A: Using MySQL CLI**

```bash
mysql -u root -p < backend/seed.sql
```

**Option B: Using MySQL Workbench**

- Open MySQL Workbench
- File → Run SQL Script
- Select `backend/seed.sql`
- Execute

### 4. Setup Frontend

```bash
cd frontend
npm install
```

## Running the Application

### Terminal 1 - Backend Server

```bash
cd backend
node server.js
```

Server runs on: **http://localhost:5000**

### Terminal 2 - Frontend Development

```bash
cd frontend
npm start
```

App opens at: **http://localhost:3000**

## Test Credentials

### Normal User Login

- **Email:** alice@example.com
- **Password:** password
- **Role:** User

### Volunteer Login

- **Email:** tom@example.com
- **Password:** password
- **Role:** Volunteer

### Supervisor Login

- **Email:** sue@example.com
- **Password:** password
- **Role:** Supervisor

### Admin Login

- **Toggle to:** Admin (on login page)
- **Email:** admin
- **Password:** admin

## API Endpoints

### Authentication

- `POST /auth/register` - Register new user
- `POST /auth/login` - User login

### User (Protected)

- `GET /user/overview` - Dashboard stats
- `GET /user/donations` - User's donations
- `POST /user/donations` - Create donation
- `GET /user/profile` - User profile
- `PUT /user/profile` - Update profile
- `GET /user/notifications` - User notifications
- `PUT /user/notifications/:id/read` - Mark read
- `POST /user/feedback` - Submit feedback

### Events (Public)

- `GET /events` - All events

### Volunteer (Protected)

- `GET /volunteer/tasks` - Volunteer tasks
- `PUT /volunteer/tasks/:id` - Update task

### Supervisor (Protected)

- `GET /supervisor/donations` - All donations
- `PUT /supervisor/allocate` - Allocate donation

### Admin (Protected)

- `GET /admin/users` - All users
- `GET /admin/events` - All events

## Database Schema

### Users Table

```sql
id, name, email, password, role (user|volunteer|supervisor)
```

### Events Table

```sql
id, name, description, date, image
```

### Donations Table

```sql
id, user_id, event_id, type (money|items), amount, anonymous, created_at
```

### Notifications Table

```sql
id, user_id, message, read_status, created_at
```

### Feedback Table

```sql
id, user_id, subject, message, created_at
```

## Features by Role

### Normal User Dashboard

- Overview cards (total donations, active events)
- Make donation (money/items, anonymous option)
- Donation history table
- Browse ongoing/upcoming events
- View profile & edit
- Notifications panel
- Submit feedback

### Volunteer Dashboard

- Assigned tasks
- Event details
- Task status updates
- Profile management

### Supervisor Dashboard

- View all donations
- Allocate donations
- Event management
- Volunteer management

### Admin Dashboard

- User management
- Event management
- Donation tracking
- System overview

## Troubleshooting

### "Server error" on login

**Solution:** Make sure `.env` file exists in `backend/` folder with `JWT_SECRET`

### Database connection error

**Solution:**

- Verify MySQL is running
- Check connection details in `.env`
- Run `mysql -u root -p < backend/seed.sql`

### Port already in use

**Solution:** Change `PORT` in `.env` or kill process:

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### CORS errors

**Solution:** Backend has CORS enabled for `http://localhost:3000`

## Deployment

### Frontend (Vercel/Netlify)

```bash
npm run build
```

### Backend (Heroku/Railway)

- Set environment variables
- Connect MySQL database
- Deploy with `Procfile`

## Support

For issues or questions, check:

1. Browser console (F12)
2. Backend terminal output
3. MySQL connection
4. Environment variables

---

**Last Updated:** January 6, 2026
