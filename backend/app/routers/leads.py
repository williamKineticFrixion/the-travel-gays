from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db
from ..email import send_lead_notification
from ..security import RateLimiter, require_admin

router = APIRouter(prefix="/api/leads", tags=["leads"])


@router.post("", response_model=schemas.LeadReceipt, status_code=201)
def create_lead(
    payload: schemas.LeadCreate,
    db: Session = Depends(get_db),
    _: bool = Depends(RateLimiter(times=5, seconds=3600)),
):
    # Honeypot tripped -> silently accept and discard (don't tip off bots).
    if payload.website:
        return schemas.LeadReceipt(
            id=0, status="received", message="Thanks! We'll be in touch."
        )

    lead = models.Lead(**payload.model_dump(exclude={"website"}))
    db.add(lead)
    db.commit()
    db.refresh(lead)
    send_lead_notification(lead)
    return schemas.LeadReceipt(
        id=lead.id,
        status=lead.status,
        message="Thanks! We'll get back to you within 48 hours.",
    )


@router.get(
    "",
    response_model=list[schemas.LeadOut],
    dependencies=[Depends(require_admin)],
)
def list_leads(db: Session = Depends(get_db)):
    return db.scalars(
        select(models.Lead).order_by(models.Lead.created_at.desc())
    ).all()
