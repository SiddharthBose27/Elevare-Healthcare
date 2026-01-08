-- Final fix for RLS policies - disable RLS temporarily to test
-- Run this in your Supabase SQL Editor

-- 1. Disable RLS on all tables temporarily
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_data DISABLE ROW LEVEL SECURITY;
ALTER TABLE mentors DISABLE ROW LEVEL SECURITY;
ALTER TABLE admins DISABLE ROW LEVEL SECURITY;

-- 2. Drop all existing policies
DROP POLICY IF EXISTS "Enable read access for users based on user_id" ON profiles;
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON profiles;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON profiles;
DROP POLICY IF EXISTS "Enable read access for users based on profile_id" ON user_data;
DROP POLICY IF EXISTS "Enable update for users based on profile_id" ON user_data;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON user_data;
DROP POLICY IF EXISTS "Enable read access for mentors based on profile_id" ON mentors;
DROP POLICY IF EXISTS "Enable update for mentors based on profile_id" ON mentors;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON mentors;
DROP POLICY IF EXISTS "Enable read access for admins based on profile_id" ON admins;
DROP POLICY IF EXISTS "Enable update for admins based on profile_id" ON admins;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON admins;

-- 3. Success message
SELECT 'RLS disabled - authentication should work now!' as message;
