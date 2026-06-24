import { useEffect, useState } from "react";
import { api } from "../lib/api";
import type { Trip, InterestInput } from "../lib/types";

function formatRange(start: string, end: string): string {
  const s = new Date(start + "T00:00:00");
  const e = new Date(end + "T00:00:00");
  const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear();
  const month = (d: Date) => d.toLocaleDateString("en-US", { month: "short" });
  if (sameMonth) {
    return `${month(s)} ${s.getDate()}–${e.getDate()}, ${e.getFullYear()}`;
  }
  return `${month(s)} ${s.getDate()} – ${month(e)} ${e.getDate()}, ${e.getFullYear()}`;
}

function StatusBadge({ status }: { status: string }) {
  if (status === "sold_out") return <span className="badge badge-soldout">Sold out</span>;
  if (status === "upcoming") return <span className="badge badge-upcoming">Waitlist open</span>;
  return <span className="badge badge-open">Spots open</span>;
}

function InterestForm({ trip }: { trip: Trip }) {
  const waitlist = trip.status !== "open" || trip.spots_left <= 0;
  const [data, setData] = useState<InterestInput>({ name: "", email: "", message: "", website: "" });
  const [done, setDone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!data.name.trim() || !data.email.includes("@")) {
      setError("Name and a valid email, please.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await api.registerInterest(trip.slug, data);
      setDone(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't submit — try again.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return <div className="interest-form"><div className="success-card" style={{ boxShadow: "none", padding: 22 }}><p style={{ margin: 0 }}>✅ {done}</p></div></div>;
  }

  return (
    <div className="interest-form">
      <div className="interest-row">
        <div className="field" style={{ margin: 0 }}>
          <label className="label">Name</label>
          <input className="input" value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })} placeholder="Your name" />
        </div>
        <div className="field" style={{ margin: 0 }}>
          <label className="label">Email</label>
          <input className="input" type="email" value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="you@email.com" />
        </div>
        <button className="btn btn-primary" onClick={submit} disabled={loading}>
          {loading ? "…" : waitlist ? "Join waitlist" : "Save my spot"}
        </button>
      </div>
      {/* honeypot */}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
        value={data.website} onChange={(e) => setData({ ...data, website: e.target.value })} />
      {error && <div className="error-text">{error}</div>}
    </div>
  );
}

function TripCard({ trip }: { trip: Trip }) {
  const [open, setOpen] = useState(false);
  const waitlist = trip.status !== "open" || trip.spots_left <= 0;
  const pct = trip.spots_total > 0 ? Math.round((trip.spots_left / trip.spots_total) * 100) : 0;

  return (
    <article className="trip-card">
      <div className="trip-top">
        <div className="trip-emoji">{trip.emoji}</div>
        <div className="trip-main">
          <StatusBadge status={trip.status} />
          <h3>{trip.title}</h3>
          <div className="trip-dest">{trip.destination} · {formatRange(trip.start_date, trip.end_date)}</div>
          <p className="trip-summary">{trip.summary}</p>
          <div className="chips">
            {trip.highlights.map((h) => <span className="chip" key={h}>{h}</span>)}
          </div>
        </div>
        <div className="trip-side">
          <div className="price">${trip.price_from.toLocaleString()}<small>per person, from</small></div>
          <div className="avail">
            <div className="avail-bar"><i style={{ width: `${Math.max(pct, 4)}%` }} /></div>
            <div className="avail-label">
              {waitlist ? "Currently full" : `${trip.spots_left} of ${trip.spots_total} spots left`}
            </div>
          </div>
          <button className="btn btn-amber" onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : waitlist ? "Join waitlist" : "Save my spot"}
          </button>
        </div>
      </div>
      {open && <InterestForm trip={trip} />}
    </article>
  );
}

export default function Trips() {
  const [trips, setTrips] = useState<Trip[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.listTrips().then(setTrips).catch((err) =>
      setError(err instanceof Error ? err.message : "Couldn't load trips.")
    );
  }, []);

  return (
    <main>
      <div className="pg-hero">
        <div className="wrap">
          <span className="eyebrow">Group trips</span>
          <h1>Come with us.</h1>
          <p>
            Small groups, big itineraries, and a community that gets it. Save your
            spot, or hop on the waitlist for the ones that have already filled up.
          </p>
        </div>
      </div>

      <section className="pg-section">
        <div className="wrap">
          {error && <div className="state">{error}</div>}
          {!trips && !error && <div className="state">Loading trips…</div>}
          {trips && trips.length === 0 && (
            <div className="state">No trips on the calendar right now — check back soon, or get on the newsletter.</div>
          )}
          {trips && trips.length > 0 && (
            <div className="trip-list">
              {trips.map((t) => <TripCard key={t.slug} trip={t} />)}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
