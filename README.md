# The Travel Gays

Full-stack starter for **thetravelgays.com** — custom travel consulting, group
trips, a newsletter, and a blog. Single brand, single color system ("Jetset
Retro").

- **Backend:** FastAPI + SQLAlchemy 2.0 + PostgreSQL
- **Frontend:** React + TypeScript + Vite
- **Run it:** Docker Compose (one command)

---

## Quick start (Docker)

```bash
docker compose up --build
```

Then open:

- **Site:** http://localhost:8080
- **API:** http://localhost:8000/api/health
- **API docs (Swagger):** http://localhost:8000/docs

On first boot the backend creates the tables and seeds sample trips + blog posts
(only in `ENVIRONMENT=development`).

---

## Run locally without Docker

**Backend**

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

# point at your Postgres (or use sqlite for a quick spin):
export DATABASE_URL="sqlite:///./dev.db"
export ENVIRONMENT=development

python -m app.seed          # optional: seed sample data
uvicorn app.main:app --reload --port 8000
```

**Frontend**

```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:8000`, so no CORS setup
is needed in development.

---

## Project structure

```
travelgays/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py          # app factory, CORS, startup seed
│       ├── config.py        # settings (env-driven)
│       ├── database.py      # engine, session, Base
│       ├── models.py        # Lead, Subscriber, Trip, TripInterest, Post
│       ├── schemas.py       # Pydantic request/response models
│       ├── security.py      # rate limiter + admin-key dependency
│       ├── email.py         # notification helper (logs if SMTP unset)
│       ├── seed.py          # sample trips + posts
│       └── routers/         # leads, subscribers, trips, posts
└── frontend/
    ├── Dockerfile + nginx.conf
    └── src/
        ├── lib/             # api client + types
        ├── components/      # Roundel, Header, Footer, Hero, Pillars, …
        └── pages/           # Home, PlanTrip, Trips, Blog, Post
```

---

## API

| Method | Path                          | Purpose                                  |
|--------|-------------------------------|------------------------------------------|
| GET    | `/api/health`                 | Health check                             |
| POST   | `/api/leads`                  | Submit a consultation inquiry            |
| GET    | `/api/leads`                  | List inquiries *(admin key required)*    |
| POST   | `/api/subscribers`            | Newsletter signup (idempotent by email)  |
| GET    | `/api/trips`                  | List trips (`?status=open`)              |
| GET    | `/api/trips/{slug}`           | Trip detail                              |
| POST   | `/api/trips/{slug}/interest`  | Save-my-spot / waitlist signup           |
| GET    | `/api/posts`                  | List posts (`?category=`, `?featured=`)  |
| GET    | `/api/posts/{slug}`           | Post detail                              |

Admin endpoints expect an `X-Admin-Key` header matching `ADMIN_API_KEY`.

---

## Security notes

- **CORS** is restricted to the origins in `CORS_ORIGINS` (not `*`).
- **Honeypot** field on every public form silently drops bot submissions.
- **Rate limiting** (in-memory, per-IP) on all public POST endpoints.
- **Admin key** gates the lead list.
- Secrets come from env vars; `.env` is git-ignored, `.env.example` is provided.

The rate limiter is in-process — fine for a single instance. For multiple
instances, move it behind Redis (slowapi) or your API gateway.

---

## Notes before production

- **Migrations.** Tables are created with `create_all` for zero-setup dev. For
  production, add Alembic and manage schema changes with versioned migrations.
- **SEO.** The frontend is a client-rendered SPA, which is weak for SEO on the
  marketing and blog pages. If organic search matters (it does for a travel
  blog), render those routes server-side — **Next.js** or **Astro** in front of
  this same FastAPI API is the natural next step. The API doesn't change.
- **Email.** Set the `SMTP_*` vars to actually send inquiry notifications;
  otherwise they're logged.
- Change `ADMIN_API_KEY` and the Postgres credentials.

---

## Things to customize

- `[Name] & [Name]` in the About section (`frontend/src/components/About.tsx`)
- Social links in the footer (`frontend/src/components/Footer.tsx`)
- Sample trips and posts (`backend/app/seed.py`)
- The polaroid placeholder — drop in a real photo
- Fonts: Fraunces stands in for Recoleta/Cooper Black; swap in `index.css` if licensed
```
