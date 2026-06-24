"""Lightweight, dependency-free security helpers.

The rate limiter is in-memory (per-process). It's fine for a single instance;
for multi-instance/production, swap it for Redis-backed slowapi or an API gateway.
"""

import threading
import time
from collections import defaultdict, deque

from fastapi import Header, HTTPException, Request, status

from .config import get_settings

_buckets: dict[str, deque] = defaultdict(deque)
_lock = threading.Lock()


class RateLimiter:
    """Sliding-window limiter. Use as a dependency: Depends(RateLimiter(5, 3600))."""

    def __init__(self, times: int, seconds: int):
        self.times = times
        self.seconds = seconds

    def __call__(self, request: Request) -> bool:
        ip = request.client.host if request.client else "anonymous"
        key = f"{id(self)}:{ip}"  # one bucket per endpoint per IP
        now = time.time()
        with _lock:
            dq = _buckets[key]
            while dq and now - dq[0] > self.seconds:
                dq.popleft()
            if len(dq) >= self.times:
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail="Too many requests. Please try again in a little while.",
                )
            dq.append(now)
        return True


def require_admin(x_admin_key: str | None = Header(default=None)) -> bool:
    settings = get_settings()
    if not x_admin_key or x_admin_key != settings.admin_api_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing admin key.",
        )
    return True
