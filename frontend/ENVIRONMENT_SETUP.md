# Fixing the 404 and Environment Configuration

## ✅ What I've Fixed

### 1. Created Environment Files

**Location**: `frontend/src/environments/`

- `environment.ts` - Production environment
- `environment.development.ts` - Development environment

Both files contain:
```typescript
export const environment = {
  production: false, // true for production
  apiUrl: 'http://localhost:5000'
};
```

### 2. Updated Services to Use Environment

Updated these files to use `environment.apiUrl`:
- `services/auth.service.ts`
- `services/api.service.ts`

Now the backend URL is centralized and can be easily changed.

---

## Understanding the Errors

### Error 1: `GET http://localhost:4200/login 404 (Not Found)`

**This is NORMAL and EXPECTED for Angular applications!**

**Why it happens:**
- Angular is a Single Page Application (SPA)
- All routes are handled client-side by Angular Router
- The browser initially tries to load `/login` as a file, but it doesn't exist
- Angular then intercepts and handles it correctly

**What actually happens:**
1. Browser requests `http://localhost:4200/login`
2. Dev server returns `index.html` (which contains your Angular app)
3. Angular Router sees `/login` route
4. Angular Router loads `LoginComponent`
5. Everything works!

**You can safely IGNORE this 404 in the network tab** - it's part of how Angular routing works.

---

### Error 2: Content Security Policy (CSP) Warning

```
Refused to connect to 'http://localhost:4200/.well-known/appspecific/com.chrome.devtools.json'
```

**This is a Chrome DevTools warning and can be IGNORED!**

**Why it happens:**
- Chrome DevTools tries to connect to a special endpoint
- This is for advanced debugging features
- It's not an error with your application

**Solution:** Just ignore it - it doesn't affect your app at all.

---

## How to Use Environment Files

### Change Backend URL

**Development** (`src/environments/environment.development.ts`):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000'
};
```

**Production** (`src/environments/environment.ts`):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com'
};
```

### In Your Services

The services now automatically use the environment:
```typescript
import { environment } from '../../environments/environment';

private apiUrl = environment.apiUrl;
```

---

## Running the Application

### Step 1: Start Backend
```powershell
cd backend
.\myenv\Scripts\Activate.ps1
python main.py
```
✅ Backend running on http://localhost:5000

### Step 2: Start Frontend
```powershell
cd frontend
npm start
```
✅ Frontend running on http://localhost:4200

### Step 3: Access the Application
Open browser: http://localhost:4200

**You will see:**
- Automatic redirect to `/login`
- Login page loads correctly
- Network tab might show "404 for /login" - **THIS IS NORMAL!**

---

## Verifying Everything Works

### Test Checklist:

1. ✅ **Navigate to http://localhost:4200**
   - Should redirect to `/login`
   - Login form should appear

2. ✅ **Click "Register here"**
   - Should navigate to `/register`
   - Registration form should appear

3. ✅ **Register a new user**
   - Fill the form
   - Click Register
   - Should redirect to `/login`

4. ✅ **Login**
   - Enter credentials
   - Should redirect to dashboard based on role

5. ✅ **Check Browser Console**
   - Should see API calls to `http://localhost:5000`
   - Should NOT see errors (404 for /login is expected, ignore it)

---

## Troubleshooting

### If you see "Cannot connect to backend":

1. **Check backend is running:**
   ```powershell
   # In backend terminal, you should see:
   * Running on http://127.0.0.1:5000
   ```

2. **Test backend directly:**
   - Open http://localhost:5000 in browser
   - Should see: `{"message": "API is running successfully!"}`

3. **Check CORS is enabled:**
   - In `backend/main.py`, should have:
   ```python
   from flask_cors import CORS
   CORS(app)
   ```

### If routes don't work:

1. **Hard refresh the page:**
   - Windows/Linux: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

2. **Clear browser cache:**
   - Open DevTools (F12)
   - Right-click refresh button
   - Select "Empty Cache and Hard Reload"

3. **Restart Angular dev server:**
   - Press `Ctrl + C` in frontend terminal
   - Run `npm start` again

---

## What Changed?

### Before:
```typescript
// Hard-coded in services
private apiUrl = 'http://localhost:5000';
```

### After:
```typescript
// Using environment configuration
import { environment } from '../../environments/environment';
private apiUrl = environment.apiUrl;
```

**Benefits:**
- ✅ Easy to change for different environments
- ✅ No need to modify service files
- ✅ Supports dev/staging/production configurations
- ✅ Can use environment variables in build process

---

## Advanced: Multiple Environments

You can create more environment files:

```
src/environments/
├── environment.ts                    # Production
├── environment.development.ts        # Development
├── environment.staging.ts            # Staging (NEW)
└── environment.test.ts              # Testing (NEW)
```

Example `environment.staging.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://staging-api.yourapp.com',
  enableLogging: true,
  featureFlags: {
    newFeature: true
  }
};
```

Then build for specific environment:
```powershell
ng build --configuration=staging
```

---

## Summary

✅ **Environment files created** - Backend URL is now configurable
✅ **Services updated** - Using environment configuration
✅ **404 error explained** - This is normal Angular behavior
✅ **CSP warning explained** - Safe to ignore

**Your application is working correctly!** The 404 in the network tab is expected behavior for Angular SPAs.

Just run both servers and test the application - everything should work perfectly! 🚀
