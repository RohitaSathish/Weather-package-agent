# TravelVerseAI — Weather & Packing Assistant

An AI-powered Weather & Packing Assistant agent built with FastAPI, React, Tailwind CSS, OpenRouter AI, and MongoDB.

## Tech Stack

- **Backend** — FastAPI, Python, MongoDB, OpenRouter AI, Pydantic
- **Frontend** — React, Vite, Tailwind CSS

## Project Structure

```
├── backend/
│   ├── agents/         # AI agent (OpenRouter)
│   ├── database/       # MongoDB connection
│   ├── models/         # Pydantic models
│   ├── routes/         # FastAPI routes
│   └── main.py
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # WeatherPackingPage
│   │   └── services/   # API service layer
│   └── ...
├── requirements.txt
└── .env.example
```

## Setup

### 1. Clone the repo
```bash
git clone https://github.com/Pavithra-M-sece/TravelVerseAI.git
cd TravelVerseAI
```

### 2. Configure environment
```bash
cp .env.example .env
# Fill in your keys in .env
```

### 3. Run Backend
```bash
cd backend
pip install -r ../requirements.txt
uvicorn main:app --reload --port 8000
```

### 4. Run Frontend
```bash
cd frontend
npm install
npm run dev
```

- Frontend → http://localhost:5173  
- Swagger UI → http://localhost:8000/docs
