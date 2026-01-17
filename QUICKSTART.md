# Quick Start Guide

## 5-Minute Setup

### Step 1: Navigate to project

```bash
cd relief-management-system
```

### Step 2: Create Backend .env

Create file: `backend/.env`

```
JWT_SECRET=relief-management-system-secret-key-2024-production
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=relief_system
PORT=5000
NODE_ENV=development
```

### Step 3: Setup Database

```bash
mysql -u root -p < backend/seed.sql
```

(Leave password empty if no MySQL password)

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Start Application

**Terminal 1 - Backend:**

```bash
cd backend
node server.js
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm start
```

### Step 6: Login

Browser opens to: `http://localhost:3000`

**Test Credentials:**

- Email: `alice@example.com`
- Password: `password`

OR toggle to Admin:

- Email: `admin`
- Password: `admin`

---

## File Locations

- **Backend**: `backend/server.js`
- **Frontend**: `frontend/src/App.js`
- **Environment Config**: `backend/.env`
- **Database Setup**: `backend/seed.sql`
- **API Docs**: See routes in `backend/routes/`

## Common Commands

| Command          | Description                   |
| ---------------- | ----------------------------- |
| `npm run dev`    | Start both frontend & backend |
| `npm run server` | Start only backend            |
| `npm run client` | Start only frontend           |
| `npm run build`  | Build production frontend     |

## Features Overview

✅ User Authentication (4 roles)
✅ Donation Management
✅ Event Management
✅ Notifications System
✅ User Profiles
✅ Feedback Form
✅ Responsive Design
✅ Protected Routes

## Troubleshooting

**"Server error" on login**
→ Check `.env` file exists in `backend/` with `JWT_SECRET`

**Database connection failed**
→ Run: `mysql -u root -p < backend/seed.sql`

**Port 5000 already in use**
→ Change `PORT` in `backend/.env`

**Stuck? Check browser DevTools (F12 → Console tab)**

---

Need help? See `SETUP.md` for detailed documentation.
