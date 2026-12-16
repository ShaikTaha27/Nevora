import asyncio
from typing import Any, Awaitable, Callable

import httpx
from openai import (
    APIConnectionError,
    APITimeoutError,
    RateLimitError,
    InternalServerError,
)


class ReliabilityService:
    def __init__(
        self,
        max_retries: int = 3,
        timeout: float = 30.0,
        max_concurrent: int = 10,
    ):
        self.max_retries = max_retries
        self.timeout = timeout
        self.semaphore = asyncio.Semaphore(max_concurrent)

        self.retryable_errors = (
            asyncio.TimeoutError,
            APIConnectionError,
            APITimeoutError,
            RateLimitError,
            InternalServerError,
            httpx.TimeoutException,
            httpx.TransportError,
        )

    async def execute(
        self,
        operation: Callable[[], Awaitable[Any]],
    ) -> Any:

        async with self.semaphore:
            for attempt in range(self.max_retries + 1):
                try:
                    return await asyncio.wait_for(
                        operation(),
                        timeout=self.timeout,
                    )

                except asyncio.CancelledError:
                    raise

                except Exception as error:
                    if (
                        not isinstance(error, self.retryable_errors)
                        or attempt == self.max_retries
                    ):
                        raise

                    await asyncio.sleep(2 ** attempt)