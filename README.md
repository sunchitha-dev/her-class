# HERCLASS

Women-teaching-women learning marketplace (frontend build with mock data adapter).

## Run

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## What works now

- Folio Room-inspired landing hero with 12 3D orbiting course objects (drag/throw, hover, focus, scroll spin, shuffle, search filter, category filter, Orbit/Grid).
- Routes: `/`, `/explore`, `/course/:id`, `/learn/:courseId`, `/login`, `/signup`, `/teach`, `/onboarding/instructor`, `/instructor/dashboard`, `/instructor/courses`, `/instructor/create-course`, `/instructor/earnings`, `/dashboard`, `/my-learning`, `/my-shelf`, `/community`, `/profile/:id`, `/admin`.
- Mock auth, enrollment, wishlist/shelf, lesson progress, course creator draft save (localStorage).
- Search and filters return real matches from mock course data.

## Not connected

Backend is **not** connected. Supabase/Razorpay/video hosting are architecture targets only. No fake success for real payments/backend writes. See `SUPABASE_SETUP.md`.
