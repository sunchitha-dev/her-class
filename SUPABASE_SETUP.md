# Supabase Setup (HERCLASS)

Current app uses `src/data/mock.ts` + `src/lib/store.tsx` localStorage adapter. No Supabase keys are in frontend.

## 1. Create project

1. Create Supabase project.
2. Copy Project URL and anon key.
3. Create `.env`:

```bash
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

Never expose service-role key in frontend.

## 2. Tables (minimum)

Create tables with foreign keys/indexes:

- `profiles(id uuid pk references auth.users, full_name text, avatar_url text, bio text, role text, created_at timestamptz default now())`
- `instructor_profiles(user_id uuid pk references profiles, expertise text[], experience text, verification_status text default 'pending')`
- `courses(id uuid pk default gen_random_uuid(), instructor_id uuid references profiles, title text, description text, category text, thumbnail_url text, price integer, difficulty text, language text, status text, rating numeric, created_at timestamptz default now())`
- `course_sections(id uuid pk default gen_random_uuid(), course_id uuid references courses on delete cascade, title text, position int)`
- `lessons(id uuid pk default gen_random_uuid(), section_id uuid references course_sections on delete cascade, title text, video_url text, duration text, content text, position int)`
- `enrollments(id uuid pk default gen_random_uuid(), student_id uuid references profiles, course_id uuid references courses, payment_status text, enrolled_at timestamptz default now(), unique(student_id,course_id))`
- `lesson_progress(id uuid pk default gen_random_uuid(), student_id uuid references profiles, lesson_id uuid references lessons, completed boolean default false, playback_position numeric default 0, unique(student_id,lesson_id))`
- `wishlists(id uuid pk default gen_random_uuid(), user_id uuid references profiles, course_id uuid references courses, unique(user_id,course_id))`
- `reviews(id uuid pk default gen_random_uuid(), user_id uuid references profiles, course_id uuid references courses, rating int check (rating between 1 and 5), review_text text, created_at timestamptz default now())`
- `assignments`, `assignment_submissions`, `community_posts`, `comments`, `payments`, `notifications` as specified in product spec.

## 3. RLS

Enable RLS on every table. Policies:

- Profiles: user reads public profile fields; user updates own profile.
- Courses: public reads published; instructor CRUD own drafts; admin moderates status.
- Enrollments/progress/wishlist: user reads/writes own rows only.
- Payments: user reads own; writes only via server-side function/webhook.

## 4. Auth

- Enable email/password.
- Add email verification + password reset.
- Map auth user to `profiles` row on signup trigger.

## 5. Storage

Buckets: `avatars`, `course-thumbnails`, `resources`, `submissions`. Public read only where intended; authenticated writes with owner policies.

## 6. Payments (Razorpay)

- Use Razorpay test keys on server only.
- Create order server-side.
- Verify signature/webhook server-side.
- Grant enrollment only after trusted verification.
- Track `payments.provider_reference`, status, refunds, instructor payout ledger.

## 7. Frontend integration

1. Install: `npm i @supabase/supabase-js`
2. Create `src/lib/supabase.ts` client from env vars.
3. Replace mock adapter calls in `src/lib/store.tsx` and `src/lib/data.ts` with Supabase queries/RPC.
4. Keep role checks server-side (RLS + edge functions).
