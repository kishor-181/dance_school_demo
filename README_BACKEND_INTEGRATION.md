# Backend Integration Guide

This React application has been integrated with a backend API. Follow these steps to connect it to your backend server.

## Setup

### 1. Install Dependencies

```bash
npm install
```

This will install axios and other required dependencies.

### 2. Configure Backend URL

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Replace `http://localhost:5000/api` with your actual backend API URL.

### 3. Backend API Endpoints Expected

Your backend should implement the following endpoints:

#### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/verify` - Verify authentication token
- `POST /api/auth/logout` - Logout user

#### Admin Endpoints
- `GET /api/admin/dashboard/stats` - Get dashboard statistics
- `GET /api/admin/classes` - Get all classes
- `POST /api/admin/classes` - Create a new class
- `PUT /api/admin/classes/:id` - Update a class
- `DELETE /api/admin/classes/:id` - Delete a class
- `GET /api/admin/events` - Get all events
- `POST /api/admin/events` - Create a new event
- `PUT /api/admin/events/:id` - Update an event
- `DELETE /api/admin/events/:id` - Delete an event
- `GET /api/admin/events/:id/reviews` - Get reviews for an event
- `GET /api/admin/staff` - Get all staff members
- `POST /api/admin/staff` - Create a new staff member
- `PUT /api/admin/staff/:id` - Update a staff member
- `DELETE /api/admin/staff/:id` - Delete a staff member
- `GET /api/admin/reviews` - Get all reviews
- `PUT /api/admin/reviews/:id/status` - Update review status
- `DELETE /api/admin/reviews/:id` - Delete a review

#### Public Endpoints
- `POST /api/contact` - Submit contact form

### 4. Authentication

The application uses JWT tokens for authentication. The token is stored in localStorage and automatically included in API requests via the Authorization header:

```
Authorization: Bearer <token>
```

### 5. API Response Formats

#### Login/Register Response
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user" // or "admin"
  }
}
```

#### Error Response
```json
{
  "message": "Error message here"
}
```

#### Dashboard Stats Response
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

#### List Response (Classes/Events/Staff/Reviews)
```json
{
  "classes": [...] // or "events", "staff", "reviews"
}
```

Or directly as an array:
```json
[...]
```

## Features Integrated

✅ User authentication (Login, SignUp, ForgotPassword)
✅ Admin dashboard with statistics
✅ Admin classes management (CRUD)
✅ Admin events management (CRUD)
✅ Admin staff management (CRUD)
✅ Admin reviews management
✅ Contact form submission
✅ Protected routes with role-based access
✅ Automatic token refresh handling
✅ Error handling and loading states

## Testing

1. Start your backend server
2. Update the `.env` file with your backend URL
3. Run the frontend: `npm run dev`
4. Test authentication and admin features

## Notes

- All API calls include error handling
- Loading states are shown during API requests
- Authentication tokens are automatically included in requests
- Unauthorized requests (401) automatically redirect to login
- The application gracefully handles API errors

