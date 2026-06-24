import { Link } from "react-router-dom";
import Roundel from "./Roundel";
import { IG, TT, Mail } from "./Icons";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="brand" style={{ marginBottom: 4 }}>
              <Roundel size={48} id="foot" />
              <span className="wm">The Travel Gays</span>
            </div>
            <p>
              Custom consulting, group adventures, and the secrets to getting
              there — for everyone who wants to see the world their way.
            </p>
            <div className="socials">
              {/* TODO: replace # with your real profile URLs */}
              <a href="#" aria-label="Instagram"><IG /></a>
              <a href="#" aria-label="TikTok"><TT /></a>
              <a href="#" aria-label="Email"><Mail /></a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/plan">Plan a trip</Link></li>
              <li><Link to="/trips">Group trips</Link></li>
              <li><Link to="/tips">Tips &amp; tricks</Link></li>
              <li><Link to="/#story">Our story</Link></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/#story">About us</Link></li>
              <li><Link to="/plan">Work with us</Link></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} The Travel Gays. All rights reserved.</span>
          <span>Made with sunshine ☀ and too many layovers.</span>
        </div>
      </div>
      <div className="ribbon" />
    </footer>
  );
}
