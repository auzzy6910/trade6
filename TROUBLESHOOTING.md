# Troubleshooting Registration Issues

## Common Issues and Solutions

### 1. "Registration failed" Error

This usually means one of the following:

#### A. Backend Server Not Running
**Solution:** Make sure the backend server is running on port 5000.

```bash
# In the root directory, run:
npm run server

# Or to run both frontend and backend:
npm run dev:full
```

You should see:
```
🚀 Server running on http://localhost:5000
📊 Trading Dashboard API ready
```

#### B. Missing .env File
**Solution:** Create a `.env` file in the root directory with:

```env
DATABASE_URL=postgresql://neondb_owner:npg_yYU9KAZElX7a@ep-withered-wind-ahspngz2-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
PORT=5000
NODE_ENV=development
```

**Note:** Copy `.env.example` to `.env` and update with your actual values.

#### C. Database Connection Issues
**Solution:** 
1. Check if your Neon database is active (free tier databases sleep after inactivity)
2. Wake up the database by connecting via the Neon console
3. Verify your DATABASE_URL is correct

#### D. Port Already in Use
**Solution:** If port 5000 is already in use, either:
- Stop the other service using port 5000
- Change the PORT in `.env` to a different port (e.g., 5001)
- Update the vite.config.ts proxy target to match

### 2. "Cannot connect to server" Error

This means the frontend can't reach the backend.

**Check:**
1. Is the backend server running? (See solution 1A)
2. Is the proxy configured correctly in `vite.config.ts`?
3. Check browser console for CORS errors

### 3. Check Server Logs

When you try to register, check the terminal where the server is running. You should see:
```
📝 Registration attempt: { email: '...', fullName: '...' }
🔒 Hashing password...
💾 Creating user in database...
✅ User created: { id: ..., email: '...' }
✅ Registration successful for: ...
```

If you see errors, they will help identify the issue.

### 4. Quick Diagnostic Steps

1. **Check if server is running:**
   ```bash
   curl http://localhost:5000/api/health
   ```
   Should return: `{"status":"ok","message":"Server is running"}`

2. **Check browser console:**
   - Open Developer Tools (F12)
   - Go to Network tab
   - Try registering
   - Check the `/api/auth/register` request
   - Look at the response status and body

3. **Check server terminal:**
   - Look for error messages
   - Check if database connection succeeded

### 5. Still Having Issues?

1. Make sure all dependencies are installed:
   ```bash
   npm install
   cd server
   npm install
   ```

2. Verify Node.js version (should be >= 18):
   ```bash
   node --version
   ```

3. Try restarting both frontend and backend servers



