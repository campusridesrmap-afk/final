-- ==============================================================================
-- CampusRide: App Reviews Table & Security Policies
-- SRM University-AP Carpooling Platform
--
-- Run this migration in Supabase SQL Editor.
-- Allows each authenticated user to submit one app rating & review.
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.app_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  user_name text NOT NULL DEFAULT 'SRM Student',
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_app_reviews_created_at
  ON public.app_reviews(created_at DESC);

ALTER TABLE public.app_reviews ENABLE ROW LEVEL SECURITY;

-- Anyone can read app reviews & community rating summary
CREATE POLICY "Anyone can view app reviews"
  ON public.app_reviews FOR SELECT
  USING (true);

-- Authenticated users can submit their single review
CREATE POLICY "Users can create their own app review"
  ON public.app_reviews FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Authenticated users can update their own review
CREATE POLICY "Users can update their own app review"
  ON public.app_reviews FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Authenticated users can delete their own review
CREATE POLICY "Users can delete their own app review"
  ON public.app_reviews FOR DELETE
  USING (auth.uid() = user_id);
