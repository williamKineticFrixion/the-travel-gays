from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field


# ----------------------------- Leads -----------------------------
class LeadCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    trip_type: str = Field(default="consulting", max_length=40)
    party_size: int | None = Field(default=None, ge=1, le=200)
    destinations: str | None = Field(default=None, max_length=255)
    travel_window: str | None = Field(default=None, max_length=120)
    budget: str | None = Field(default=None, max_length=80)
    message: str | None = Field(default=None, max_length=5000)
    source: str | None = Field(default=None, max_length=120)
    # Honeypot: real users never see or fill this. Bots do.
    website: str | None = Field(default="", max_length=255)


class LeadReceipt(BaseModel):
    id: int
    status: str
    message: str


class LeadOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: EmailStr
    trip_type: str
    party_size: int | None
    destinations: str | None
    travel_window: str | None
    budget: str | None
    message: str | None
    source: str | None
    status: str
    created_at: datetime


# -------------------------- Subscribers --------------------------
class SubscriberCreate(BaseModel):
    email: EmailStr
    source: str | None = Field(default=None, max_length=120)
    website: str | None = Field(default="", max_length=255)  # honeypot


class SubscriberOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: EmailStr
    created_at: datetime


# ----------------------------- Trips -----------------------------
class TripOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    slug: str
    title: str
    destination: str
    summary: str
    description: str
    start_date: date
    end_date: date
    price_from: int
    spots_total: int
    spots_left: int
    emoji: str
    highlights: list[str]
    status: str


class TripInterestCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str | None = Field(default=None, max_length=2000)
    website: str | None = Field(default="", max_length=255)  # honeypot


# ----------------------------- Posts -----------------------------
class PostSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    slug: str
    title: str
    excerpt: str
    category: str
    read_minutes: int
    emoji: str
    author: str
    featured: bool
    published_at: datetime


class PostDetail(PostSummary):
    content: str


class SimpleReceipt(BaseModel):
    status: str
    message: str
