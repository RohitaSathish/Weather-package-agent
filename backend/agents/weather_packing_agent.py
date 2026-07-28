import os
import json
import logging
import urllib.request
from pathlib import Path
from datetime import datetime, timezone

from dotenv import load_dotenv

from database.mongo import get_collection
from models.weather_packing_models import (
    WeatherPackingRequest,
    WeatherPackingResult,
)

# Load .env from project root regardless of working directory
_ENV_PATH = Path(__file__).resolve().parent.parent.parent / ".env"
load_dotenv(dotenv_path=_ENV_PATH, override=True)

logger = logging.getLogger(__name__)

# ── OpenRouter Configuration ──────────────────────────────────────────────────

_API_KEY = os.getenv("OPENROUTER_API_KEY")
_MODEL   = os.getenv("OPENROUTER_MODEL", "openrouter/auto")

if not _API_KEY:
    raise EnvironmentError("OPENROUTER_API_KEY is not set in the environment variables.")

_API_URL = "https://openrouter.ai/api/v1/chat/completions"

# ── Prompt Builder ────────────────────────────────────────────────────────────


def _build_prompt(req: WeatherPackingRequest) -> str:
    return f"""You are an expert AI Travel Assistant specializing in weather forecasting and travel packing advice.

A traveler is planning a trip with the following details:
- Destination       : {req.destination}
- Travel Start Date : {req.travel_start_date}
- Travel End Date   : {req.travel_end_date}
- Traveler Type     : {req.traveler_type}
- Trip Type         : {req.trip_type}
- Gender            : {req.gender}
- Age Group         : {req.age_group}

Based on the destination, travel dates, season, climate, trip type, traveler type, gender, and age group:
1. Estimate the expected weather conditions.
2. Generate a complete, personalized packing checklist.
3. Recommend appropriate clothing for the weather.
4. List essential accessories.
5. Provide health tips relevant to the destination and weather.
6. Provide practical travel tips.
7. Mention any weather warnings or hazards.
8. Suggest the best time for outdoor activities.
9. Provide a relevant Unsplash image URL for the destination and weather.

Return ONLY a valid JSON object with this exact structure — no markdown, no explanation, no extra text:

{{
  "destination": "",
  "weather_summary": "",
  "temperature_range": "",
  "weather_condition": "",
  "humidity": "",
  "rain_probability": "",
  "uv_index": "",
  "air_quality": "",
  "packing_list": [],
  "clothing_recommendations": [],
  "essential_accessories": [],
  "health_tips": [],
  "travel_tips": [],
  "warnings": [],
  "best_time_for_outdoor_activities": "",
  "image_url": ""
}}""".strip()


# ── OpenRouter API Call ───────────────────────────────────────────────────────


def _call_openrouter(prompt: str) -> str:
    payload = json.dumps({
        "model": _MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.7,
        "max_tokens": 2048,
    }).encode("utf-8")

    req = urllib.request.Request(
        _API_URL,
        data=payload,
        headers={
            "Authorization": f"Bearer {_API_KEY}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    with urllib.request.urlopen(req, timeout=60) as resp:
        body = json.loads(resp.read().decode("utf-8"))

    return body["choices"][0]["message"]["content"]


# ── JSON Parser ───────────────────────────────────────────────────────────────


def _parse_json(raw: str) -> dict:
    text = raw.strip()
    if text.startswith("```"):
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
    return json.loads(text.strip())


# ── Core Agent Function ───────────────────────────────────────────────────────


def generate_weather_and_packing(req: WeatherPackingRequest):
    logger.info("Generating weather & packing for destination: %s", req.destination)

    prompt = _build_prompt(req)

    try:
        raw_text = _call_openrouter(prompt)
    except Exception as exc:
        logger.error("OpenRouter API error: %s", exc)
        raise RuntimeError(f"OpenRouter API request failed: {exc}") from exc

    try:
        data = _parse_json(raw_text)
    except (json.JSONDecodeError, ValueError) as exc:
        logger.error("Failed to parse response as JSON: %s", exc)
        raise ValueError(f"Invalid JSON returned by AI: {exc}") from exc

    result = WeatherPackingResult(**data)
    generated_at = datetime.now(timezone.utc).isoformat()

    _save_to_mongo(req, result, generated_at)

    return result, generated_at


# ── MongoDB Persistence ───────────────────────────────────────────────────────


def _save_to_mongo(
    req: WeatherPackingRequest,
    result: WeatherPackingResult,
    generated_at: str,
) -> None:
    try:
        collection = get_collection("weather_packing")
        document = {
            "destination": req.destination,
            "travel_start_date": req.travel_start_date,
            "travel_end_date": req.travel_end_date,
            "traveler_type": req.traveler_type,
            "trip_type": req.trip_type,
            "gender": req.gender,
            "age_group": req.age_group,
            "weather": result.model_dump(),
            "generated_at": generated_at,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }
        collection.insert_one(document)
        logger.info("Weather & packing result saved to MongoDB.")
    except Exception as exc:
        logger.warning("MongoDB save failed (non-fatal): %s", exc)
