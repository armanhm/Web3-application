import random

class AIService:
    def __init__(self):
        # Initialize models here (e.g., LangChain, HF Pipeline)
        pass

    async def summarize(self, text: str) -> str:
        # Mock summarization
        return f"Summary: {text[:50]}..."

    async def analyze_sentiment(self, text: str) -> str:
        # Mock sentiment
        sentiments = ["Positive", "Negative", "Neutral"]
        return random.choice(sentiments)

    async def detect_spam(self, text: str) -> bool:
        # Mock spam detection
        return "spam" in text.lower()

    async def generate_reply(self, text: str) -> str:
        return "This is an AI generated reply."

ai_service = AIService()
