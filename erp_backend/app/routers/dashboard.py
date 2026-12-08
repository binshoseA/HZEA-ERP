from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import models
from app.database import get_db
from app.routers.reports import apply_visibility_scope, serialize_report
from app.security import get_current_user

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/summary")
def get_dashboard_summary(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    employees = db.query(models.Employee).all()
    total_employees = len(employees)
    total_payroll = sum(float(e.base_salary or 0) for e in employees)

    report_query = apply_visibility_scope(db.query(models.StaffReport), current_user)
    reports = report_query.order_by(models.StaffReport.created_at.desc()).all()

    total_reports = len(reports)
    pending_reports = sum(1 for r in reports if r.status == "submitted")
    approved_reports = sum(1 for r in reports if r.status == "approved")
    revision_reports = sum(1 for r in reports if r.status == "revision")
    total_reported_value = sum(float(r.amount or 0) for r in reports)

    # Division breakdown across visible reports
    dept_stats_map: dict[str, dict] = {}
    for rep in reports:
        dept_name = rep.department.name if rep.department else "Umum"
        if dept_name not in dept_stats_map:
            dept_stats_map[dept_name] = {
                "department": dept_name,
                "total": 0,
                "submitted": 0,
                "approved": 0,
                "revision": 0,
                "amount": 0.0,
            }
        entry = dept_stats_map[dept_name]
        entry["total"] += 1
        entry[rep.status] = entry.get(rep.status, 0) + 1
        entry["amount"] += float(rep.amount or 0)

    return {
        "metrics": {
            "total_reported_value": total_reported_value,
            "total_payroll": total_payroll,
            "total_employees": total_employees,
            "total_reports": total_reports,
            "pending_reports": pending_reports,
            "approved_reports": approved_reports,
            "revision_reports": revision_reports,
        },
        "division_summary": list(dept_stats_map.values()),
        "recent_reports": [serialize_report(r) for r in reports[:6]],
    }
