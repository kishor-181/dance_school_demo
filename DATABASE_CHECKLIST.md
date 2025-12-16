# Database Checklist - What to Check

This guide helps you verify your database setup and data structure.

## Quick Database Check Points

### 1. **Users Table** ✅
**Check for:**
- User registration data (name, email, password)
- Admin user exists: `admin@dance.com` (or your admin email)
- Passwords are hashed (NOT plain text)
- Role field: 'user' or 'admin'

**Query to check:**
```sql
SELECT id, name, email, role, created_at FROM users;
```

**What to verify:**
- ✅ New users appear after signup
- ✅ Login works with registered credentials
- ✅ Admin can access admin dashboard

---

### 2. **Classes Table** ✅
**Check for:**
- Class name, instructor, time, duration
- Level: 'Beginner', 'Intermediate', or 'Advanced'
- Student count and max students

**Query to check:**
```sql
SELECT * FROM classes ORDER BY created_at DESC;
```

**What to verify:**
- ✅ Classes appear in admin dashboard
- ✅ Can create new classes
- ✅ Can update/delete classes

---

### 3. **Events Table** ✅
**Check for:**
- Event name, date, location
- Status: 'Planning', 'Upcoming', 'Ongoing', 'Completed'

**Query to check:**
```sql
SELECT * FROM events ORDER BY date DESC;
```

**What to verify:**
- ✅ Events appear in admin dashboard
- ✅ Can create new events
- ✅ Can view event reviews

---

### 4. **Staff Table** ✅
**Check for:**
- Staff name, role, email, phone
- Avatar/icon field

**Query to check:**
```sql
SELECT * FROM staff ORDER BY created_at DESC;
```

**What to verify:**
- ✅ Staff members appear in admin dashboard
- ✅ Can add new staff
- ✅ Can delete staff

---

### 5. **Reviews Table** ✅
**Check for:**
- Student name, class name, rating (1-5)
- Comment text
- Status: 'pending', 'approved', 'rejected'
- Date of review

**Query to check:**
```sql
SELECT * FROM reviews ORDER BY created_at DESC;
```

**What to verify:**
- ✅ Reviews appear in admin dashboard
- ✅ Can approve/reject pending reviews
- ✅ Can filter by status

---

### 6. **Contact Messages Table** ✅
**Check for:**
- Name, email, phone, message
- Status: 'new', 'read', 'replied'

**Query to check:**
```sql
SELECT * FROM contact_messages ORDER BY created_at DESC;
```

**What to verify:**
- ✅ Contact form submissions are saved
- ✅ Messages appear in database

---

## Common Issues to Check

### ❌ Issue: "User not found" or Login fails
**Check:**
```sql
-- Verify user exists
SELECT email, role FROM users WHERE email = 'user@example.com';

-- Check password is hashed (should be long string, not plain text)
SELECT LENGTH(password) as pwd_length FROM users LIMIT 1;
-- Should be 60+ characters if using bcrypt
```

### ❌ Issue: "Unauthorized" or Token errors
**Check:**
- JWT_SECRET is set in backend environment
- Token is being generated correctly
- Token expiration time is reasonable

### ❌ Issue: Dashboard stats show 0
**Check:**
```sql
-- Verify data exists
SELECT COUNT(*) as total_classes FROM classes;
SELECT COUNT(*) as total_events FROM events;
SELECT COUNT(*) as total_staff FROM staff;
SELECT COUNT(*) as total_reviews FROM reviews;
```

### ❌ Issue: Can't create/update/delete records
**Check:**
- Foreign key constraints (if using SQL)
- Required fields are not NULL
- Unique constraints (email, etc.)
- Admin role verification in backend

---

## Database Connection Check

### Test Database Connection
```javascript
// Node.js/Express example
const db = require('./database');
db.query('SELECT 1', (err, results) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('Database connected successfully!');
  }
});
```

---

## Sample Test Data Queries

### Insert Test Admin User
```sql
-- Make sure to hash the password first!
INSERT INTO users (name, email, password, role) 
VALUES ('Admin', 'admin@dance.com', '$2b$10$hashed_password', 'admin');
```

### Insert Test Class
```sql
INSERT INTO classes (name, instructor, time, duration, level, students, icon) 
VALUES ('Ballet Basics', 'Sarah Johnson', '10:00:00', '60 min', 'Beginner', 15, '🩰');
```

### Insert Test Event
```sql
INSERT INTO events (name, date, location, status, icon) 
VALUES ('Annual Dance Competition', '2024-03-15', 'Main Hall', 'Upcoming', '🏆');
```

### Insert Test Review
```sql
INSERT INTO reviews (student_name, class_name, rating, comment, status, date) 
VALUES ('Alice Johnson', 'Ballet Basics', 5, 'Amazing class!', 'approved', CURDATE());
```

---

## MongoDB Checks (if using MongoDB)

### Check Collections
```javascript
use dance_academy;
show collections;
```

### Check Documents
```javascript
// Users
db.users.find().pretty();

// Classes
db.classes.find().pretty();

// Events
db.events.find().pretty();

// Staff
db.staff.find().pretty();

// Reviews
db.reviews.find().pretty();

// Contact Messages
db.contactmessages.find().pretty();
```

### Count Documents
```javascript
db.users.countDocuments();
db.classes.countDocuments();
db.events.countDocuments();
```

---

## API Response Format Check

When testing your backend, verify responses match these formats:

### Login Response ✅
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Classes List Response ✅
```json
{
  "classes": [
    {
      "id": 1,
      "name": "Ballet Basics",
      "instructor": "Sarah Johnson",
      "time": "10:00 AM",
      "duration": "60 min",
      "level": "Beginner",
      "students": 15,
      "icon": "🩰"
    }
  ]
}
```

### Dashboard Stats Response ✅
```json
{
  "totalClasses": 12,
  "totalEvents": 8,
  "trainers": 5,
  "activeStudents": 15,
  "reviews": 45,
  "enrollments": 187
}
```

---

## Quick Verification Steps

1. ✅ **Database is running** - Check connection
2. ✅ **Tables/Collections exist** - Verify schema
3. ✅ **Test data inserted** - Add sample records
4. ✅ **API endpoints work** - Test with Postman/curl
5. ✅ **Frontend connects** - Check browser console for errors
6. ✅ **Authentication works** - Login/logout flow
7. ✅ **CRUD operations work** - Create, Read, Update, Delete

---

## Debugging Tips

1. **Check Backend Logs** - Look for SQL errors or validation errors
2. **Check Browser Console** - Look for API call errors
3. **Check Network Tab** - Verify API requests/responses
4. **Test with Postman** - Isolate frontend vs backend issues
5. **Verify Environment Variables** - Database connection strings, JWT secret

---

## Need Help?

If you're seeing specific errors:
1. Check the error message in browser console
2. Check backend server logs
3. Verify database connection
4. Check API endpoint responses
5. Verify data format matches expected schema

