from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    app_name: str = "The Travel Gays API"
    environment: str = "development"  # development | production

    # postgresql+psycopg://user:pass@host:5432/dbname
    database_url: str = (
        "postgresql+psycopg://travelgays:travelgays@localhost:5432/travelgays"
    )

    # Comma-separated list of allowed browser origins.
    cors_origins: str = "http://localhost:5173,http://localhost:8080"

    # Protects the admin-only endpoints (e.g. GET /api/leads).
    admin_api_key: str = "change-me-in-prod"

    # Outbound email (optional). If smtp_host is unset, notifications are logged.
    smtp_host: str | None = None
    smtp_port: int = 587
    smtp_user: str | None = None
    smtp_password: str | None = None
    from_email: str = "hello@thetravelgays.com"
    notify_email: str = "hello@thetravelgays.com"

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
