# Sign-Up Troubleshooting Guide

## Issue: "Sign up failed" Error

If you see "Sign up failed" when trying to create an account, follow these steps:

### Step 1: Check Browser Console
1. Open your browser's Developer Tools (F12 or Right-click → Inspect)
2. Go to the **Console** tab
3. Look for error messages that start with "Sign up error:"
4. The detailed error message will help identify the issue

### Step 2: Verify Environment Configuration

Make sure your `.env` file has the correct Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anonymous-key
```

**To get these:**
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click "Settings" → "API"
4. Copy the Project URL and anon key

### Step 3: Common Error Messages & Solutions

#### "This email is already registered"
- The email address is already used in your Supabase project
- Try with a different email address
- To test again with the same email, delete the user from Supabase:
  1. Go to Supabase Dashboard → Authentication → Users
  2. Find the user and click the menu (⋮)
  3. Click "Delete user"

#### "Password is too weak"
- Supabase requires passwords to be at least 6 characters
- Use a stronger password with numbers and special characters

#### "Invalid email address"
- Check that the email format is valid (example@company.com)
- Emails must contain @ and a domain

#### "Sign up failed: no user returned" or Other Generic Errors
- Check your internet connection
- Verify Supabase project is active
- Check that the database migrations were applied (see below)

### Step 4: Verify Database Setup

The sign-up process requires the `user_profiles` table to exist with proper permissions.

**Check if migrations were applied:**
1. Go to Supabase Dashboard
2. Click "SQL Editor"
3. Click "New query"
4. Run:
```sql
SELECT tablename FROM pg_tables WHERE schemaname = 'public';
```
5. You should see tables: `user_profiles`, `documents`, `processing_jobs`

**If tables don't exist:**
1. Go to SQL Editor
2. Click "New query"
3. Copy the migration SQL from `supabase/migrations/001_create_initial_schema.sql`
4. Paste and run it
5. Then run the SQL from `supabase/migrations/002_add_signup_policies.sql`

### Step 5: Check RLS Policies

The user_profiles table must have INSERT permissions for authenticated users.

**To verify:**
1. Go to Supabase Dashboard
2. Click "Authentication" → "Policies"
3. Select the `user_profiles` table
4. You should see these policies:
   - "Users can read own profile" (SELECT)
   - "Users can insert own profile during signup" (INSERT)
   - "Users can update own profile" (UPDATE)
   - "Users can delete own profile" (DELETE)

**If policies are missing:**
1. Go to SQL Editor
2. Run:
```sql
CREATE POLICY "Users can insert own profile during signup"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile"
  ON user_profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = id);
```

### Step 6: Clear Local Data & Try Again

Sometimes cached browser data causes issues:

1. **Clear browser cache:**
   - Press Ctrl+Shift+Delete (Windows/Linux) or Cmd+Shift+Delete (Mac)
   - Select "Cookies and other site data"
   - Click "Clear data"

2. **Or use Incognito/Private window:**
   - Open a new incognito/private window
   - Try signing up again
   - If it works, it was a cache issue

### Step 7: Test with Sample Data

Use these credentials to test:

```
Email: test@example.com
Password: TestPassword123!
Full Name: Test User
Company: Test Company
```

### Debugging Output

When you sign up, check the browser console for logs like:
```
Auth signup error: [error details]
Profile creation error: [error details]
Sign up error: [full error]
```

These logs will tell you exactly where the process failed.

## Testing Checklist

- [ ] `.env` file has correct Supabase URL and key
- [ ] Supabase project is active and accessible
- [ ] Database tables exist (`user_profiles`, `documents`, `processing_jobs`)
- [ ] RLS policies are in place
- [ ] Browser cookies/cache cleared
- [ ] Using valid email format
- [ ] Password is at least 6 characters
- [ ] No network connectivity issues

## Still Having Issues?

1. Check the browser console for exact error message
2. Verify all steps in the checklist above
3. Try in an incognito/private window
4. Check Supabase Dashboard for account lockout/limits
5. Verify database connection: Go to Supabase Dashboard → Settings → Database

## Working Sign-Up Flow

When everything is working correctly, you should see:

1. Form validation passes
2. "Creating Account..." appears on the button
3. Page redirects to dashboard
4. Your name appears in the top-right corner
5. Document list is empty (ready for uploads)

---

**Updated**: 2026-05-19
**Status**: All sign-up issues fixed with database policy updates
