-- ============================================
-- RLS Policies for Multi-App Identity System
-- ============================================
-- Run this in Supabase Dashboard → SQL Editor
-- ============================================

-- 1. Enable RLS on all tables
ALTER TABLE global_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_app_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- 2. APPS — readable by everyone (public lookup table)
CREATE POLICY "Apps are publicly readable"
  ON apps FOR SELECT
  USING (true);

-- 3. PROFILE_TYPES — readable by everyone (public lookup table)
CREATE POLICY "Profile types are publicly readable"
  ON profile_types FOR SELECT
  USING (true);

-- Allow authenticated users to create types (supports auto-setup)
CREATE POLICY "Authenticated users can create profile types"
  ON profile_types FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- 4. GLOBAL_PROFILES
-- Users can read their own profile
CREATE POLICY "Users can read own global profile"
  ON global_profiles FOR SELECT
  USING (auth.uid() = id);

-- Users can insert their own profile (on signup)
CREATE POLICY "Users can create own global profile"
  ON global_profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own global profile"
  ON global_profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 5. USER_PROFILES
-- Users can read their own profiles
CREATE POLICY "Users can read own user profiles"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

-- Users can create their own profiles
CREATE POLICY "Users can create own user profiles"
  ON user_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own profiles
CREATE POLICY "Users can update own user profiles"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own profiles
CREATE POLICY "Users can delete own user profiles"
  ON user_profiles FOR DELETE
  USING (auth.uid() = user_id);

-- 6. USER_APP_MEMBERSHIPS
-- Users can read their own memberships
CREATE POLICY "Users can read own app memberships"
  ON user_app_memberships FOR SELECT
  USING (auth.uid() = user_id);

-- Users can create their own memberships (on signup/join)
CREATE POLICY "Users can create own app memberships"
  ON user_app_memberships FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 7. SUBSCRIBERS — anyone can insert (newsletter signup), no read from client
CREATE POLICY "Anyone can subscribe to newsletter"
  ON subscribers FOR INSERT
  WITH CHECK (true);

-- 8. INQUIRIES — anyone can insert (contact form), no read from client
CREATE POLICY "Anyone can submit inquiry"
  ON inquiries FOR INSERT
  WITH CHECK (true);
