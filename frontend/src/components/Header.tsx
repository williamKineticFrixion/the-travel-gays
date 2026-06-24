import { useState } from "react";
import { Link } from "react-router-dom";
import Roundel from "./Roundel";

const NAV: [string, string][] = [
  ["Plan a Trip", "/plan"],
  ["Group Trips", "/trips"],
  ["Tips & Tricks", "/tips"],
  ["Our Story", "/#story"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link className="brand" to="/" aria-label="The Travel Gays home">
          <Roundel size={46} id="hdr" />
          <span className="wm">
            The Travel Gays
            <small>Tips · Trips · Community</small>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <div className="nav-links">
            {NAV.map(([label, href]) => (
              <Link key={href} to={href}>
                {label}
              </Link>
            ))}
          </div>
          <Link className="btn btn-amber desk-cta" to="/plan">
            Work with us
          </Link>
          <button
            className="menu-btn"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </nav>
      </div>

      <div className={`mobile-panel${open ? " open" : ""}`}>
        <div className="wrap">
          {NAV.map(([label, href]) => (
            <Link key={href} to={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link className="btn btn-amber" to="/plan" onClick={() => setOpen(false)}>
            Work with us
          </Link>
        </div>
      </div>
    </header>
  );
}
