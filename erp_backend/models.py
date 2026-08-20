from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Date, Numeric, DateTime
from sqlalchemy.dialects.postgresql import UUID
from database import Base
import datetime

# 1. Cetak Biru Tabel Jabatan
class Role(Base):
    __tablename__ = "roles"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, nullable=False)

# 2. Cetak Biru Tabel Pengguna
class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()")
    email = Column(String(100), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role_id = Column(Integer, ForeignKey("roles.id"))
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

# 3. Cetak Biru Tabel Departemen
class Department(Base):
    __tablename__ = "departments"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, nullable=False)

# 4. Cetak Biru Tabel Karyawan
class Employee(Base):
    __tablename__ = "employees"
    
    id = Column(UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()")
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    full_name = Column(String(150), nullable=False)
    nik = Column(String(20), unique=True, nullable=False)
    department_id = Column(Integer, ForeignKey("departments.id"))
    job_title = Column(String(100))
    join_date = Column(Date)
    base_salary = Column(Numeric(15, 2), default=0.00)