from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# GANTI 'PASSWORD_LO_DISINI' dengan password yang lo bikin pas install PostgreSQL!
# Jangan sampai ada spasi atau karakter yang kehapus selain tulisan passwordnya.
SQLALCHEMY_DATABASE_URL = "postgresql://postgres:Binhosea12!@localhost:5432/erp_kantor"

# Engine ini ibarat mesin utama buat ngobrol sama PostgreSQL
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# SessionLocal ini ibarat kurir yang nganterin atau ngambil data dari Database
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class ini buat fondasi tabel kita di Python
Base = declarative_base()