from ai.providers.base import ChatMessage


class MemoryService:
    def __init__(self):
        self.sessions: dict[str, list[ChatMessage]] = {}

    def add_message(
        self,
        session_id: str,
        message: ChatMessage,
    ):
        self.sessions.setdefault(session_id, []).append(message)

    def get_history(self, session_id: str) -> list[ChatMessage]:
        return self.sessions.get(session_id, [])

    def clear(self, session_id: str):
        self.sessions.pop(session_id, None)