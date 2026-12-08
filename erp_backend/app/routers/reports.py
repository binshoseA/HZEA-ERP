import datetime
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import get_db
from app.security import get_current_user, require_tiers

router = APIRouter(prefix="/api/reports", tags=["Staff Reports"])


def serialize_report(rep: models.StaffReport) -> schemas.StaffReportOut:
    return schemas.StaffReportOut(
        id=rep.id,
        author_id=rep.author_id,
        author_name=rep.author.full_name if rep.author else "Unknown",
        author_email=rep.author.email if rep.author else "",
        author_role=rep.author.role.name if rep.author and rep.author.role else "Staff",
        author_tier=rep.author.tier if rep.author else "staff",
        department_id=rep.department_id,
        department_name=rep.department.name if rep.department else "Umum",
        module_key=rep.module_key,
        module_name=rep.module_name,
        activity_type=rep.activity_type,
        title=rep.title,
        detail=rep.detail,
        amount=float(rep.amount or 0),
        status=rep.status,
        reviewer_name=rep.reviewer.full_name if rep.reviewer else None,
        review_note=rep.review_note,
        reviewed_at=rep.reviewed_at,
        created_at=rep.created_at,
        updated_at=rep.updated_at or rep.created_at,
    )


def apply_visibility_scope(query, current_user: models.User):
    if current_user.tier == "executive" or current_user.access_scope == "HEAD":
        return query
    if current_user.tier == "management":
        if current_user.department_id:
            return query.filter(models.StaffReport.department_id == current_user.department_id)
        return query
    # Staff sees reports they submitted
    return query.filter(models.StaffReport.author_id == current_user.id)


@router.get("", response_model=list[schemas.StaffReportOut])
def list_reports(
    module_key: Optional[str] = Query(default=None),
    status_filter: Optional[str] = Query(default=None, alias="status"),
    department_id: Optional[int] = Query(default=None),
    author_id: Optional[str] = Query(default=None),
    q: Optional[str] = Query(default=None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    query = db.query(models.StaffReport)
    query = apply_visibility_scope(query, current_user)

    if module_key:
        query = query.filter(models.StaffReport.module_key == module_key)
    if status_filter and status_filter != "all":
        query = query.filter(models.StaffReport.status == status_filter)
    if department_id:
        query = query.filter(models.StaffReport.department_id == department_id)
    if author_id:
        query = query.filter(models.StaffReport.author_id == author_id)
    if q:
        pattern = f"%{q.strip()}%"
        query = query.filter(
            models.StaffReport.title.ilike(pattern)
            | models.StaffReport.detail.ilike(pattern)
            | models.StaffReport.activity_type.ilike(pattern)
        )

    reports = query.order_by(models.StaffReport.created_at.desc()).all()
    return [serialize_report(r) for r in reports]


@router.get("/staff-stats", response_model=list[schemas.StaffPerformanceOut])
def get_staff_stats(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(require_tiers("executive", "management")),
):
    staff_query = db.query(models.User).filter(models.User.tier == "staff")
    if current_user.tier == "management" and current_user.access_scope != "HEAD" and current_user.department_id:
        staff_query = staff_query.filter(models.User.department_id == current_user.department_id)

    staff_users = staff_query.order_by(models.User.full_name.asc()).all()
    results: list[schemas.StaffPerformanceOut] = []

    for staff in staff_users:
        reports = (
            db.query(models.StaffReport)
            .filter(models.StaffReport.author_id == staff.id)
            .order_by(models.StaffReport.created_at.desc())
            .all()
        )
        results.append(
            schemas.StaffPerformanceOut(
                staff_id=staff.id,
                staff_name=staff.full_name,
                staff_email=staff.email,
                department_name=staff.department.name if staff.department else "Umum",
                role_name=staff.role.name if staff.role else "Staff",
                total_reports=len(reports),
                submitted_count=sum(1 for r in reports if r.status == "submitted"),
                approved_count=sum(1 for r in reports if r.status == "approved"),
                revision_count=sum(1 for r in reports if r.status == "revision"),
                total_amount=sum(float(r.amount or 0) for r in reports),
                last_report_at=reports[0].created_at if reports else None,
            )
        )

    return results


@router.post("", response_model=schemas.StaffReportOut, status_code=status.HTTP_201_CREATED)
def create_report(
    payload: schemas.StaffReportCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    report = models.StaffReport(
        author_id=current_user.id,
        department_id=current_user.department_id,
        module_key=payload.module_key.strip(),
        module_name=payload.module_name.strip(),
        activity_type=payload.activity_type.strip(),
        title=payload.title.strip(),
        detail=payload.detail.strip(),
        amount=payload.amount,
        status="submitted",
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    return serialize_report(report)


@router.patch("/{report_id}", response_model=schemas.StaffReportOut)
def update_own_report(
    report_id: str,
    payload: schemas.StaffReportUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    report = db.query(models.StaffReport).filter(models.StaffReport.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Laporan tidak ditemukan.")
    if report.author_id != current_user.id and current_user.tier != "executive":
        raise HTTPException(status_code=403, detail="Hanya pembuat laporan yang dapat mengedit laporan ini.")
    if report.status == "approved" and current_user.tier != "executive":
        raise HTTPException(status_code=400, detail="Laporan yang sudah disetujui tidak dapat diubah.")

    if payload.activity_type is not None:
        report.activity_type = payload.activity_type.strip()
    if payload.title is not None:
        report.title = payload.title.strip()
    if payload.detail is not None:
        report.detail = payload.detail.strip()
    if payload.amount is not None:
        report.amount = payload.amount

    # Re-submit automatically when revised by staff
    if report.status == "revision" and report.author_id == current_user.id:
        report.status = "submitted"

    db.commit()
    db.refresh(report)
    return serialize_report(report)


@router.patch("/{report_id}/review", response_model=schemas.StaffReportOut)
def review_report(
    report_id: str,
    payload: schemas.StaffReportReview,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(require_tiers("executive", "management")),
):
    report = db.query(models.StaffReport).filter(models.StaffReport.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Laporan tidak ditemukan.")

    if (
        current_user.tier == "management"
        and current_user.access_scope != "HEAD"
        and current_user.department_id
        and report.department_id != current_user.department_id
    ):
        raise HTTPException(
            status_code=403,
            detail="Anda hanya dapat meninjau laporan dari departemen Anda.",
        )

    report.status = payload.status
    report.review_note = payload.review_note.strip() if payload.review_note else None
    report.reviewer_id = current_user.id
    report.reviewed_at = datetime.datetime.utcnow()

    db.commit()
    db.refresh(report)
    return serialize_report(report)


@router.delete("/{report_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_report(
    report_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    report = db.query(models.StaffReport).filter(models.StaffReport.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Laporan tidak ditemukan.")
    if report.author_id != current_user.id and current_user.tier != "executive":
        raise HTTPException(status_code=403, detail="Tidak memiliki izin menghapus laporan ini.")
    if report.status == "approved" and current_user.tier != "executive":
        raise HTTPException(status_code=400, detail="Laporan yang sudah disetujui tidak dapat dihapus.")

    db.delete(report)
    db.commit()
