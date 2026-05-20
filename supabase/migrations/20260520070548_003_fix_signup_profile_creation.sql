/*
  # Fix User Profile Creation During Sign-up

  1. Problem
    - Users can't create their profile during sign-up due to RLS timing
    - New auth users aren't immediately recognized by RLS policies
  
  2. Solution
    - Add a trigger to automatically create user profiles when users sign up
    - This works around the RLS timing issue
    - Profiles are created by the system, not the user
  
  3. Details
    - When a new user is created in auth.users
    - A corresponding profile is automatically created in user_profiles
    - No manual profile creation needed during signup
    - User profile uses default values for full_name and company_name
    - User can update these later
*/

-- Create a function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.user_profiles (id, full_name, company_name, role)
  VALUES (new.id, new.email, 'Not Set', 'reviewer');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop the trigger if it exists (to avoid conflicts)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create the trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
