-- ============================================
-- Seed Data for SaSarjan / 10xGrowth Platform
-- ============================================
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. Seed Apps
INSERT INTO apps (slug, name)
VALUES 
  ('sasarjan', 'SaSarjan'),
  ('10xgrowth', '10xGrowth'),
  ('talentexcel', 'TalentExcel')
ON CONFLICT (slug) DO NOTHING;

-- 2. Seed Profile Types
INSERT INTO profile_types (slug, label)
VALUES 
  ('entrepreneur', 'Entrepreneur'),
  ('investor', 'Investor'),
  ('student', 'Student'),
  ('professional', 'Professional')
ON CONFLICT (slug) DO NOTHING;
