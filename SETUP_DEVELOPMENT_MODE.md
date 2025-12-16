# Development Mode Setup

## Quick Fix for "ERR_CONNECTION_REFUSED"

Since your backend server is not running, you can enable **Development Mode** to test the frontend using localStorage.

## Step 1: Create `.env` File

Create a file named `.env` in the root directory with this content:

```env
# Development Mode: Use localStorage fallback when backend is not available
VITE_USE_LOCALSTORAGE_FALLBACK=true

# Backend API URL (only used when VITE_USE_LOCALSTORAGE_FALLBACK is false)
# VITE_API_BASE_URL=http://localhost:5000/api
```

## Step 2: Restart Dev Server

After creating the `.env` file, restart your development server:

1. Stop the current server (Ctrl+C in terminal)
2. Run again: `npm run dev`

## How It Works

When `VITE_USE_LOCALSTORAGE_FALLBACK=true`:
- ✅ Registration works (stores in localStorage)
- ✅ Login works (checks localStorage)
- ✅ Admin login works (admin@dance.com / admin123)
- ✅ User data persists in browser
- ⚠️ Admin features may not work fully (they need backend API)

## Testing

### Register a New User:
1. Go to Sign Up page
2. Fill in the form
3. Submit - it will work without backend!

### Login:
1. Use the email/password you registered with
2. Or use admin credentials:
   - Email: `admin@dance.com`
   - Password: `admin123`
   - Role: Admin

## When You're Ready for Backend

When you set up your backend server:

1. Update `.env` file:
```env
# Disable localStorage fallback
VITE_USE_LOCALSTORAGE_FALLBACK=false

# Set your backend URL
VITE_API_BASE_URL=http://localhost:5000/api
```

2. Restart dev server

3. Your app will now use the real backend API!

## Notes

- ⚠️ Development mode is for **testing only** - not for production
- ⚠️ Data is stored in browser localStorage (clears if you clear browser data)
- ⚠️ Admin dashboard features may not work fully without backend
- ✅ Perfect for testing frontend UI and user flows

