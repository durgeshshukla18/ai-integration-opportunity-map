import os
from typing import Type, TypeVar
from pydantic import BaseModel
from openai import AsyncOpenAI
from config.settings import settings

T = TypeVar("T", bound=BaseModel)

class LLMClient:
    def __init__(self):
        self.api_key = settings.LLM_API_KEY
        self.model = settings.LLM_MODEL
        self._client = None

    @property
    def client(self) -> AsyncOpenAI:
        if not self.api_key:
            raise ValueError(
                "LLM_API_KEY is not configured in settings/environment. "
                "Please configure it before making LLM calls."
            )
        if self._client is None:
            self._client = AsyncOpenAI(api_key=self.api_key)
        return self._client

    async def get_structured_completion(
        self,
        prompt: str,
        system_instruction: str,
        response_format: Type[T]
    ) -> T:
        """
        Request a structured completion from the LLM parsed into a Pydantic model.
        """
        client = self.client
        response = await client.beta.chat.completions.parse(
            model=self.model,
            messages=[
                {"role": "system", "content": system_instruction},
                {"role": "user", "content": prompt}
            ],
            response_format=response_format,
            temperature=0.0,
        )
        message = response.choices[0].message
        if message.refusal:
            raise ValueError(f"LLM refused extraction: {message.refusal}")
        return message.parsed

llm_client = LLMClient()
