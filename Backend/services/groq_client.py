import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv(dotenv_path="../.env")

def get_groq_client():
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise RuntimeError("Groq api key not set")
    return Groq(api_key=api_key)

