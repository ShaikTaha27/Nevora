from ai.providers.base import ChatMessage
from ai.service.token_service import TokenService


class ContextService:

    def __init__(
        self,
        token_service: TokenService,
        max_tokens: int = 8000,
        reserved_output_tokens: int = 1000,
    ):
        self.token_service = token_service
        self.max_input_tokens = max_tokens - reserved_output_tokens

    def fit_messages(
        self,
        messages: list[ChatMessage],
    ) -> list[ChatMessage]:

        if not messages:
            return []

        system_messages = [
            message for message in messages
            if message.role == "system"
        ]

        conversation = [
            message for message in messages
            if message.role != "system"
        ]

        # Keep tool-call requests and their results together.
        groups = []
        index = 0

        while index < len(conversation):
            message = conversation[index]
            group = [message]
            index += 1

            if message.role == "assistant" and message.tool_calls:
                tool_ids = {
                    call.id for call in message.tool_calls
                }

                while (
                    index < len(conversation)
                    and conversation[index].role == "tool"
                    and conversation[index].tool_call_id in tool_ids
                ):
                    group.append(conversation[index])
                    index += 1

            groups.append(group)

        selected = []
        system_tokens = self.token_service.count_messages(system_messages)

        if system_tokens > self.max_input_tokens:
            raise ValueError("System messages exceed the context window.")

        current_tokens = system_tokens

        for group in reversed(groups):
            candidate = system_messages + group + selected
            candidate_tokens = self.token_service.count_messages(candidate)

            if candidate_tokens > self.max_input_tokens:
                break

            selected = group + selected
            current_tokens = candidate_tokens

        return system_messages + selected