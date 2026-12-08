import sys
import traceback
from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parent.parent
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

try:
    from main import app  # noqa: E402
except Exception as exc:
    from fastapi import FastAPI
    from fastapi.responses import JSONResponse

    boot_trace = "".join(traceback.format_exception(exc))
    print("CRITICAL BOOT ERROR:", boot_trace)
    app = FastAPI(title="ERPsystems Boot Error")

    @app.api_route("/{full_path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"])
    async def boot_error(full_path: str):
        return JSONResponse(
            status_code=500,
            content={
                "status": "boot_error",
                "error": str(exc),
                "trace": boot_trace,
            },
        )
