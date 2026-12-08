import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class LoginRequest(BaseModel):
    email: str
    password: str


class UserSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    full_name: str
    email: str
    initials: str
    role: str
    tier: str
    access: str
    department: str
    department_id: Optional[int] = None


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserSummary


class EmployeeBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=150)
    nik: str = Field(..., min_length=2, max_length=30)
    department_id: Optional[int] = None
    department_name: Optional[str] = None
    job_title: str = Field(..., min_length=2, max_length=100)
    employment_status: str = "Tetap"
    base_salary: float = Field(default=0.0, ge=0)


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    full_name: str
    nik: str
    department_id: Optional[int] = None
    department_name: str
    job_title: str
    employment_status: str
    join_date: Optional[datetime.date] = None
    base_salary: float


class StaffReportCreate(BaseModel):
    module_key: str = Field(..., min_length=2, max_length=50)
    module_name: str = Field(..., min_length=2, max_length=100)
    activity_type: str = Field(..., min_length=2, max_length=100)
    title: str = Field(..., min_length=3, max_length=180)
    detail: str = Field(..., min_length=3)
    amount: float = Field(default=0.0, ge=0)


class StaffReportUpdate(BaseModel):
    activity_type: Optional[str] = None
    title: Optional[str] = None
    detail: Optional[str] = None
    amount: Optional[float] = Field(default=None, ge=0)


class StaffReportReview(BaseModel):
    status: str = Field(..., pattern="^(approved|revision|submitted)$")
    review_note: Optional[str] = None


class StaffReportOut(BaseModel):
    id: str
    author_id: str
    author_name: str
    author_email: str
    author_role: str
    author_tier: str
    department_id: Optional[int] = None
    department_name: str
    module_key: str
    module_name: str
    activity_type: str
    title: str
    detail: str
    amount: float
    status: str
    reviewer_name: Optional[str] = None
    review_note: Optional[str] = None
    reviewed_at: Optional[datetime.datetime] = None
    created_at: datetime.datetime
    updated_at: datetime.datetime


class StaffPerformanceOut(BaseModel):
    staff_id: str
    staff_name: str
    staff_email: str
    department_name: str
    role_name: str
    total_reports: int
    submitted_count: int
    approved_count: int
    revision_count: int
    total_amount: float
    last_report_at: Optional[datetime.datetime] = None
