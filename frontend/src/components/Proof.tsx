import { useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  {
    q: "They planned a three-country honeymoon down to the dinner reservations. We just showed up, and every single day was perfect.",
    by: "Marcus & Dev",
    ctx: "Honeymoon · Italy, Greece & Türkiye",
  },
  {
    q: "I joined a group trip not knowing a single soul and came home with a whole crew. Easily the best decision I made all year.",
    by: "Priya",
    ctx: "Group trip · Lisbon",
  },
  {
    q: "Their mistake-fare alert got us to Tokyo for $480 round trip. I tell everyone. I am, officially, a convert.",
    by: "Jordan",
    ctx: "Newsletter reader",
  },
];

export default function Proof() {
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => {
      if (!paused.current) setActive((i) => (i + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  const item = TESTIMONIALS[active];

  return (
    <section className="proof">
      <div className="wrap">
        <div className="head" style={{ marginBottom: 44 }}>
          <span className="eyebrow">Field-tested</span>
          <h2 style={{ color: "var(--paper)" }}>Receipts, not just vibes</h2>
        </div>

        <div className="stats">
          <div className="stat"><div className="n">40+</div><div className="l">countries explored</div></div>
          <div className="stat"><div className="n">300+</div><div className="l">itineraries planned</div></div>
          <div className="stat"><div className="n">1</div><div className="l">very gay community</div></div>
        </div>

        <div
          className="quote-wrap"
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
        >
          <p className="quote" key={active}>
            <span className="mark">“</span>
            {item.q}
            <span className="mark">”</span>
          </p>
          <div className="quote-by">
            {item.by}
            <span>{item.ctx}</span>
          </div>
          <div className="dots" role="tablist" aria-label="Testimonials">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-current={i === active}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
