from ai.config import settings
from ai.providers.base import LLMProvider
from ai.providers.openai import OpenAIProvider

def get_provider() -> LLMProvider:
    provider = settings.llm_provider

    if provider == "openai":
        if settings.openai_api_key is None:
            raise ValueError("OPENAI_API_KEY is required.")

        if settings.openai_mode is None:
            raise ValueError("OPENAI_MODEL is required.")
        
        return OpenAIProvider()

    if provider is None:
        raise ValueError("LLM_PROVIDER is not configured.")

    raise ValueError(
        f"Unsupported LLM provider:{provider}"
    )