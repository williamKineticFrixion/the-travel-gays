import logging
import smtplib
from email.message import EmailMessage

from .config import get_settings
from .models import Lead, Trip, TripInterest

logger = logging.getLogger("travelgays.email")


def _send(subject: str, body: str) -> None:
    s = get_settings()
    if not s.smtp_host:
        logger.info("[email disabled] %s\n%s", subject, body)
        return
    try:
        msg = EmailMessage()
        msg["Subject"] = subject
        msg["From"] = s.from_email
        msg["To"] = s.notify_email
        msg.set_content(body)
        with smtplib.SMTP(s.smtp_host, s.smtp_port, timeout=10) as smtp:
            smtp.starttls()
            if s.smtp_user:
                smtp.login(s.smtp_user, s.smtp_password or "")
            smtp.send_message(msg)
    except Exception as exc:  # never let email failures break the request
        logger.warning("Failed to send notification email: %s", exc)


def send_lead_notification(lead: Lead) -> None:
    body = (
        f"New trip inquiry\n\n"
        f"Name: {lead.name}\n"
        f"Email: {lead.email}\n"
        f"Type: {lead.trip_type}\n"
        f"Party size: {lead.party_size or '-'}\n"
        f"Destinations: {lead.destinations or '-'}\n"
        f"When: {lead.travel_window or '-'}\n"
        f"Budget: {lead.budget or '-'}\n"
        f"Source: {lead.source or '-'}\n\n"
        f"Message:\n{lead.message or '(none)'}\n"
    )
    _send(f"New trip inquiry from {lead.name}", body)


def send_interest_notification(trip: Trip, interest: TripInterest) -> None:
    body = (
        f"New interest in: {trip.title} ({trip.slug})\n\n"
        f"Name: {interest.name}\n"
        f"Email: {interest.email}\n\n"
        f"Message:\n{interest.message or '(none)'}\n"
    )
    _send(f"Trip interest: {trip.title}", body)
