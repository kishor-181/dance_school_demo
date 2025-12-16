# Database Schema Reference

This document outlines the database structure needed for the Dance Academy backend integration.

## Database Tables/Collections

### 1. Users Table
**Purpose:** Store user accounts (students and admins)

```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL, -- Hashed password
  phone VARCHAR(20),
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**MongoDB Example:**
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String ('user' | 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

**API Endpoints:**
- `POST /api/auth/register` - Creates new user
- `POST /api/auth/login` - Authenticates user

---

### 2. Classes Table
**Purpose:** Store dance classes information

```sql
CREATE TABLE classes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  instructor VARCHAR(255) NOT NULL,
  time TIME NOT NULL,
  duration VARCHAR(50) NOT NULL,
  level ENUM('Beginner', 'Intermediate', 'Advanced') NOT NULL,
  students INT DEFAULT 0,
  max_students INT DEFAULT 20,
  icon VARCHAR(10) DEFAULT '💃',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**MongoDB Example:**
```javascript
{
  _id: ObjectId,
  name: String,
  instructor: String,
  time: String, // e.g., "10:00 AM" or "14:00"
  duration: String, // e.g., "60 min"
  level: String ('Beginner' | 'Intermediate' | 'Advanced'),
  students: Number,
  maxStudents: Number,
  icon: String,
  createdAt: Date,
  updatedAt: Date
}
```

**API Endpoints:**
- `GET /api/admin/classes` - Get all classes
- `POST /api/admin/classes` - Create new class
- `PUT /api/admin/classes/:id` - Update class
- `DELETE /api/admin/classes/:id` - Delete class

---

### 3. Events Table
**Purpose:** Store dance events and competitions

