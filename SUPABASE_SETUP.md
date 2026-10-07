# ParkEase Supabase setup

## 1. Create and configure a Supabase project

1. Create a project at [supabase.com](https://supabase.com) and wait for its database to finish provisioning.
2. In the project dashboard, open **SQL Editor**, paste in [`supabase.sql`](./supabase.sql), and run it. This creates the bookings table and enables row-level security.
3. Open **Project Settings → API** (or **Data API**) and copy the **Project URL** and the **publishable key** (the legacy `anon` key also works).
4. In [`script.js`](./script.js), replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY` with those two values. These browser keys are designed to be public; never use a `service_role` or secret key in this app.

## 2. Enable sign-in providers

- In **Authentication → Providers**, enable **Email**. Keep email confirmation enabled for real deployments and configure the project's site URL and redirect URLs under **Authentication → URL Configuration**.
- Enable **Phone** and configure an SMS provider in **Authentication → SMS Provider**. Phone OTP login needs a provider and valid international-format numbers (for example, `+14155552671`); provider charges and verification requirements may apply.
- Email/password and phone OTP sign-ins are both available. Supabase treats them as distinct auth users unless you explicitly link identities, so using email for one account and phone for another will result in separate booking histories.

## 3. Run and test the app

Serve the folder over HTTP (for example, with VS Code Live Server); opening the HTML directly as a `file://` URL is not a suitable deployment setup. Sign up with email or request a phone OTP, then create a booking. Verify that the record appears in **Table Editor → bookings** with your `user_id`.

To check isolation, sign in as another user and confirm the first user's rows are not visible in the app or through the Supabase client. The `bookings` table policies restrict reads, inserts, and deletes to `auth.uid() = user_id`; do not disable RLS.

## Current scope

This wires account authentication and user-private booking history. Parking locations, displayed prices, and availability are still static browser data. For real paid or capacity-limited reservations, move price validation and inventory checks into a trusted server-side function or transactional database RPC; client-side values are not authoritative.
