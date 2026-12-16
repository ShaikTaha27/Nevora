from string import Formatter

from pydantic import BaseModel


class PromptTemplate(BaseModel):
    name: str
    version: str
    system_template: str
    user_template: str

    def validate_variables(self, variables: dict[str, str]) -> None:
        required = set()

        for template in [self.system_template, self.user_template]:
            required.update(
                name
                for _, name, _, _ in Formatter().parse(template)
                if name
            )

        missing = required - variables.keys()

        if missing:
            raise ValueError(
                f"Missing prompt variables: {', '.join(sorted(missing))}"
            )

    def render(self, variables: dict[str, str]) -> list[dict[str, str]]:
        self.validate_variables(variables)

        return [
            {
                "role": "system",
                "content": self.system_template.format(**variables),
            },
            {
                "role": "user",
                "content": self.user_template.format(**variables),
            },
        ]