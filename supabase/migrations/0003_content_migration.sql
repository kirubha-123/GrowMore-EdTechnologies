-- GROWMORE EDTECHNOLOGIES - Content Migration Schema Extensions
-- Version: 0003_content_migration.sql

-- 1. Extend internships table with pricing, FAQs, responsibilities, requirements, outcomes, sample projects
ALTER TABLE public.internships
  ADD COLUMN IF NOT EXISTS fees_label TEXT DEFAULT 'Online: ₹8,000 · Offline: ₹15,000',
  ADD COLUMN IF NOT EXISTS pricing_online INTEGER DEFAULT 8000,
  ADD COLUMN IF NOT EXISTS pricing_offline INTEGER DEFAULT 15000,
  ADD COLUMN IF NOT EXISTS certificate_included BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS outcomes JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS sample_projects JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS faqs JSONB NOT NULL DEFAULT '[]'::jsonb;

-- 2. Extend internship_applications with College, Degree, Branch, Passing Year
ALTER TABLE public.internship_applications
  ADD COLUMN IF NOT EXISTS college TEXT,
  ADD COLUMN IF NOT EXISTS degree TEXT,
  ADD COLUMN IF NOT EXISTS branch TEXT,
  ADD COLUMN IF NOT EXISTS passing_year TEXT;

-- 3. Create training_programs table
CREATE TABLE IF NOT EXISTS public.training_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  duration TEXT NOT NULL,
  fees TEXT NOT NULL,
  certification TEXT NOT NULL,
  projects TEXT NOT NULL,
  trainer TEXT NOT NULL,
  description TEXT,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  cover_image TEXT,
  is_published BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_training_programs_slug ON public.training_programs(slug);
CREATE INDEX IF NOT EXISTS idx_training_programs_published ON public.training_programs(is_published, display_order);

DROP TRIGGER IF EXISTS set_training_programs_updated_at ON public.training_programs;
CREATE TRIGGER set_training_programs_updated_at
  BEFORE UPDATE ON public.training_programs
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.training_programs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public reads published training programs" ON public.training_programs
  FOR SELECT USING (is_published = true OR public.is_admin());
CREATE POLICY "Admins manage training programs" ON public.training_programs
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 4. Extend projects with outcome/impact statement
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS impact TEXT;

-- 5. Extend jobs & job_applications with experience
ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS experience TEXT DEFAULT '0-2 years';

ALTER TABLE public.job_applications
  ADD COLUMN IF NOT EXISTS experience TEXT;

-- 6. Extend blog_posts with reading time label
ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS read_time TEXT DEFAULT '5 min';
