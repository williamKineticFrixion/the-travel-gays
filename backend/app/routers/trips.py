from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db
from ..email import send_interest_notification
from ..security import RateLimiter

router = APIRouter(prefix="/api/trips", tags=["trips"])


@router.get("", response_model=list[schemas.TripOut])
def list_trips(status: str | None = None, db: Session = Depends(get_db)):
    query = select(models.Trip).order_by(models.Trip.start_date)
    if status:
        query = query.where(models.Trip.status == status)
    return db.scalars(query).all()


@router.get("/{slug}", response_model=schemas.TripOut)
def get_trip(slug: str, db: Session = Depends(get_db)):
    trip = db.scalar(select(models.Trip).where(models.Trip.slug == slug))
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return trip


@router.post("/{slug}/interest", response_model=schemas.SimpleReceipt, status_code=201)
def register_interest(
    slug: str,
    payload: schemas.TripInterestCreate,
    db: Session = Depends(get_db),
    _: bool = Depends(RateLimiter(times=8, seconds=3600)),
):
    trip = db.scalar(select(models.Trip).where(models.Trip.slug == slug))
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")

    if payload.website:  # honeypot
        return schemas.SimpleReceipt(
            status="received", message="You're on the list — we'll email you soon."
        )

    interest = models.TripInterest(
        trip_id=trip.id,
        name=payload.name,
        email=payload.email,
        message=payload.message,
    )
    db.add(interest)
    db.commit()
    db.refresh(interest)
    send_interest_notification(trip, interest)

    waitlist = trip.status != "open" or trip.spots_left <= 0
    msg = (
        "You're on the waitlist — we'll reach out the moment a spot frees up."
        if waitlist
        else "Spot saved! We'll email you the booking details within 48 hours."
    )
    return schemas.SimpleReceipt(status="received", message=msg)
