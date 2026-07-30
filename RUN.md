# How to run Lumen locally

## 1. Install

```bash
cd lumen
npm install
```

## 2. Supabase (required for auth)

1. Create a free project at https://supabase.com
2. Go to **Project Settings → API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`
3. Go to **SQL Editor** and run the entire contents of `supabase/schema.sql`
4. In **Authentication → Providers**, make sure Email is enabled
5. (Optional) Disable “Confirm email” under Authentication → Settings for faster local testing

## 3. Environment file

```bash
cp .env.local.example .env.local
```

Fill at least the Supabase values. Stripe can stay empty for pure UI/auth/demo detection testing.

Example minimal `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 4. Stripe (optional for payments)

1. Create account at https://stripe.com
2. Create two recurring Prices: €9 and €19
3. Put Price IDs + keys in `.env.local`
4. For webhooks locally use Stripe CLI:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

## 5. Start

```bash
npm run dev
```

Open http://localhost:3000

## 6. Test the full flow

1. Go to `/en/signup` (or `/el/signup`) and create an account
2. You land on the Dashboard
3. Click **Connect**
4. Demo findings appear (Adobe, Gym, Cloud Storage, etc.)
5. Stats and recommended actions update
6. Try Settings and language switcher

## Notes

- Without Supabase keys the app will not auth — that is expected.
- Detection works in demo mode even if DB insert fails (returns findings to the UI).
- Real Gmail/Outlook OAuth is the main production next step.
