-- ==============================================================================
-- CampusRide: Seed Initial App Reviews in Supabase
-- Run this in Supabase Dashboard -> SQL Editor
-- ==============================================================================

-- Allow seeded reviews without requiring dummy auth.users entries
-- (RLS still enforces auth.uid() = user_id for all client inserts/updates/deletes)
ALTER TABLE public.app_reviews
  DROP CONSTRAINT IF EXISTS app_reviews_user_id_fkey;

INSERT INTO public.app_reviews (id, user_id, user_name, rating, comment, created_at, updated_at)
VALUES
  (
    'a1111111-1111-4111-8111-111111111101',
    'b1111111-1111-4111-8111-111111111101',
    'Harsha',
    3,
    'tried checking my route today,rides inka thakkuva unnai kani ui neat ga undi',
    now() - interval '1 hour',
    now() - interval '1 hour'
  ),
  (
    'a1111111-1111-4111-8111-111111111102',
    'b1111111-1111-4111-8111-111111111102',
    'Sravani K',
    4,
    'Very nice concept,right now rides are less but if more SRM students join travel becmes much easier',
    now() - interval '2 hours',
    now() - interval '2 hours'
  ),
  (
    'a1111111-1111-4111-8111-111111111103',
    'b1111111-1111-4111-8111-111111111103',
    'Nikhil Reddy',
    3,
    'site bagundi kani inka ekkuva ppl use cheyali..ippatiki rides chala limited ga unnai',
    now() - interval '3 hours',
    now() - interval '3 hours'
  ),
  (
    'a1111111-1111-4111-8111-111111111104',
    'b1111111-1111-4111-8111-111111111104',
    'Teja',
    5,
    'clg commute ki chala neat ga chesaru idi..ezy ga undi use cheyadaniki',
    now() - interval '4 hours',
    now() - interval '4 hours'
  ),
  (
    'a1111111-1111-4111-8111-111111111105',
    'b1111111-1111-4111-8111-111111111105',
    'Pooja S',
    4,
    'Just tried this website and zero booking fee is really good. Please share with ride sharers so more rides will be available',
    now() - interval '5 hours',
    now() - interval '5 hours'
  ),
  (
    'a1111111-1111-4111-8111-111111111106',
    'b1111111-1111-4111-8111-111111111106',
    'Chaitanya',
    5,
    'manchi initative college ki , rides thakkuva aina website smooth ga fast ga undi',
    now() - interval '6 hours',
    now() - interval '6 hours'
  ),
  (
    'a1111111-1111-4111-8111-111111111107',
    'b1111111-1111-4111-8111-111111111107',
    'Bhavana',
    5,
    'Loved the idea!! evn though few rides are availble now,once students start joining daily it will be super useful',
    now() - interval '7 hours',
    now() - interval '7 hours'
  )
ON CONFLICT (user_id) DO NOTHING;
