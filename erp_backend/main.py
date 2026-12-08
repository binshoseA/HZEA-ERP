from contextlib import asynccontextmanager
import threading
import traceback
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.config import settings
from app.database import Base, SessionLocal, check_database_connection, engine
from app.routers import auth, dashboard, employees, reports
from app.seed import seed_initial_data

_init_lock = threading.Lock()
_db_ready = False
_db_init_error: str | None = None


def ensure_db_ready() -> None:
    global _db_ready, _db_init_error
    if _db_ready:
        return
    with _init_lock:
        if _db_ready:
            return
        try:
            check_database_connection()
            Base.metadata.create_all(bind=engine)
            db = SessionLocal()
            try:
                seed_initial_data(db)
            finally:
                db.close()
            _db_ready = True
            _db_init_error = None
        except Exception as exc:
            _db_init_error = str(exc)
            print("DB INIT ERROR:", "".join(traceback.format_exception(exc)))
            raise


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        ensure_db_ready()
    except Exception:
        pass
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
    if request.url.path != "/":
        try:
            ensure_db_ready()
        except Exception as exc:
            return JSONResponse(
                status_code=500,
                content={
                    "detail": f"Koneksi database gagal: {exc}",
                    "database": settings.db_provider,
                },
            )
    return await call_next(request)


app.include_router(auth.router)
app.include_router(employees.router)
app.include_router(reports.router)
app.include_router(dashboard.router)


@app.get("/")
def health_check():
    db_status = "connected"
    db_error = None
    try:
        ensure_db_ready()
    except Exception as exc:
        db_status = "error"
        db_error = str(exc)

    return {
        "status": "ok" if db_status == "connected" else "degraded",
        "service": settings.APP_NAME,
        "version": settings.VERSION,
        "database": settings.db_provider,
        "database_env_set": settings.HAS_DATABASE_URL_ENV,
        "db_status": db_status,
        "db_error": db_error,
    }
