from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import get_db
from app.security import create_access_token, get_current_user, verify_password

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


def build_user_summary(user: models.User) -> schemas.UserSummary:
    parts = [p for p in user.full_name.split() if p]
    initials = "".join(p[0].upper() for p in parts[:2]) or "U"
    return schemas.UserSummary(
        id=user.id,
        full_name=user.full_name,
        email=user.email,
        initials=initials,
        role=user.role.name if user.role else "Staff",
        tier=user.tier,
        access=user.access_scope,
        department=user.department.name if user.department else "Umum",
        department_id=user.department_id,
    )


@router.post("/login", response_model=schemas.LoginResponse)
def login(payload: schemas.LoginRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    user = db.query(models.User).filter(models.User.email == email).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email atau kata sandi salah.",
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Akun dinonaktifkan. Hubungi IT Admin.",
        )

    token = create_access_token(user.id, user.tier)
    return schemas.LoginResponse(
        access_token=token,
        user=build_user_summary(user),
    )


@router.get("/me", response_model=schemas.UserSummary)
def get_me(current_user: models.User = Depends(get_current_user)):
    return build_user_summary(current_user)


@router.get("/demo-accounts")
def list_demo_accounts(db: Session = Depends(get_db)):
    users = db.query(models.User).order_by(models.User.id).all()
    tier_order = {"executive": 0, "management": 1, "staff": 2, "it": 3}
    sorted_users = sorted(users, key=lambda u: (tier_order.get(u.tier, 9), u.full_name))
    return [
        {
            "full_name": u.full_name,
            "email": u.email,
            "role": u.role.name if u.role else "Staff",
            "tier": u.tier,
            "department": u.department.name if u.department else "Umum",
        }
        for u in sorted_users
    ]
