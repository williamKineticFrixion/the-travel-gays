import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="about" id="story">
      <div className="wrap about-grid">
        <div className="polaroid">
          <span className="pin" />
          <span className="pic">
            {/* Illustrated stand-in — swap for a real candid photo of you two */}
            <svg viewBox="0 0 400 300" width="100%" role="img" aria-label="Sunset illustration placeholder">
              <rect width="400" height="300" fill="#F1E3C6" />
              <circle cx="200" cy="170" r="62" fill="#E9A427" />
              <rect y="150" width="400" height="14" fill="#CB5E37" />
              <rect y="168" width="400" height="14" fill="#A8412A" />
              <rect y="186" width="400" height="120" fill="#2E7F71" />
              <path d="M250,118 l70,-30 -18,28 z" fill="#14323D" />
              <path d="M30,196 l60,-26 80,18 70,-22 90,20 40,-12 v110 H30 z" fill="#1d4a3f" opacity="0.55" />
            </svg>
          </span>
          <span className="cap">us, somewhere good ✦</span>
        </div>

        <div className="about-copy">
          <span className="eyebrow">Our story</span>
          <h2>We bought a one-way ticket and never really stopped.</h2>
          <p>
            Hey — we're <strong>[Name] &amp; [Name]</strong>. What started as a
            shared obsession with squeezing magic out of every trip turned into a
            job we genuinely love: planning unforgettable travel for people we
            adore.
          </p>
          <p>
            Our actual superpower is reading the room. A high-touch luxury
            honeymoon and a scrappy backpacking run need completely different
            energy — so we match ours to yours, every time.
          </p>
          <Link className="btn btn-outline" to="/plan">
            Plan your trip <span className="btn-arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
