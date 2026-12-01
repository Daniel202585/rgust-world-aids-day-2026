# RGUST World AIDS Day 2026

Interactive participant activities and a protected response dashboard for the Rajiv Gandhi University of Science & Technology, Department of Guidance & Counselling.

Routes: `/` participant activities; `/admin` administrator response dashboard.

Configure these Vercel environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Use the dedicated World AIDS Day Supabase project only. Never expose a service-role key in browser code.

The database table `public.world_aids_day_2026_submissions` has row-level security. Public users may submit responses; viewing submissions is restricted by RLS to the designated authenticated administrator email.
