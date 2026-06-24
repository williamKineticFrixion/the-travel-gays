from datetime import datetime

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db
from ..security import RateLimiter

router = APIRouter(prefix="/api/subscribers", tags=["subscribers"])


@router.post("", response_model=schemas.SubscriberOut, status_code=201)
def subscribe(
    payload: schemas.SubscriberCreate,
    db: Session = Depends(get_db),
    _: bool = Depends(RateLimiter(times=10, seconds=3600)),
):
    if payload.website:  # honeypot
        # Return a plausible-looking record without writing anything.
        return schemas.SubscriberOut(
            id=0, email=payload.email, created_at=datetime.now()
        )

    existing = db.scalar(
        select(models.Subscriber).where(models.Subscriber.email == payload.email)
    )
    if existing:
        return existing  # already subscribed — idempotent

    sub = models.Subscriber(email=payload.email, source=payload.source)
    db.add(sub)
    db.commit()
    db.refresh(sub)
    return sub
