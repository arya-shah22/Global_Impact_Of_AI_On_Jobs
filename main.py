"""
main.py — FastAPI application for the Global Impact of AI on Jobs 2030 Dashboard.

Serves a single HTML page with all chart data embedded via Jinja2 templating.
No API endpoints. No database. No authentication.

Run with:
    python3 main.py
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
import json
import os
import sys
import uvicorn

from analysis.summary import get_all_data

# Module-level variable to hold all analysis data (loaded once at startup)
DASHBOARD_DATA = {}


# ─── Lifespan ─────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load analysis data once at startup."""
    global DASHBOARD_DATA
    DASHBOARD_DATA = get_all_data()
    print("🚀 Dashboard data loaded. Starting server...")
    yield


# ─── App Setup ────────────────────────────────────────────
app = FastAPI(title="AI Jobs 2030 Dashboard", lifespan=lifespan)

# Mount static files (css, js, data)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Mount images directory separately
app.mount("/images", StaticFiles(directory="images"), name="images")

# Jinja2 templates
templates = Jinja2Templates(directory="templates")


# ─── Single Route ─────────────────────────────────────────
@app.get("/", response_class=HTMLResponse)
async def dashboard(request: Request):
    """Serve the full dashboard with all data embedded as JSON."""
    data_json = json.dumps(DASHBOARD_DATA)
    return templates.TemplateResponse(
        "index.html",
        {
            "request": request,
            "data_json": data_json,
        },
    )


# ─── Entry Point ──────────────────────────────────────────
if __name__ == "__main__":
    # Check CSV exists before starting
    csv_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "AI_Impact_on_Jobs_2030.csv")
    if not os.path.exists(csv_path):
        print("❌ ERROR: AI_Impact_on_Jobs_2030.csv not found in project root. Please add the dataset file.")
        sys.exit(1)

    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=False,
        log_level="info",
    )
