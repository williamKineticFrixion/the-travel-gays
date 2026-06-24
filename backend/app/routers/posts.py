from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/api/posts", tags=["posts"])


@router.get("", response_model=list[schemas.PostSummary])
def list_posts(
    category: str | None = None,
    featured: bool | None = None,
    db: Session = Depends(get_db),
):
    query = select(models.Post).order_by(models.Post.published_at.desc())
    if category:
        query = query.where(models.Post.category == category)
    if featured is not None:
        query = query.where(models.Post.featured == featured)
    return db.scalars(query).all()


@router.get("/{slug}", response_model=schemas.PostDetail)
def get_post(slug: str, db: Session = Depends(get_db)):
    post = db.scalar(select(models.Post).where(models.Post.slug == slug))
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post
