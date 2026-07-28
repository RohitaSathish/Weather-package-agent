import os
import logging
from pathlib import Path
from pymongo import MongoClient
from pymongo.collection import Collection
from dotenv import load_dotenv

# Load .env from project root regardless of working directory
_ENV_PATH = Path(__file__).resolve().parent.parent.parent / ".env"
load_dotenv(dotenv_path=_ENV_PATH, override=True)

logger = logging.getLogger(__name__)

_client: MongoClient = None


def get_mongo_client() -> MongoClient:
    global _client
    if _client is None:
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017")
        _client = MongoClient(mongo_uri)
        logger.info("MongoDB client initialized.")
    return _client


def get_collection(collection_name: str) -> Collection:
    client = get_mongo_client()
    db_name = os.getenv("MONGO_DB_NAME", "ai_travel_assistant")
    return client[db_name][collection_name]
