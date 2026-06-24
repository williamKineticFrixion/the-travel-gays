import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../lib/api";
import type { LeadInput } from "../lib/types";

const TRIP_TYPES = [
  { value: "consulting", label: "Custom trip planning" },
  { value: "group", label: "A group trip you're hosting" },
  { value: "honeymoon", label: "Honeymoon / special occasion" },
  { value: "exploring", label: "Just exploring options" },
];

const BUDGETS = [
  "Under $2k per person",
  "$2k–5k per person",
  "$5k–10k per person",
  "$10k+ per person",
  "Not sure yet",
];

export default function PlanTrip() {
  const [params] = useSearchParams();
  const presetType = params.get("type") || "consulting";
  const presetTrip = params.get("trip") || "";

  const [form, setForm] = useState<LeadInput>({
    name: "",
    email: "",
    trip_type: TRIP_TYPES.some((t) => t.value === presetType) ? presetType : "consulting",
    party_size: undefined,
    destinations: presetTrip ? `Interested in the ${presetTrip} trip` : "",
    travel_window: "",
    budget: "",
    message: "",
    source: presetTrip ? `trip:${presetTrip}` : "plan-page",
    website: "",
  });
  const [done, setDone] = useState<{ message: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (key: keyof LeadInput, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async () => {
    if (!form.name.trim() || !form.email.includes("@")) {
      setError("We just need your name and a valid email to get started.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await api.createLead({
        ...form,
        party_size: form.party_size ? Number(form.party_size) : undefined,
      });
      setDone({ message: res.message });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send — please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="pg-hero">
        <div className="wrap">
          <span className="eyebrow">Plan a trip</span>
          <h1>Let's build something unforgettable.</h1>
          <p>
            Tell us a little about the trip you're dreaming up. We read every
            message ourselves and get back to you within 48 hours — no bots, no
            call-centre.
          </p>
        </div>
      </div>

      <section className="pg-section">
        <div className="wrap">
          {done ? (
            <div className="success-card">
              <div className="se">🌅</div>
              <div className="big">Message received!</div>
              <p>{done.message}</p>
            </div>
          ) : (
            <div className="form">
              <div className="form-row">
                <div className="field">
                  <label className="label" htmlFor="name">Your name</label>
                  <input id="name" className="input" value={form.name}
                    onChange={(e) => set("name", e.target.value)} placeholder="Alex Rivera" />
                </div>
                <div className="field">
                  <label className="label" htmlFor="email">Email</label>
                  <input id="email" className="input" type="email" value={form.email}
                    onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="label" htmlFor="type">What kind of trip?</label>
                  <select id="type" className="select" value={form.trip_type}
                    onChange={(e) => set("trip_type", e.target.value)}>
                    {TRIP_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label className="label" htmlFor="party">How many travelers?</label>
                  <input id="party" className="input" type="number" min={1}
                    value={form.party_size ?? ""} onChange={(e) => set("party_size", e.target.value)}
                    placeholder="2" />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="label" htmlFor="dest">Where are you thinking?</label>
                  <input id="dest" className="input" value={form.destinations}
                    onChange={(e) => set("destinations", e.target.value)}
                    placeholder="Portugal, Japan, somewhere warm…" />
                </div>
                <div className="field">
                  <label className="label" htmlFor="when">Rough dates</label>
                  <input id="when" className="input" value={form.travel_window}
                    onChange={(e) => set("travel_window", e.target.value)}
                    placeholder="Spring 2027, flexible" />
                </div>
              </div>

              <div className="field">
                <label className="label" htmlFor="budget">Ballpark budget</label>
                <select id="budget" className="select" value={form.budget}
                  onChange={(e) => set("budget", e.target.value)}>
                  <option value="">Prefer not to say</option>
                  {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              <div className="field">
                <label className="label" htmlFor="msg">Tell us more</label>
                <textarea id="msg" className="textarea" value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  placeholder="The vibe you're after, who you're traveling with, anything on the wishlist…" />
              </div>

              {/* honeypot */}
              <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
                value={form.website} onChange={(e) => set("website", e.target.value)} />

              <button className="btn btn-primary" onClick={submit} disabled={loading}>
                {loading ? "Sending…" : "Send it our way →"}
              </button>
              {error && <div className="error-text">{error}</div>}
              <div className="form-note">We'll never share your details. Unsubscribe anytime.</div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
