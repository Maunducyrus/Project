# Sign-In Debugging Guide

## Problem: Sign-In Taking Too Long or Not Signing In

If you experience slow sign-in or the page doesn't redirect to the dashboard, this guide will help you debug the issue.

---

## What Was Fixed

### 1. **Deadlock Issue in Auth State Listener**
**Problem**: The `onAuthStateChange` callback was async and performed database queries, which caused Supabase to deadlock.

**Solution**: Wrapped the async database query in a separate IIFE (Immediately Invoked Function Expression) to avoid the deadlock:

```typescript
// BEFORE (causes deadlock):
supabase.auth.onAuthStateChange(async (_event, session) => {
  // ... await database query here
})

// AFTER (non-blocking):
supabase.auth.onAuthStateChange((_event, session) => {
  (async () => {
    // ... await database query here
  })();
})
```

### 2. **Added Delay After Sign-In**
**Problem**: The profile fetch might start before the auth session is fully established.

**Solution**: Added 500ms delay after successful sign-in to ensure the auth state is stable:

```typescript
await new Promise(resolve => setTimeout(resolve, 500));
```

### 3. **Improved Error Logging**
**Problem**: Errors weren't being logged, making it impossible to debug issues.

**Solution**: Added detailed console logging at every step:
- "Starting sign in process..."
- "Auth sign in error: [details]"
- "Sign in successful, session created"
- "Auth state updated"

### 4. **Better Error Messages**
**Problem**: Generic error messages didn't help users understand what went wrong.

**Solution**: Enhanced error detection to show:
- "Invalid email or password"
- "Please check your email to confirm your account"
- "No account found with this email"

---

## How to Test Sign-In

### Step 1: Open Browser Console
1. Press **F12** or Right-click → **Inspect**
2. Go to the **Console** tab
3. You'll see debug messages for each step

### Step 2: Try Signing In
Use an existing account or sign up first with:
- Email: test@example.com
- Password: TestPassword123!

Then sign in with the same credentials.

### Step 3: Check Console Output
You should see (in order):

```
Starting sign in process...
Sign in successful, session created
Auth state updated
```

If you see errors, note the exact message and refer to the troubleshooting section below.

---

## Expected Sign-In Flow

### Fast Path (< 2 seconds)
1. Enter email and password
2. Click "Sign In"
3. Button shows "Signing in..."
4. Within 1-2 seconds: Page redirects to dashboard
5. Dashboard loads with your name in top-right

### If It's Taking Longer
1. Check browser console for error messages
2. Verify your internet connection
3. Check that the Supabase project is active
4. Try in an incognito/private window (to clear cache)

---

## Troubleshooting

### Issue: "Invalid email or password"
**Solution:**
- Double-check email and password are correct
- Passwords are case-sensitive
- Make sure you signed up first before trying to sign in

### Issue: "No account found with this email"
**Solution:**
- You haven't created an account with this email yet
- Try sign-up first from the landing page
- Check you're using the correct email address

### Issue: Sign-in takes 10+ seconds
**Solutions:**
1. Check your internet connection
2. Verify Supabase project status:
   - Go to Supabase Dashboard → Settings → General
   - Make sure project status is "Active"
3. Clear browser cache:
   - Ctrl+Shift+Delete (Windows/Linux) or Cmd+Shift+Delete (Mac)
   - Select "Cookies and other site data"
4. Try incognito/private window

### Issue: Sign-in succeeds but dashboard doesn't load
**Solutions:**
1. Check console for errors
2. Verify you have a profile in the database:
   - Go to Supabase Dashboard → SQL Editor
   - Run: `SELECT * FROM user_profiles;`
   - Your user should be listed
3. Try refreshing the page (Ctrl+R or Cmd+R)

### Issue: Stuck on loading screen
**Solutions:**
1. Check if auth state is updating:
   - Console should show "Auth state updated"
   - If not, there's a database connection issue
2. Check network tab in DevTools:
   - Supabase requests should complete successfully
3. Verify user_profiles table has proper RLS policies:
   - User should be able to read own profile

---

## Console Debug Codes

### What Each Console Message Means

| Message | Meaning |
|---------|---------|
| "Starting sign in process..." | SignIn component submitted the form |
| "Auth sign in error: [details]" | Supabase auth failed - check error details |
| "Sign in successful, session created" | Auth succeeded, waiting for state update |
| "Auth state updated" | Auth listener confirmed the session |
| "Error fetching profile:" | Database query failed after auth |

