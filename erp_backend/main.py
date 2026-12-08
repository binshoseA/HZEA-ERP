from contextlib import asynccontextmanager
import threading
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import Base, SessionLocal, check_database_connection, engine
from app.routers import auth, dashboard, employees, reports
from app.seed import seed_initial_data

_init_lock = threading.Lock()
_db_ready = False


def ensure_db_ready() -> None:
    global _db_ready
    if _db_ready:
        return
    with _init_lock:
        if _db_ready:
            return
        check_database_connection()
        Base.metadata.create_all(bind=engine)
        db = SessionLocal()
        try:
            seed_initial_data(db)
        finally:
            db.close()
        _db_ready = True


@asynccontextmanager
async def lifespan(app: FastAPI):
    ensure_db_ready()
    yield


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.VERSION,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_origin_regex=settings.CORS_ORIGIN_REGEX or None,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def init_db_middleware(request: Request, call_next):
    ensure_db_ready()
    return await call_next(request)


app.include_router(auth.router)
app.include_router(employees.router)
app.include_router(reports.router)
app.include_router(dashboard.router)


@app.get("/")
def health_check():
    return {
        "status": "ok",
        "service": settings.APP_NAME,
        "version": settings.VERSION,
        "database": settings.db_provider,
    }
