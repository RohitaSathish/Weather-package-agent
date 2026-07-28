from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class WeatherPackingRequest(BaseModel):
    destination: str = Field(..., example="Manali")
    travel_start_date: str = Field(..., example="2026-12-20")
    travel_end_date: str = Field(..., example="2026-12-25")
    traveler_type: str = Field(..., example="Family")
    trip_type: str = Field(..., example="Adventure")
    gender: str = Field(..., example="Female")
    age_group: str = Field(..., example="Adult")


class WeatherPackingResult(BaseModel):
    destination: str
    weather_summary: str
    temperature_range: str
    weather_condition: str
    humidity: str
    rain_probability: str
    uv_index: str
    air_quality: str
    packing_list: List[str]
    clothing_recommendations: List[str]
    essential_accessories: List[str]
    health_tips: List[str]
    travel_tips: List[str]
    warnings: List[str]
    best_time_for_outdoor_activities: str
    image_url: str


class WeatherPackingResponse(BaseModel):
    success: bool
    generated_at: str
    weather: WeatherPackingResult