### Example Successful Console Output
```
SignIn.tsx:26 Attempting sign in...
AuthContext.tsx:128 Starting sign in process...
AuthContext.tsx:138 Sign in successful, session created
AuthContext.tsx:143 Auth state updated
SignIn.tsx:31 Sign in successful, redirecting...
```

---

## Network Debugging

### Check Network Requests
1. Open DevTools (F12)
2. Click **Network** tab
3. Sign in
4. Look for Supabase API requests (should be under `supabase.co`)
5. Check that requests return status **200** (success)

### Common Network Issues
| Status | Problem |
|--------|---------|
| 401 | Invalid credentials |
| 403 | Forbidden (RLS policy issue) |
| 500 | Server error |
| Timeout | Network connectivity issue |

---

## Database Verification

### Check if Profile Exists After Sign-Up
1. Go to Supabase Dashboard
2. Click **SQL Editor**
3. Click **New Query**
4. Run:
```sql
SELECT id, full_name, company_name, role FROM user_profiles ORDER BY created_at DESC LIMIT 5;
```
5. Your profile should appear in results

### Check RLS Policies
1. Go to **Authentication** → **Policies**
2. Select `user_profiles` table
3. Verify these policies exist:
   - ✓ "Users can read own profile" (SELECT)
   - ✓ "Users can insert own profile during signup" (INSERT)
   - ✓ "Users can update own profile" (UPDATE)
   - ✓ "Users can delete own profile" (DELETE)

---

## Performance Tips

### Speed Up Sign-In
1. **Use a wired connection** if possible
2. **Close other browser tabs** to reduce network traffic
3. **Clear browser cache** (Ctrl+Shift+Delete)
4. **Check network speed**: https://speedtest.net
5. **Reduce distance to Supabase server**:
   - Go to Supabase Dashboard → Settings → General
   - Check the region where your database is hosted

### Optimize Network Requests
1. Check DevTools Network tab during sign-in
2. Look for slow requests
3. If Supabase requests are slow:
   - Check your internet connection
   - Try a different network
   - Contact Supabase support if issue persists

---

## Testing Checklist

Before reporting an issue, verify:

- [ ] Internet connection is working
- [ ] Supabase project is active (check dashboard)
- [ ] Email and password are correct
- [ ] Account exists (try sign-up first)
- [ ] Browser console shows no errors
- [ ] Tried in incognito/private window
- [ ] Cleared browser cache
- [ ] Waited at least 5 seconds for completion
- [ ] Checked all console messages

---

## Sign-In Process Flow

```
User Input
    ↓
SignIn Component validates form
    ↓
Calls signIn(email, password)
    ↓
Supabase authenticates credentials
    ↓
✓ Success: Creates auth session
    ↓
Waits 500ms for state stabilization
    ↓
onAuthStateChange listener fires
    ↓
Sets user state with auth data
    ↓
Fetches user_profiles from database
    ↓
Sets profile state
    ↓
Dashboard checks authLoading and user
    ↓
Redirects to dashboard (if authenticated)
    ↓
Dashboard fetches documents and renders
```

---

## Common Solutions Quick Reference

| Problem | Quick Fix |
|---------|-----------|
| "Invalid email or password" | Check credentials |
| "No account found" | Sign up first |
| Takes 10+ seconds | Check internet, clear cache |
| Stuck on loading | Refresh page, check console |
| Dashboard shows wrong data | Verify user_id in profiles table |
| Sign-in succeeds but no profile shown | Ensure profile exists in database |

---

## Advanced Debugging

### Enable Verbose Logging
Add this to the console to see all Supabase logs:
```javascript
localStorage.setItem('debug', '*')
location.reload()
```

### Test Supabase Connection
Run this in the console:
```javascript
import { supabase } from './lib/supabase'
supabase.auth.getSession().then(data => console.log('Session:', data))
```

### Test Database Access
```javascript
supabase.from('user_profiles').select('*').then(data => console.log('Profiles:', data))
```

---

## Still Having Issues?

1. **Gather Information**:
   - Copy console error messages
   - Note how long sign-in takes
   - Check what happens step-by-step

2. **Check Documentation**:
   - Read TROUBLESHOOTING_SIGNUP.md for auth issues
   - Check this guide's Console Debug section
   - Review the Testing Checklist

3. **Try These Steps**:
   - Sign up with a new account
   - Test with a different browser
   - Disable browser extensions
   - Try on a different network

---

**Last Updated**: 2026-05-19
**Version**: 1.1 (with auth deadlock fix)

The sign-in flow should now be fast and reliable!
