"""HTTP interface for the static job feed."""
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from jobfeed.feed import load, search


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.jobs = load(Path(__file__).resolve().parent.parent / "data" / "jobs.json")
    yield


app = FastAPI(lifespan=lifespan)
STATIC = Path(__file__).resolve().parent.parent / "static"
app.mount("/static", StaticFiles(directory=STATIC), name="static")


@app.get("/", include_in_schema=False)
def home():
    return FileResponse(STATIC / "index.html")


@app.get("/jobs")
def get_jobs(
    request: Request,
    city: str | None = None,
    q: str | None = None,
    fresher_only: bool = True,
):
    return search(
        request.app.state.jobs,
        city=city,
        role_contains=q,
        fresher_only=fresher_only,
    )
