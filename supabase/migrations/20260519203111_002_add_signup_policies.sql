/*
  # Add Sign-up RLS Policies

  1. Add missing INSERT policy to user_profiles
    - Allow authenticated users to create their own profile
  2. Ensure proper policy coverage for all operations
    
  Status: Fixes sign-up failures due to missing INSERT permission
*/

-- Add INSERT policy for user_profiles to allow sign-up
CREATE POLICY "Users can insert own profile during signup"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Add DELETE policy for completeness
CREATE POLICY "Users can delete own profile"
  ON user_profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = id);
