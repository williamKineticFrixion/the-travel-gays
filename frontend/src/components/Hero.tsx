import { Link } from "react-router-dom";
import Roundel from "./Roundel";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow fu">✦ Now boarding</span>
          <h1 className="fu fu2">
            Plan it. Join it.
            <br />
            Or steal our <span className="pop">secrets.</span>
          </h1>
          <p className="lede fu fu3">
            Custom travel consulting, group adventures, and the hacks to actually
            get you there. Tell us how you want to see the world — we'll handle
            the rest.
          </p>
          <div className="hero-cta fu fu4">
            <Link className="btn btn-primary" to="/plan">
              Plan my trip <span className="btn-arrow">→</span>
            </Link>
            <Link className="btn btn-outline" to="/trips">
              Travel with us
            </Link>
          </div>
          <div className="trust fu fu4">
            <span>LGBTQ+ owned</span>
            <span className="dot" />
            <span>40+ countries</span>
            <span className="dot" />
            <span>Real humans, no bots</span>
          </div>
        </div>

        <div className="emblem-stage">
          <div className="sunburst" aria-hidden="true" />
          <svg className="flightpath" viewBox="0 0 200 200" aria-hidden="true">
            <path
              d="M18,150 C60,120 140,120 182,60"
              fill="none"
              stroke="#14323D"
              strokeWidth="1.4"
              strokeDasharray="2 7"
              strokeLinecap="round"
              opacity="0.4"
            />
            <circle cx="18" cy="150" r="3" fill="#CB5E37" />
          </svg>
          <Roundel size={300} id="hero" />
        </div>
      </div>
    </section>
  );
}
