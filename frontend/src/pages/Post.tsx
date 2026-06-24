import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../lib/api";
import type { PostDetail } from "../lib/types";

export default function Post() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<PostDetail | null>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "notfound" | "error">("loading");

  useEffect(() => {
    if (!slug) return;
    setStatus("loading");
    api
      .getPost(slug)
      .then((p) => {
        setPost(p);
        setStatus("ok");
      })
      .catch((err) => {
        setStatus(err instanceof Error && err.message.includes("not found") ? "notfound" : "error");
      });
  }, [slug]);

  if (status === "loading") {
    return <main className="pg-section"><div className="state">Loading…</div></main>;
  }

  if (status !== "ok" || !post) {
    return (
      <main className="pg-hero" style={{ minHeight: "50vh" }}>
        <div className="wrap">
          <Link className="back-link" to="/tips">← All posts</Link>
          <h1>{status === "notfound" ? "We couldn't find that post." : "Something went wrong."}</h1>
          <p>It may have moved. Head back to the blog and pick another.</p>
        </div>
      </main>
    );
  }

  const date = new Date(post.published_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="pg-section">
      <article className="wrap article">
        <Link className="back-link" to="/tips">← All posts</Link>
        <div className="article-emoji">{post.emoji}</div>
        <h1>{post.title}</h1>
        <div className="article-meta">
          <span>{post.category}</span>
          <span>·</span>
          <span>{post.read_minutes} min read</span>
          <span>·</span>
          <span>{post.author}</span>
          <span>·</span>
          <span>{date}</span>
        </div>
        {post.content.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </article>
    </main>
  );
}
