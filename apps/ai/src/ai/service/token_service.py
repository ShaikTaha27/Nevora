import json
import tiktoken

from ai.providers.base import ChatMessage


class TokenService:

    def __init__(self, model: str = "gpt-4o-mini"):
        self.encoding = tiktoken.encoding_for_model(model)

    def count_text(self, text: str | None) -> int:
        if not text:
            return 0

        return len(self.encoding.encode(text))

    def count_messages(self, messages: list[ChatMessage]) -> int:
        total = 2

        for message in messages:
            total += 4
            total += self.count_text(message.role)
            total += self.count_text(message.content)

            if message.tool_call_id:
                total += self.count_text(message.tool_call_id)

            if message.tool_calls:
                for call in message.tool_calls:
                    total += self.count_text(
                        json.dumps(call.model_dump())
                    )

        return total