"""Seed the database with sample trips and posts.

Run standalone:  python -m app.seed
Also called automatically on startup in development if the tables are empty.
"""

from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session

from .database import SessionLocal, init_db
from .models import Post, Trip

TRIPS = [
    dict(
        slug="lisbon-spring",
        title="Queer Lisbon: a spring long weekend",
        destination="Lisbon, Portugal",
        summary="Four days of tiled streets, rooftop dinners, and the friendliest "
        "nightlife in Europe. Small group, big energy.",
        description=(
            "Lisbon in spring is criminally underrated. We base ourselves in a "
            "boutique hotel in the heart of the city and spend four days eating our "
            "way through Bairro Alto and Alfama, taking a day trip out to Sintra's "
            "fairytale palaces, and ending each night somewhere warm and queer.\n\n"
            "This one is built for connection. You'll arrive not knowing the group "
            "and leave with a crew you'll be planning the next trip with."
        ),
        start_date=date(2026, 4, 16),
        end_date=date(2026, 4, 20),
        price_from=1450,
        spots_total=16,
        spots_left=6,
        emoji="\U0001f1f5\U0001f1f9",
        highlights=[
            "Rooftop welcome dinner in Bairro Alto",
            "Day trip to Sintra's palaces",
            "Pride-friendly nightlife crawl",
            "Small group, capped at 16",
        ],
        status="open",
    ),
    dict(
        slug="mexico-city-muertos",
        title="Mexico City: Día de Muertos",
        destination="Mexico City, Mexico",
        summary="Marigolds, mezcal, and the most beautiful celebration of life "
        "you'll ever witness. Five days in one of the world's great food cities.",
        description=(
            "We time this trip to land right in the heart of Día de Muertos. Expect "
            "ofrendas, the grand parade, late lunches that turn into dinners, and a "
            "private mezcal tasting with a host who actually knows their stuff.\n\n"
            "Roma and Condesa are our playground, with a couple of carefully chosen "
            "excursions to Teotihuacán and Coyoacán."
        ),
        start_date=date(2026, 10, 30),
        end_date=date(2026, 11, 3),
        price_from=1690,
        spots_total=20,
        spots_left=11,
        emoji="\U0001f1f2\U0001f1fd",
        highlights=[
            "Día de Muertos parade, the right way",
            "Private mezcal & taco tasting",
            "Sunrise at Teotihuacán's pyramids",
            "Roma Norte boutique stay",
        ],
        status="open",
    ),
    dict(
        slug="south-africa-safari",
        title="South Africa: safari & Cape Town",
        destination="Kruger & Cape Town, South Africa",
        summary="The bucket-list big one. Big-five game drives, then wine country "
        "and the gayest beach town in Africa.",
        description=(
            "Ten days, two completely different worlds. We open in a private game "
            "reserve bordering Kruger for dawn and dusk drives, then fly to Cape Town "
            "for Table Mountain, the Cape winelands, and the buzzing De Waterkant "
            "neighbourhood.\n\n"
            "This is our flagship trip and it sells out fast — join the waitlist and "
            "you'll be first to know when dates open."
        ),
        start_date=date(2026, 9, 5),
        end_date=date(2026, 9, 15),
        price_from=4200,
        spots_total=12,
        spots_left=0,
        emoji="\U0001f1ff\U0001f1e6",
        highlights=[
            "Big-five game drives at dawn",
            "Cape winelands long lunch",
            "Table Mountain at golden hour",
            "Capped at 12 — intimate by design",
        ],
        status="upcoming",
    ),
    dict(
        slug="thailand-islands",
        title="Thailand island hop",
        destination="Bangkok & the Andaman coast",
        summary="Twelve days from Bangkok's chaos to the quiet islands of the "
        "Andaman Sea. Long-tail boats, night markets, and zero stress.",
        description=(
            "We start loud in Bangkok and get steadily more horizontal as we move "
            "south through Krabi, Koh Lanta, and a couple of islands we keep off the "
            "itinerary until you book. Snorkelling, long-tail boats, sunset beach "
            "bars, and the best street food on earth.\n\n"
            "This departure is fully booked — add yourself to the waitlist for "
            "cancellations and the 2028 dates."
        ),
        start_date=date(2027, 1, 10),
        end_date=date(2027, 1, 22),
        price_from=2890,
        spots_total=14,
        spots_left=0,
        emoji="\U0001f1f9\U0001f1ed",
        highlights=[
            "Long-tail island hopping",
            "Bangkok night-market food tour",
            "Two secret islands",
            "Snorkelling in the Andaman Sea",
        ],
        status="sold_out",
    ),
]

