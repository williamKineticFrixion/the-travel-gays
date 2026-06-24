export interface Trip {
  slug: string;
  title: string;
  destination: string;
  summary: string;
  description: string;
  start_date: string;
  end_date: string;
  price_from: number;
  spots_total: number;
  spots_left: number;
  emoji: string;
  highlights: string[];
  status: "open" | "sold_out" | "upcoming" | string;
}

export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  read_minutes: number;
  emoji: string;
  author: string;
  featured: boolean;
  published_at: string;
}

export interface PostDetail extends PostSummary {
  content: string;
}

export interface LeadInput {
  name: string;
  email: string;
  trip_type: string;
  party_size?: number | null;
  destinations?: string;
  travel_window?: string;
  budget?: string;
  message?: string;
  source?: string;
  website?: string;
}

export interface InterestInput {
  name: string;
  email: string;
  message?: string;
  website?: string;
}
