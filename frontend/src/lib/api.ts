import type {
  Trip,
  PostSummary,
  PostDetail,
  LeadInput,
  InterestInput,
} from "./types";

// Empty by default: uses the dev proxy (vite) or same-origin nginx in prod.
// Set VITE_API_URL to a full origin to call a remote API host.
const BASE = import.meta.env.VITE_API_URL ?? "";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    let detail = `Something went wrong (${res.status}). Please try again.`;
    try {
      const body = await res.json();
      if (body && typeof body.detail === "string") detail = body.detail;
    } catch {
      /* response had no JSON body */
    }
    throw new Error(detail);
  }
  return (await res.json()) as T;
}

export const api = {
  health: () => request<{ status: string }>("/api/health"),

  listTrips: () => request<Trip[]>("/api/trips"),
  getTrip: (slug: string) => request<Trip>(`/api/trips/${slug}`),
  registerInterest: (slug: string, data: InterestInput) =>
    request<{ status: string; message: string }>(
      `/api/trips/${slug}/interest`,
      { method: "POST", body: JSON.stringify({ website: "", ...data }) }
    ),

  listPosts: () => request<PostSummary[]>("/api/posts"),
  getPost: (slug: string) => request<PostDetail>(`/api/posts/${slug}`),

  subscribe: (email: string, source?: string) =>
    request<{ id: number; email: string }>("/api/subscribers", {
      method: "POST",
      body: JSON.stringify({ email, source, website: "" }),
    }),

  createLead: (data: LeadInput) =>
    request<{ id: number; status: string; message: string }>("/api/leads", {
      method: "POST",
      body: JSON.stringify({ website: "", ...data }),
    }),
};
