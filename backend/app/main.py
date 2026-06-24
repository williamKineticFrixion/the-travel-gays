import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import seed
from .config import get_settings
from .database import SessionLocal, init_db
from .routers import leads, posts, subscribers, trips

logging.basicConfig(level=logging.INFO)
settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    # Convenience for local dev: populate sample content on first run.
    if settings.environment == "development":
        with SessionLocal() as db:
            seed.seed_if_empty(db)
    yield


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.app_name,
        version="1.0.0",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    for router in (
        leads.router,
        subscribers.router,
        trips.router,
        posts.router,
    ):
        app.include_router(router)

    @app.get("/api/health", tags=["meta"])
    def health():
        return {"status": "ok", "environment": settings.environment}

    return app


app = create_app()
