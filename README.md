# 💝 Memora — Personalized Surprise Websites

A production-ready web application for a freelancing business that creates personalized surprise websites
(birthday, anniversary, proposal, farewell, confession, countdown and more) for college students and young customers.

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router
- **Backend / Database:** Supabase (PostgreSQL + Auth + Storage)
- **Icons:** lucide-react
- **Deployment:** Vercel (static export works anywhere)

## Project Structure

```
├── public/                  # static assets (favicon)
├── supabase/migrations/     # SQL migrations for tables, RLS, storage
├── src/
│   ├── components/
│   │   ├── common/          # buttons, fields, alerts, spinners
│   │   ├── layout/          # navbar, footer, admin layout
│   │   ├── landing/         # home page sections
│   │   ├── order/           # multi-step order form
│   │   └── admin/           # admin dashboard UI
│   ├── pages/               # routes
│   ├── hooks/               # auth, page meta, upload manager
│   ├── lib/                 # supabase client
│   ├── services/            # orders, files, auth API
│   ├── types/               # TS types (+ Supabase DB types)
│   ├── utils/               # validators, formatters, whatsapp helper
│   └── data/                # surprise types, packages, constants
```

## 1. Create a Supabase project

1. Go to https://supabase.com → **New project** (free tier is fine).
2. Choose a region close to your customers (e.g. Mumbai/Singapore).
3. Save the project password.
4. After creation, open **Project Settings → API** and copy:
   - `Project URL` → `VITE_SUPABASE_URL`
   - `anon public` key → `VITE_SUPABASE_ANON_KEY`
   - (never copy or use the `service_role` key anywhere in this app)

## 2. Create the database tables & security

Open **SQL Editor** in your Supabase dashboard and run these files **in order**:

1. `supabase/migrations/0001_init.sql` — creates `orders`, `order_files`, `admin_users`,
   `order_sequences` tables, indexes, the `updated_at` trigger, RLS policies and the
   `create_order` / `create_order_file` / `is_admin` functions.
2. `supabase/migrations/0002_storage.sql` — creates the private `orders` storage bucket
   and its access policies.

### How security works (important)

- **Customers are anonymous.** They can only call the `create_order` RPC (validates everything
  server-side, generates the `MS-2026-00001` order number atomically) and upload files into the
  private `orders` bucket. They **cannot** read, list or download other people's files or orders.
- **Admins are the only ones who can read orders and files.** Access is checked by the
  `is_admin()` function against the `admin_users` table.
- RLS is enabled on every table; the `service_role` key is never used in the frontend.

### Add your admin account (production)

1. In Supabase → **Authentication → Users → Add user** → create a user with your email + password.
2. Open the SQL editor and run (replace the values):

```sql
insert into public.admin_users (user_id, email)
values ('<the-user-uuid-from-step-1>', 'you@example.com');
```

The owner signs in at `/admin` with that email/password when Supabase is configured.

> Only users listed in `admin_users` can access `/admin`. Everyone else is blocked.

### Local development login (no Supabase)

When Supabase is not configured, the owner dashboard falls back to local credentials
from environment variables — useful for testing the admin UI locally:

```env
VITE_ADMIN_USERNAME=owner
VITE_ADMIN_PASSWORD=change-me
```

Open `http://localhost:5173/admin`, sign in with those credentials, and the
dashboard unlocks. These credentials are **never** shipped to production and
must never be committed — `.env` is git-ignored.

## 3. Configure environment variables

```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

Edit `.env`:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY
VITE_ADMIN_USERNAME=owner            # local dev only, optional
VITE_ADMIN_PASSWORD=change-me        # local dev only, optional
VITE_WHATSAPP_NUMBER=919876543210   # optional, full international format, no +
```

`VITE_WHATSAPP_NUMBER` powers every "Contact on WhatsApp" button (the `wa.me` link).
If you leave it empty, set `whatsappNumber` in `src/config.ts`.

## 4. Run locally

```bash
npm install
npm run dev
```

- Customer site: http://localhost:5173
- Owner login: http://localhost:5173/admin
- Owner dashboard: http://localhost:5173/admin/dashboard

## 5. Build for production

```bash
npm run build
npm run preview   # test the production build locally
```

## 6. Deploy to Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Vite** (detected automatically).
4. Add the same environment variables from `.env` under **Settings → Environment Variables**
   (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, optional `VITE_WHATSAPP_NUMBER`).
5. **Deploy.** That's it.

## 7. Storage upload limits

- Photos: up to 12 files, 8 MB each (JPG, PNG, WEBP, GIF)
- Videos: up to 3 files, 100 MB each (MP4, WEBM, MOV)
- Music: up to 3 files, 25 MB each (MP3, WAV, OGG, AAC)

Files are stored privately as `orders/<order-id>/photos|videos|music/<file>`.
Admins download them from the order detail page via signed URLs.

## 8. Customization

| What | Where |
|---|---|
| Brand name | `src/config.ts` → `SITE_NAME` |
| WhatsApp number | `.env` → `VITE_WHATSAPP_NUMBER` |
| Surprise types / packages / pricing | `src/data/catalog.ts` |
| Order ID prefix (e.g. `MS`) | `src/config.ts` → `ORDER_PREFIX` |
| SEO title / description / OG | `index.html` |
| Contact email / Instagram | `src/config.ts` → `BUSINESS` |

## Notes

- **Revenue on the dashboard** counts only orders with `payment_status = 'paid'`.
  Pending/failed payments are never counted.
- Order numbers like `MS-2026-00001` are generated atomically inside the database,
  so two customers can never get the same number.
- The `assets/hero.png` file left by the Vite template is unused; remove it if you like.