```sql
CREATE TABLE events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  location VARCHAR(255) NOT NULL,
  status ENUM('Planning', 'Upcoming', 'Ongoing', 'Completed') DEFAULT 'Planning',
  icon VARCHAR(10) DEFAULT '🎭',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**MongoDB Example:**
```javascript
{
  _id: ObjectId,
  name: String,
  date: Date,
  location: String,
  status: String ('Planning' | 'Upcoming' | 'Ongoing' | 'Completed'),
  icon: String,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

**API Endpoints:**
- `GET /api/admin/events` - Get all events
- `POST /api/admin/events` - Create new event
- `PUT /api/admin/events/:id` - Update event
- `DELETE /api/admin/events/:id` - Delete event
- `GET /api/admin/events/:id/reviews` - Get reviews for event

---

### 4. Staff Table
**Purpose:** Store staff/instructor information

```sql
CREATE TABLE staff (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL, -- e.g., 'Ballet Instructor'
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  avatar VARCHAR(10) DEFAULT '👨‍🏫',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**MongoDB Example:**
```javascript
{
  _id: ObjectId,
  name: String,
  role: String,
  email: String (unique),
  phone: String,
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

**API Endpoints:**
- `GET /api/admin/staff` - Get all staff
- `POST /api/admin/staff` - Create new staff member
- `PUT /api/admin/staff/:id` - Update staff member
- `DELETE /api/admin/staff/:id` - Delete staff member

---

### 5. Reviews Table
**Purpose:** Store student reviews/feedback

```sql
CREATE TABLE reviews (
  id INT PRIMARY KEY AUTO_INCREMENT,
  student_id INT,
  student_name VARCHAR(255) NOT NULL,
  class_id INT,
  class_name VARCHAR(255),
  event_id INT NULL, -- Optional, for event reviews
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  date DATE DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (class_id) REFERENCES classes(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
);
```

**MongoDB Example:**
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: 'users'),
  student: String, // Denormalized for easier queries
  classId: ObjectId (ref: 'classes'),
  class: String, // Denormalized
  eventId: ObjectId (ref: 'events'), // Optional
  rating: Number (1-5),
  comment: String,
  status: String ('pending' | 'approved' | 'rejected'),
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**API Endpoints:**
- `GET /api/admin/reviews` - Get all reviews
- `PUT /api/admin/reviews/:id/status` - Update review status
- `DELETE /api/admin/reviews/:id` - Delete review

---

### 6. Contact Messages Table
**Purpose:** Store contact form submissions

```sql
CREATE TABLE contact_messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**MongoDB Example:**
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  message: String,
  status: String ('new' | 'read' | 'replied'),
  createdAt: Date
}
```

**API Endpoints:**
- `POST /api/contact` - Submit contact form

---

### 7. Dashboard Statistics (Computed/View)

**Purpose:** Aggregate statistics for admin dashboard

You can create a view or compute these on-the-fly:

```sql
-- Example SQL View
CREATE VIEW dashboard_stats AS
SELECT 
  (SELECT COUNT(*) FROM classes) AS total_classes,
  (SELECT COUNT(*) FROM events) AS total_events,
  (SELECT COUNT(*) FROM staff) AS trainers,
  (SELECT COUNT(DISTINCT student_id) FROM reviews WHERE status = 'approved') AS active_students,
  (SELECT COUNT(*) FROM reviews) AS reviews,
  (SELECT SUM(students) FROM classes) AS enrollments;
```

**MongoDB Example:**
```javascript
// Compute in aggregation pipeline
{
  totalClasses: Number,
  totalEvents: Number,
  trainers: Number,
  activeStudents: Number,
  reviews: Number,
  enrollments: Number
}
```

**API Endpoint:**
- `GET /api/admin/dashboard/stats` - Get dashboard statistics

---

## Sample Data for Testing

### Default Admin User
```sql
INSERT INTO users (name, email, password, role) 
VALUES ('Admin', 'admin@dance.com', '$2b$10$hashed_password_here', 'admin');
```

### Sample Classes
```sql
INSERT INTO classes (name, instructor, time, duration, level, students, icon) VALUES
('Ballet Basics', 'Sarah Johnson', '10:00:00', '60 min', 'Beginner', 15, '🩰'),
('Hip Hop Moves', 'Mike Chen', '14:00:00', '45 min', 'Intermediate', 20, '🎤');
```

### Sample Events
```sql
INSERT INTO events (name, date, location, status, icon) VALUES
('Annual Dance Competition', '2024-03-15', 'Main Hall', 'Upcoming', '🏆'),
('Spring Recital', '2024-04-20', 'Theater', 'Planning', '🎭');
```

---

## Database Relationships

```
users (1) ──┐
            ├── reviews (many)
classes (1) ─┘
            └── reviews (many)
events (1) ─── reviews (many)
staff (1) ─── classes (many) [via instructor name/email]
```

---

## Indexes for Performance

```sql
-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Classes
CREATE INDEX idx_classes_instructor ON classes(instructor);
CREATE INDEX idx_classes_level ON classes(level);

-- Events
CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_events_status ON events(status);

-- Reviews
CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_class_id ON reviews(class_id);
CREATE INDEX idx_reviews_event_id ON reviews(event_id);
CREATE INDEX idx_reviews_student_id ON reviews(student_id);
```

---

## Environment Variables for Database

```env
# MySQL/PostgreSQL
DB_HOST=localhost
DB_PORT=3306
DB_NAME=dance_academy
DB_USER=root
DB_PASSWORD=your_password

# MongoDB
MONGODB_URI=mongodb://localhost:27017/dance_academy

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here
```

---

## Notes

1. **Password Hashing:** Always hash passwords using bcrypt or similar before storing
2. **JWT Tokens:** Store tokens client-side (localStorage), not in database
3. **Soft Deletes:** Consider adding `deleted_at` column for soft deletes
4. **Audit Trail:** Consider adding `created_by` and `updated_by` fields
5. **Validation:** Validate all inputs on backend before database operations
6. **Relationships:** Use foreign keys in SQL or references in MongoDB for data integrity

