import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Compass, Globe, Stamp } from "./Icons";

type Accent = { ["--accent"]: string } & CSSProperties;

export default function Pillars() {
  return (
    <section className="pillars">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow eyebrow-teal">Choose your energy</span>
          <h2>Three ways to travel with us</h2>
          <p>
            Same crew, same taste, same standards — whether you want it all done
            for you or just the cheat codes.
          </p>
        </div>

        <div className="tags">
          <Link className="tag" to="/plan" style={{ "--accent": "var(--marigold)" } as Accent}>
            <div className="tag-icon"><Compass /></div>
            <h3>Bespoke travel consulting</h3>
            <p>
              Let us design your flawless itinerary, score you perks and upgrades,
              and take the stress out of every booking.
            </p>
            <span className="link">Plan my trip <span className="a">→</span></span>
          </Link>

          <Link className="tag" to="/trips" style={{ "--accent": "var(--orange)" } as Accent}>
            <div className="tag-icon"><Globe /></div>
            <h3>Join our next group trip</h3>
            <p>
              Stop waiting on friends to commit. Come explore the world with us
              and a community that actually gets it.
            </p>
            <span className="link">See upcoming trips <span className="a">→</span></span>
          </Link>

          <Link className="tag" to="/tips" style={{ "--accent": "var(--teal)" } as Accent}>
            <div className="tag-icon"><Stamp /></div>
            <h3>Guides, tips &amp; hacks</h3>
            <p>
              From mistake fares to packing secrets, real field notes from the
              road — written by people who've been there.
            </p>
            <span className="link">Start reading <span className="a">→</span></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
