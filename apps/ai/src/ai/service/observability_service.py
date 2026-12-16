import logging
import time
import uuid

logger = logging.getLogger("nevora.ai")


class ObservabilityService:

    def start_request(self) -> dict:
        return {
            "start_time": time.perf_counter(),
            "request_id": str(uuid.uuid4()),
        }

    def record_success(
        self,
        operation: str,
        request: dict,
        model: str,
        input_tokens: int,
        output_tokens: int,
    ):
        logger.info(
            "AI request completed",
            extra={
                "request_id": request["request_id"],
                "operation": operation,
                "model": model,
                "latency_ms": round(
                    (time.perf_counter() - request["start_time"]) * 1000,
                    2,
                ),
                "input_tokens": input_tokens,
                "output_tokens": output_tokens,
                "status": "success",
            },
        )

    def record_failure(
        self,
        operation: str,
        request: dict,
        error: Exception,
    ):
        logger.error(
            "AI request failed",
            extra={
                "request_id": request["request_id"],
                "operation": operation,
                "latency_ms": round(
                    (time.perf_counter() - request["start_time"]) * 1000,
                    2,
                ),
                "status": "failed",
                "error_type": type(error).__name__,
            },
        )