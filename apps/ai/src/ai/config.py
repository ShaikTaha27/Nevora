from pydantic import SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Nevora AI"
    environment: str = "development"
    debug: bool = True

    llm_provider: str | None = None
    openai_api_key: SecretStr | None = None
    openai_model: str | None = None

    nevora_backend_url: str = "http://localhost:3000"
    nevora_internal_api_key: SecretStr | None = None

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @field_validator("llm_provider")
    @classmethod
    def validate_llm_provider(cls, value: str | None) -> str | None:
        if value is not None and value not in {"openai"}:
            raise ValueError(f"Unsupported LLM provider: {value}")
        return value


settings = Settings()