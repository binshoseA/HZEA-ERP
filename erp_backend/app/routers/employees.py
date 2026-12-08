from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import get_db
from app.security import get_current_user, require_tiers

router = APIRouter(prefix="/api/employees", tags=["HR & Employees"])


def serialize_employee(emp: models.Employee) -> schemas.EmployeeOut:
    return schemas.EmployeeOut(
        id=emp.id,
        full_name=emp.full_name,
        nik=emp.nik,
        department_id=emp.department_id,
        department_name=emp.department.name if emp.department else "Umum",
        job_title=emp.job_title,
        employment_status=emp.employment_status or "Tetap",
        join_date=emp.join_date,
        base_salary=float(emp.base_salary or 0),
    )


@router.get("", response_model=list[schemas.EmployeeOut])
def list_employees(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    if current_user.tier == "it" and current_user.access_scope == "IT_ONLY":
        raise HTTPException(status_code=403, detail="Akses terbatas untuk divisi HR/Manajemen.")
    employees = db.query(models.Employee).order_by(models.Employee.nik.asc()).all()
    return [serialize_employee(emp) for emp in employees]


@router.post("", response_model=schemas.EmployeeOut, status_code=status.HTTP_201_CREATED)
def create_employee(
    payload: schemas.EmployeeCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    if current_user.access_scope not in ("ALL", "HEAD", "HR_ONLY"):
        raise HTTPException(status_code=403, detail="Anda tidak memiliki akses menambah karyawan.")

    existing = db.query(models.Employee).filter(models.Employee.nik == payload.nik).first()
    if existing:
        raise HTTPException(status_code=400, detail=f"NIK {payload.nik} sudah terdaftar.")

    dept_id = payload.department_id
    if not dept_id and payload.department_name:
        dept = (
            db.query(models.Department)
            .filter(models.Department.name.ilike(f"%{payload.department_name}%"))
            .first()
        )
        if dept:
            dept_id = dept.id

    new_emp = models.Employee(
        full_name=payload.full_name.strip(),
        nik=payload.nik.strip(),
        department_id=dept_id,
        job_title=payload.job_title.strip(),
        employment_status=payload.employment_status,
        base_salary=payload.base_salary,
    )
    db.add(new_emp)
    db.commit()
    db.refresh(new_emp)
    return serialize_employee(new_emp)


@router.delete("/{employee_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_employee(
    employee_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(require_tiers("executive", "management", "staff")),
):
    if current_user.access_scope not in ("ALL", "HEAD", "HR_ONLY"):
        raise HTTPException(status_code=403, detail="Anda tidak memiliki akses menghapus karyawan.")

    emp = db.query(models.Employee).filter(models.Employee.id == employee_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Karyawan tidak ditemukan.")

    db.delete(emp)
    db.commit()
