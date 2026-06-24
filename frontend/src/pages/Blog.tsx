import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import type { PostSummary } from "../lib/types";

export default function Blog() {
  const [posts, setPosts] = useState<PostSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.listPosts().then(setPosts).catch((err) =>
      setError(err instanceof Error ? err.message : "Couldn't load posts.")
    );
  }, []);

  const featured = posts?.filter((p) => p.featured) ?? [];
  const rest = posts?.filter((p) => !p.featured) ?? [];

  return (
    <main>
      <div className="pg-hero">
        <div className="wrap">
          <span className="eyebrow">Tips &amp; tricks</span>
          <h1>Field notes from the road.</h1>
          <p>
            Mistake fares, packing systems, honeymoon planning, and the points
            tricks we actually use. No fluff, no affiliate spam.
          </p>
        </div>
      </div>

      <section className="pg-section">
        <div className="wrap">
          {error && <div className="state">{error}</div>}
          {!posts && !error && <div className="state">Loading posts…</div>}

          {featured.length > 0 && (
            <div className="featured-row">
              {featured.map((p) => (
                <Link key={p.slug} className="feat-card" to={`/tips/${p.slug}`}>
                  <div className="post-emoji">{p.emoji}</div>
                  <div className="feat-tag">{p.category} · {p.read_minutes} min read</div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                </Link>
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <div className="post-grid">
              {rest.map((p) => (
                <Link key={p.slug} className="post-card" to={`/tips/${p.slug}`}>
                  <div className="post-emoji">{p.emoji}</div>
                  <div className="post-cat">{p.category}</div>
                  <h3>{p.title}</h3>
                  <p className="ex">{p.excerpt}</p>
                  <div className="post-meta">
                    <span>{p.read_minutes} min read</span>
                    <span>·</span>
                    <span>{p.author}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
