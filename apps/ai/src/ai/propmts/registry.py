from ai.prompts.template import PromptTemplate


class PromptRegistry:

    def __init__(self):
        self._prompts: dict[str, dict[str, PromptTemplate]] = {}

    def register(self, prompt: PromptTemplate) -> None:
        versions = self._prompts.setdefault(prompt.name, {})

        if prompt.version in versions:
            raise ValueError(
                f"Prompt '{prompt.name}' version '{prompt.version}' already exists."
            )

        versions[prompt.version] = prompt

    def get(
        self,
        name: str,
        version: str | None = None,
    ) -> PromptTemplate:

        versions = self._prompts.get(name)

        if not versions:
            raise ValueError(f"Prompt '{name}' not found.")

        if version is None:
            version = next(reversed(versions))

        prompt = versions.get(version)

        if prompt is None:
            raise ValueError(
                f"Version '{version}' not found for prompt '{name}'."
            )

        return prompt