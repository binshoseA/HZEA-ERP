import os
from pathlib import Path


def _load_env_file() -> None:
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()
        if (value.startswith('"') and value.endswith('"')) or (
            value.startswith("'") and value.endswith("'")
        ):
            value = value[1:-1]
        if key and key not in os.environ:
            os.environ[key] = value


def _normalize_database_url(raw_url: str) -> str:
    url = raw_url.strip()
    if url.startswith("postgres://"):
        url = "postgresql://" + url[len("postgres://") :]

    # Strip accidental [ ] brackets around password from Supabase placeholder
    if "://" in url and "@" in url:
        prefix, rest = url.split("://", 1)
        creds, host_part = rest.rsplit("@", 1)
        if ":" in creds:
            user, pwd = creds.split(":", 1)
            if pwd.startswith("[") and pwd.endswith("]"):
                pwd = pwd[1:-1]
                url = f"{prefix}://{user}:{pwd}@{host_part}"

    if "supabase" in url and "sslmode=" not in url:
        separator = "&" if "?" in url else "?"
        url = f"{url}{separator}sslmode=require"
    return url


_load_env_file()


def _default_sqlite_url() -> str:
    if os.getenv("VERCEL"):
        return "sqlite:////tmp/erp_kantor.db"
    return "sqlite:///./erp_kantor.db"


class Settings:
    APP_NAME: str = "ERPsystems API"
    VERSION: str = "2.0.0"
    IS_VERCEL: bool = bool(os.getenv("VERCEL"))
    HAS_DATABASE_URL_ENV: bool = bool(os.getenv("DATABASE_URL", "").strip())
    DATABASE_URL: str = _normalize_database_url(
        os.getenv("DATABASE_URL") or _default_sqlite_url()
    )
    SECRET_KEY: str = os.getenv(
        "SECRET_KEY", "erpsystems-dev-secret-change-in-production"
    )
    TOKEN_TTL_SECONDS: int = int(os.getenv("TOKEN_TTL_SECONDS", "86400"))
    CORS_ORIGINS: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173,https://hzea-erp.vercel.app",
        ).split(",")
        if origin.strip()
    ]
    CORS_ORIGIN_REGEX: str = os.getenv(
        "CORS_ORIGIN_REGEX", r"https://.*\.vercel\.app"
    )

    @property
    def is_sqlite(self) -> bool:
        return self.DATABASE_URL.startswith("sqlite")

    @property
    def db_provider(self) -> str:
        if self.is_sqlite:
            return "sqlite"
        if "supabase" in self.DATABASE_URL:
            return "supabase-postgres"
        return "postgresql"


settings = Settings()
