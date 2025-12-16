# Troubleshooting Guide

## Registration Failed - Common Issues

### 1. Backend Server Not Running ❌

**Error Message:** "Cannot connect to server. Please make sure your backend is running on http://localhost:5000"

**Solution:**
- Start your backend server
- Make sure it's running on port 5000 (or update the URL in `.env`)
- Check backend logs for errors

**Quick Check:**
```bash
# Test if backend is running
curl http://localhost:5000/api/auth/register
```

---

### 2. Wrong Backend URL ⚙️

**Error Message:** Network errors or connection refused

**Solution:**
1. Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

2. Update the URL if your backend runs on a different port:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

3. **Restart the dev server** after creating/updating `.env`:
```bash
# Stop the server (Ctrl+C) and restart
npm run dev
```

---

### 3. CORS (Cross-Origin Resource Sharing) Error 🌐

**Error Message:** "CORS policy" or "Access-Control-Allow-Origin"

**Solution:**
Your backend needs to allow requests from `http://localhost:5173` (Vite default port)

**Backend CORS Setup (Express.js example):**
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

---

### 4. Backend Endpoint Not Found 🔍

**Error Message:** "404 Not Found" or "Cannot POST /api/auth/register"

**Solution:**
- Verify your backend has the route: `POST /api/auth/register`
- Check backend route configuration
- Ensure API base path matches (should be `/api`)

---

### 5. Validation Errors 📝

**Error Message:** Specific validation messages from backend

**Common Issues:**
- Email already exists
- Password doesn't meet requirements
- Missing required fields
- Invalid email format

**Solution:**
- Check the error message displayed
- Fix the form data according to requirements
- Ensure password meets backend requirements

---

### 6. Database Connection Issues 💾

**Error Message:** Database errors in backend logs

**Solution:**
- Check database is running
- Verify database connection string
- Check database tables exist (see DATABASE_SCHEMA.md)
- Ensure database user has proper permissions

---

## Quick Debugging Steps

### Step 1: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for error messages
4. Check Network tab for failed requests

### Step 2: Check Backend Logs
- Look at your backend server terminal
- Check for error messages
- Verify requests are reaching the backend

### Step 3: Test Backend Directly
```bash
# Test registration endpoint
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "password": "Test123!@#"
  }'
```

### Step 4: Verify Environment Variables
```bash
# Check if .env file exists
ls -la .env

# Check current API URL (in browser console)
console.log(import.meta.env.VITE_API_BASE_URL)
```

---

## Testing Without Backend (Temporary)

If you want to test the frontend without a backend, you can temporarily modify the auth service to use localStorage:

**⚠️ This is only for testing - not for production!**

```javascript
// Temporary fallback in authService.js
async register(userData) {
  try {
    const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, userData);
    // ... existing code
  } catch (error) {
    // Temporary fallback for development
    if (error.code === 'ERR_NETWORK') {
      console.warn('Backend not available, using localStorage fallback');
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find(u => u.email === userData.email)) {
        throw { message: 'Email already registered' };
      }
      users.push({ ...userData, id: Date.now() });
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('user', JSON.stringify({ 
        name: userData.name, 
        email: userData.email, 
        role: 'user' 
      }));
      return { user: { name: userData.name, email: userData.email, role: 'user' } };
    }
    throw error;
  }
}
```

---

## Still Having Issues?

1. **Check Backend Status:**
   - Is the backend server running?
   - What port is it running on?
   - Are there any errors in backend logs?

2. **Check Network:**
   - Open browser DevTools → Network tab
   - Try registering again
   - Check the failed request details

3. **Verify Configuration:**
   - `.env` file exists and has correct URL
   - Dev server restarted after creating `.env`
   - Backend CORS allows frontend origin

4. **Check Backend Implementation:**
   - Route exists: `POST /api/auth/register`
   - Route handles the request correctly
   - Database connection works
   - Returns proper response format

---

## Expected Backend Response Format

Your backend should return:

**Success (200):**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error (400/409):**
```json
{
  "message": "Email already registered"
}
```

