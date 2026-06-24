import { useState } from "react";
import { api } from "../lib/api";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await api.subscribe(email, "homepage");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't subscribe — try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="news">
      <div className="wrap news-grid">
        <div>
          <h3>Get our Sunday flight hacks.</h3>
          <p>
            Mistake fares, group-trip drops, and the occasional packing rant —
            landing in your inbox once a week. No spam, ever.
          </p>
        </div>
        <div>
          {done ? (
            <div className="subscribed">You're on the list ✈ See you Sunday.</div>
          ) : (
            <>
              <div className="subscribe">
                <input
                  type="email"
                  inputMode="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submit()}
                  aria-label="Email address"
                />
                <button className="btn btn-primary" onClick={submit} disabled={loading}>
                  {loading ? "…" : "Subscribe"}
                </button>
              </div>
              {error ? (
                <div className="news-error">{error}</div>
              ) : (
                <div className="news-note">Join 2,000+ travelers getting the good stuff.</div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
