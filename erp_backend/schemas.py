from pydantic import BaseModel
from typing import Optional
from uuid import UUID

#format formulir yang harus diisi kalau mau nambah karyawan
class EmployeeCreate(BaseModel):
    user_id: UUID
    full_name: str
    nik: str
    department_id: int
    job_title: Optional[str] = None
    base_salary: float = 0.0

    class Config:
        orm_mode = True