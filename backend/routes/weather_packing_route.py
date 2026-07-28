import logging

from fastapi import APIRouter, HTTPException

from agents.weather_packing_agent import generate_weather_and_packing
from models.weather_packing_models import (
    WeatherPackingRequest,
    WeatherPackingResponse,
)

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/weather-packing",
    tags=["Weather & Packing Assistant"],
)


@router.post(
    "",
    response_model=WeatherPackingResponse,
    summary="Get weather forecast and packing recommendations",
    description=(
        "Provide destination and trip details to receive AI-generated weather "
        "estimates, a personalized packing checklist, clothing recommendations, "
        "health tips, travel tips, and warnings."
    ),
)
async def weather_packing(req: WeatherPackingRequest) -> WeatherPackingResponse:
    logger.info("POST /weather-packing called for destination: %s", req.destination)

    try:
        result, generated_at = generate_weather_and_packing(req)
    except EnvironmentError as exc:
        logger.error("Environment configuration error: %s", exc)
        raise HTTPException(status_code=500, detail=str(exc))
    except RuntimeError as exc:
        logger.error("Gemini API failure: %s", exc)
        raise HTTPException(status_code=502, detail=str(exc))
    except ValueError as exc:
        logger.error("JSON parsing error: %s", exc)
        raise HTTPException(status_code=500, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected error in /weather-packing: %s", exc)
        raise HTTPException(status_code=500, detail="An unexpected error occurred.")

    return WeatherPackingResponse(
        success=True,
        generated_at=generated_at,
        weather=result,
    )
