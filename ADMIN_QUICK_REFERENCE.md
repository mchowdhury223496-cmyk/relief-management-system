# Admin Panel Quick Reference

## 🔑 Admin Login Credentials

**Email**: `admin@relief.com`
**Password**: `password`

## 📋 API Endpoints Reference

### Dashboard & Stats

```bash
GET /admin/stats                    # Get dashboard statistics
GET /admin/report?type=summary      # Get summary report
GET /admin/report?type=volunteers   # Get volunteer report
GET /admin/report?type=donations    # Get donation report
GET /admin/report?type=tasks        # Get task report
```

### Volunteer Management

```bash
GET /admin/volunteers                    # List all volunteers
GET /admin/volunteers/{id}               # Get volunteer details
POST /admin/volunteers                   # Create volunteer
PUT /admin/volunteers/{id}               # Update volunteer
DELETE /admin/volunteers/{id}            # Delete volunteer

# Payload for POST/PUT:
{
  "name": "John Volunteer",
  "email": "john@example.com",
  "password": "secure_password",    # POST only
  "phone": "555-1234",
  "address": "123 Main St",
  "status": "active"                # active/inactive
}
```

### Task Management

```bash
GET /admin/tasks                       # List all tasks
POST /admin/tasks                      # Create task
PUT /admin/tasks/{id}/assign           # Assign task to volunteer
PUT /admin/tasks/{id}/status           # Update task status
DELETE /admin/tasks/{id}               # Delete task

# Create Task Payload:
{
  "description": "Collect donations",
  "volunteer_id": 1,                 # Optional
  "event_id": 2,                     # Optional
  "priority": "high",                # low/medium/high
  "due_date": "2026-02-01T18:00:00"
}

# Update Status Payload:
{
  "status": "completed"              # pending/in-progress/completed/cancelled
}

# Assign Payload:
{
  "volunteer_id": 1
}
```

### Donation Management

```bash
GET /admin/donations                   # List all donations
POST /admin/donations                  # Record donation
PUT /admin/donations/{id}              # Update donation
DELETE /admin/donations/{id}           # Delete donation

# Donation Payload:
{
  "user_id": 1,                      # Optional (for identified donor)
  "type": "money",                   # money/food/clothes/supplies/other
  "amount": 100.00,
  "event_id": 1,                     # Optional
  "anonymous": false
}
```

### Certificate Management

```bash
GET /admin/certificates               # List all certificates
POST /admin/certificates              # Issue certificate
PUT /admin/certificates/{id}/revoke   # Revoke certificate

# Issue Certificate Payload:
{
  "volunteer_id": 1,                 # Required
  "title": "Service Excellence",     # Required
  "description": "30 hours service",
  "expiry_date": "2027-01-15"        # Optional
}
```

### Volunteer Hours

```bash
GET /admin/hours                       # List all logged hours
POST /admin/hours                      # Log volunteer hours

# Log Hours Payload:
{
  "volunteer_id": 1,                 # Required
  "event_id": 1,                     # Optional
  "hours": 8.5,                      # Required
  "date_worked": "2026-01-15",
  "notes": "Sorted donations at warehouse"
}
```

### Event Management

```bash
GET /admin/events                      # List all events
POST /admin/events                     # Create event
PUT /admin/events/{id}                 # Update event
DELETE /admin/events/{id}              # Delete event

# Event Payload:
{
  "title": "Food Drive Downtown",
  "description": "Collecting canned goods",
  "date": "2026-02-01T09:00:00"
}
```

## 📊 Dashboard Tabs

### 1. Dashboard (Overview)

Shows key metrics:

- Total Volunteers
- Tasks Completed
- Total Donations ($)
- Volunteer Hours
- Total Events
- Total Users

### 2. Volunteers

- View all volunteers with stats
- Task count per volunteer
- Total hours worked
- Status (Active/Inactive)
- Actions: Edit, Delete
- Button: + Add Volunteer

### 3. Tasks

- List all tasks with descriptions
- Assigned volunteer name
- Associated event
- Priority level (Low/Medium/High)
- Task status
- Due date
- Actions: Edit, Delete
- Button: + Create Task

### 4. Donations

- Donor name (or Anonymous)
- Donation type
- Amount/Item description
- Associated event
- Donation date
- Actions: Edit, Delete
- Button: + Record Donation

### 5. Certificates

- Volunteer name
- Certificate title
- Issue date
- Certificate status
- Actions: Download, Revoke
- Button: + Issue Certificate

## 🎨 Frontend Routes

```
/admin                    # Main admin dashboard
/admin/add-volunteer      # Add new volunteer form
/admin/add-task          # Create new task form
/admin/add-donation      # Record new donation form
/admin/issue-certificate # Issue new certificate form
```

## 💾 Database Tables

### users

- id, name, email, password, role, status
- phone, address
- created_at, updated_at

### tasks

- id, description, volunteer_id, event_id
- status, priority, due_date
- created_at, updated_at

### donations

- id, user_id, event_id, type
- amount, anonymous
- created_at

### certificates

- id, volunteer_id, title, description
- certificate_number, issue_date, expiry_date
- status

### volunteer_hours

- id, volunteer_id, event_id
- hours, date_worked, notes
- created_at

### events

- id, name, description, date, image

## 🔒 Authentication

All admin endpoints require:

- Valid JWT token in `Authorization: Bearer <token>` header
- User role must be `admin`

## ✨ Features Checklist

✅ Volunteer Management (Add, Edit, View, Delete)
✅ Task & Activity Management (Create, Assign, Track)
✅ Donation Management (Record, Update, Track)
✅ Certificate Management (Issue, Download, Revoke)
✅ Volunteer Profile & Details (Full history)
✅ Reports & Dashboard (Statistics & Analytics)
✅ Authentication & Authorization (Admin only)
✅ Volunteer Hours Tracking
✅ Event Management
✅ Data Validation
✅ Error Handling
✅ Responsive Design
