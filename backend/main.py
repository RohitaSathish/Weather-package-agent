import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.weather_packing_route import router as weather_packing_router

# ── Logging ───────────────────────────────────────────────────────────────────

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)

logger = logging.getLogger(__name__)

# ── App ───────────────────────────────────────────────────────────────────────

app = FastAPI(
    title="AI Travel Assistant — Weather & Packing Agent",
    description="AI-powered weather forecasting and packing recommendations for any destination.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────

app.include_router(weather_packing_router)

logger.info("Weather & Packing Agent started.")

# ── How to Run ────────────────────────────────────────────────────────────────
# Open a terminal in the project root:  d:\weather & packing
#
#   pip install -r requirements.txt
#   uvicorn backend.main:app --reload --port 8000
#
# Swagger UI → http://localhost:8000/docs
# Health     → http://localhost:8000/


@app.get("/", tags=["Health"])
async def health_check():
    return {"status": "ok", "agent": "Weather & Packing Assistant"}