POSTS = [
    dict(
        slug="mistake-fares-101",
        title="Mistake fares 101: how we flew to Tokyo for $480",
        excerpt="Airlines make pricing errors constantly. Here's how we catch them, "
        "and the rules for booking one without getting burned.",
        category="Flight hacks",
        read_minutes=6,
        emoji="\u2708\ufe0f",
        featured=True,
        content=(
            "Every so often an airline fat-fingers a fare and a business-class seat "
            "to the other side of the world shows up for the price of a nice dinner. "
            "These are 'mistake fares', and chasing them is one of our favourite "
            "sports.\n\n"
            "The first rule: speed beats perfection. When a real mistake fare drops, "
            "it's usually gone within hours. Book first, sort out hotels and time off "
            "later. A refundable fare gives you a 24-hour window in most markets to "
            "change your mind.\n\n"
            "The second rule: never book non-refundable hotels or connecting flights "
            "on a separate ticket until the airline has actually honoured the fare. "
            "Mistake fares get cancelled sometimes, and you don't want to be holding "
            "a non-refundable hotel when that happens.\n\n"
            "The third rule: pay with a card that protects you. If the airline voids "
            "the ticket, you want a clean refund and zero drama.\n\n"
            "That's the whole game. Watch the alerts, move fast, protect your "
            "downside. The Tokyo fare that started all this? Booked in nine minutes, "
            "flat."
        ),
    ),
    dict(
        slug="gay-friendly-honeymoon",
        title="How to plan a gay-friendly honeymoon that actually relaxes you",
        excerpt="The honeymoon should be the easy part. Here's how we think about "
        "safety, vibe, and the small details that make the difference.",
        category="Consulting",
        read_minutes=7,
        emoji="\U0001f48d",
        featured=True,
        content=(
            "Planning a honeymoon as a queer couple comes with an extra layer most "
            "guides skip: you want somewhere genuinely welcoming, not just legally "
            "tolerant. Those are very different things.\n\n"
            "We start with vibe, not destination. Do you want to be social or "
            "invisible? Buzzing or remote? Once we know the energy you're after, the "
            "map narrows fast.\n\n"
            "Then we layer in the practical stuff: which neighbourhoods actually feel "
            "good to hold hands in, which hotels we've seen treat same-sex couples "
            "well (a surprising number still get the bed wrong on purpose), and the "
            "local norms worth knowing before you land.\n\n"
            "Finally, the small luxuries that cost little and matter a lot: a "
            "handwritten note waiting in the room, a dinner reservation at the table "
            "with the view, a quiet word with the front desk so nobody has to come "
            "out at check-in.\n\n"
            "Done right, you should arrive and immediately stop thinking about logistics. "
            "That's the entire job."
        ),
    ),
    dict(
        slug="carry-on-only",
        title="The carry-on-only packing system we swear by",
        excerpt="Two weeks, one bag, no checked luggage. The exact method we use "
        "for every trip, including the group ones.",
        category="Packing",
        read_minutes=5,
        emoji="\U0001f392",
        content=(
            "We haven't checked a bag in years, and we're not about to start. Living "
            "out of a carry-on for two weeks sounds like deprivation; in practice it's "
            "freedom. No baggage carousel, no lost luggage, no waiting.\n\n"
            "The core idea is a tight colour palette. Pick two neutrals and one accent, "
            "and make sure everything goes with everything. Suddenly five tops and "
            "three bottoms become fifteen outfits.\n\n"
            "Roll, don't fold, and use packing cubes as a system rather than a "
            "suggestion: one cube for tops, one for bottoms, one for the miscellaneous "
            "chaos. The cubes are what turn a stuffed bag into a tidy one.\n\n"
            "Wear your bulkiest layer and heaviest shoes on the plane. Do laundry once, "
            "halfway through. That's it. That's the system."
        ),
    ),
    dict(
        slug="points-for-beginners",
        title="Points & miles for absolute beginners",
        excerpt="No jargon, no spreadsheets. A simple on-ramp to free flights that "
        "doesn't require rearranging your whole financial life.",
        category="Flight hacks",
        read_minutes=8,
        emoji="\U0001f4b3",
        content=(
            "Points and miles can save you thousands, but the online community has a "
            "way of making it feel like a second job. It doesn't have to be. Here's "
            "the beginner version.\n\n"
            "Start with one flexible currency rather than airline-specific miles. "
            "Flexible points transfer to lots of partners, so you're never locked in "
            "to one airline's availability.\n\n"
            "Earn the bulk of your points from a welcome bonus on a single card, hit "
            "through spending you were going to do anyway. One good bonus is often "
            "worth a long-haul flight on its own.\n\n"
            "Then sit on them until you have a specific trip in mind. Points are most "
            "valuable on expensive routes and premium cabins, so save them for the "
            "flights that would actually hurt to pay cash for.\n\n"
            "Ignore everything else until this feels comfortable. You can go deep "
            "later — or just let us do it for you."
        ),
    ),
]


def seed_if_empty(db: Session) -> None:
    if db.scalar(select(Trip.id).limit(1)) is None:
        db.add_all([Trip(**t) for t in TRIPS])
    if db.scalar(select(Post.id).limit(1)) is None:
        db.add_all([Post(**p) for p in POSTS])
    db.commit()


def main() -> None:
    init_db()
    with SessionLocal() as db:
        seed_if_empty(db)
    print(f"Seeded {len(TRIPS)} trips and {len(POSTS)} posts.")


if __name__ == "__main__":
    main()
