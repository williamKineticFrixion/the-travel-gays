# Deploying The Travel Gays

Target stack:

- **Neon** — Postgres
- **Render** — FastAPI backend
- **Cloudflare Pages** — React/Vite frontend + DNS/CDN

Do it in this order: **Neon → Render → Cloudflare → wire CORS → custom domains.**
Each step needs a value from the one before it.

---

## 1. Neon (database)

1. Create a Neon project. Note its **region** — you'll match Render to it.
2. In the project, copy the **Pooled connection** string (the host contains
   `-pooler`). It looks like:
   ```
   postgresql://neondb_owner:npg_mYLK3ZXwMg0U@ep-hidden-rain-at29ej0b-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
   ```
3. **Change the scheme** from `postgresql://` to `postgresql+psycopg://` so
   SQLAlchemy uses the psycopg3 driver this app ships with:
   ```
   postgresql+psycopg://neondb_owner:npg_mYLK3ZXwMg0U@ep-hidden-rain-at29ej0b-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
   ```
   Keep this as your `DATABASE_URL`.
4. **Create the tables and seed sample data once**, from your machine:
   ```bash
   cd backend
   python -m venv .venv && source .venv/bin/activate
   pip install -r requirements.txt
   export DATABASE_URL="postgresql+psycopg://neondb_owner:npg_mYLK3ZXwMg0U@ep-hidden-rain-at29ej0b-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
   python -m app.seed
   ```
   This creates all tables on Neon and inserts the sample trips + posts.
   (In production the app creates tables on boot but does **not** auto-seed.)

> Optional: leave Neon's scale-to-zero on (cheap), or set a minimum compute / a
> longer idle timeout if you want to kill the ~300–500 ms first-query cold start.

---

## 2. Render (backend)

**Option A — Blueprint (recommended).** This repo includes `render.yaml`.
In Render: **New → Blueprint → connect the repo.** Then set the two secret env
vars when prompted:

- `DATABASE_URL` → your Neon pooled string from step 1
- `CORS_ORIGINS` → leave as a placeholder for now (e.g. `http://localhost:5173`);
  you'll set the real value in step 4

**Option B — manual web service.** New → Web Service → connect repo, then:

| Setting | Value |
|---|---|
| Root directory | `backend` |
| Runtime | Python |
| Build command | `pip install -r requirements.txt` |
| Start command | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Health check path | `/api/health` |
| Region | **same as your Neon project** |
| Instance type | **Starter ($7/mo)** for always-on |

Env vars: `ENVIRONMENT=production`, `DATABASE_URL=<neon pooled url>`,
`ADMIN_API_KEY=<a long random string>`, `CORS_ORIGINS=<set in step 4>`.

When it's live, note the URL: `https://travelgays-api.onrender.com`. Check
`https://travelgays-api.onrender.com/api/health` returns `{"status":"ok"}` and
`/api/trips` returns your seeded data.

> Use **Starter**, not Free — free services sleep after 15 min and cold-start
> for 30–60 s, which on a lead-capture site means a blank screen for the visitor.

---

## 3. Cloudflare Pages (frontend)

1. **Workers & Pages → Create → Pages → connect the repo.**
2. Build settings:

   | Setting | Value |
   |---|---|
   | Framework preset | Vite |
   | Root directory | `frontend` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

3. Add an **environment variable** (Production):
   - `VITE_API_URL` = `https://travelgays-api.onrender.com`  ← your Render URL

   **This is baked in at build time**, not read at runtime. If you change the
   backend URL later, you must trigger a rebuild.
4. Deploy. The included `public/_redirects` file makes deep links
   (`/trips`, `/tips/:slug`) work on refresh — don't remove it.

You'll get a `https://your-project.pages.dev` URL.

---

## 4. Wire CORS (the step everyone forgets)

Frontend and backend are now on different origins, so the browser enforces CORS.
In Render, set the backend's `CORS_ORIGINS` to your frontend origin(s),
comma-separated, and let it redeploy:

```
CORS_ORIGINS=https://your-project.pages.dev
```

Reload the site — the trips list, blog, forms, and newsletter should all work.
If you want PR preview deployments to work too, add the preview pattern Cloudflare
gives you as well.

---

## 5. Custom domains

**Frontend** — in Cloudflare Pages → Custom domains, add `thetravelgays.com`
(and `www`). Since DNS is already at Cloudflare, it wires up automatically.

**Backend** — in Render → Settings → Custom Domains, add
`api.thetravelgays.com`. Render gives you a CNAME target; add that record in
Cloudflare DNS (set it to **DNS only / grey cloud** unless you've confirmed
proxied mode works with Render).

Then update two values and redeploy each side:

- Cloudflare Pages env: `VITE_API_URL=https://api.thetravelgays.com` → rebuild
- Render env: `CORS_ORIGINS=https://thetravelgays.com,https://www.thetravelgays.com`

---

## Verify checklist

- [ ] `https://api.thetravelgays.com/api/health` → `{"status":"ok"}`
- [ ] `/api/trips` returns the seeded trips
- [ ] Site loads at your domain; refreshing `/trips` doesn't 404
- [ ] Newsletter signup, the Plan form, and "Save my spot" all succeed
- [ ] `GET /api/leads` with header `X-Admin-Key: <your key>` returns submissions

---

## Before you call it production

- **Migrations.** The app uses `create_all` to bootstrap tables. Add **Alembic**
  before you start changing the schema in production.
- **Secrets.** Rotate `ADMIN_API_KEY`; never commit `.env`.
- **Email.** Set the `SMTP_*` env vars on Render to actually send inquiry
  notifications (otherwise they're just logged).
- **SEO.** This frontend is a client-rendered SPA. When organic search starts to
  matter for the blog, port the public pages to Astro (still on Cloudflare,
  same FastAPI API) for server rendering.
