import datetime
from sqlalchemy.orm import Session
from app import models
from app.security import hash_password

DEFAULT_DEMO_PASSWORD = "erpsystems123"


def seed_initial_data(db: Session) -> None:
    # 1. Seed Departments
    dept_specs = [
        ("Executive", "EXEC"),
        ("Human Resources", "HR"),
        ("Finance & Accounting", "FIN"),
        ("Operations & Supply Chain", "OPS"),
        ("Sales & Marketing", "SLS"),
        ("Information Technology", "IT"),
    ]
    dept_map: dict[str, models.Department] = {}
    for name, code in dept_specs:
        dept = db.query(models.Department).filter(models.Department.code == code).first()
        if not dept:
            dept = models.Department(name=name, code=code)
            db.add(dept)
            db.flush()
        dept_map[code] = dept

    # 2. Seed Roles
    role_specs = [
        ("Chief Executive", "executive"),
        ("Department Head", "management"),
        ("HR Manager", "management"),
        ("Finance Manager", "management"),
        ("HR Staff", "staff"),
        ("Finance Staff", "staff"),
        ("Operations Staff", "staff"),
        ("Sales Staff", "staff"),
        ("IT Admin", "it"),
    ]
    role_map: dict[str, models.Role] = {}
    for name, tier in role_specs:
        role = db.query(models.Role).filter(models.Role.name == name).first()
        if not role:
            role = models.Role(name=name, tier=tier)
            db.add(role)
            db.flush()
        role_map[name] = role

    # 3. Seed Users across Executive, Management, Staff, and IT tiers
    demo_users = [
        {
            "full_name": "Bindu Hosea Marbun",
            "email": "bindu@erpsystems.id",
            "role": "Chief Executive",
            "dept": "EXEC",
            "tier": "executive",
            "access": "ALL",
        },
        {
            "full_name": "Rendra Wijaya",
            "email": "head@erpsystems.id",
            "role": "Department Head",
            "dept": "OPS",
            "tier": "management",
            "access": "HEAD",
        },
        {
            "full_name": "Clara Gunawan",
            "email": "hr.manager@erpsystems.id",
            "role": "HR Manager",
            "dept": "HR",
            "tier": "management",
            "access": "HR_ONLY",
        },
        {
            "full_name": "Hendra Kusuma",
            "email": "fin.manager@erpsystems.id",
            "role": "Finance Manager",
            "dept": "FIN",
            "tier": "management",
            "access": "FIN_ONLY",
        },
        {
            "full_name": "Nadia Kusuma",
            "email": "hr@erpsystems.id",
            "role": "HR Staff",
            "dept": "HR",
            "tier": "staff",
            "access": "HR_ONLY",
        },
        {
            "full_name": "Siti Rahmawati",
            "email": "finance@erpsystems.id",
            "role": "Finance Staff",
            "dept": "FIN",
            "tier": "staff",
            "access": "FIN_ONLY",
        },
        {
            "full_name": "Budi Santoso",
            "email": "ops@erpsystems.id",
            "role": "Operations Staff",
            "dept": "OPS",
            "tier": "staff",
            "access": "GENERAL",
        },
        {
            "full_name": "Dimas Pratama",
            "email": "sales@erpsystems.id",
            "role": "Sales Staff",
            "dept": "SLS",
            "tier": "staff",
            "access": "GENERAL",
        },
        {
            "full_name": "Andi Saputra",
            "email": "it@erpsystems.id",
            "role": "IT Admin",
            "dept": "IT",
            "tier": "it",
            "access": "IT_ONLY",
        },
    ]

    user_map: dict[str, models.User] = {}
    for spec in demo_users:
        user = db.query(models.User).filter(models.User.email == spec["email"]).first()
        if not user:
            user = models.User(
                full_name=spec["full_name"],
                email=spec["email"],
                password_hash=hash_password(DEFAULT_DEMO_PASSWORD),
                role_id=role_map[spec["role"]].id,
                department_id=dept_map[spec["dept"]].id,
                tier=spec["tier"],
                access_scope=spec["access"],
                is_active=True,
            )
            db.add(user)
            db.flush()
        user_map[spec["email"]] = user

    # 4. Seed Employees if empty
    if db.query(models.Employee).count() == 0:
        employees_seed = [
            ("Andi Saputra", "EMP-001", "IT", "Lead System Engineer", "Tetap", 18500000),
            ("Siti Rahmawati", "EMP-002", "FIN", "Finance & Tax Specialist", "Tetap", 14500000),
            ("Budi Santoso", "EMP-003", "OPS", "Supply Chain Coordinator", "Tetap", 13200000),
            ("Nadia Kusuma", "EMP-004", "HR", "HR Generalist", "Tetap", 12000000),
            ("Dimas Pratama", "EMP-005", "SLS", "Account Executive", "Tetap", 11800000),
            ("Clara Gunawan", "EMP-006", "HR", "HR Manager", "Tetap", 21000000),
            ("Hendra Kusuma", "EMP-007", "FIN", "Finance Manager", "Tetap", 22500000),
            ("Rendra Wijaya", "EMP-008", "OPS", "Head of Operations", "Tetap", 26000000),
        ]
        for full_name, nik, dept_code, job_title, status, salary in employees_seed:
            db.add(
                models.Employee(
                    full_name=full_name,
                    nik=nik,
                    department_id=dept_map[dept_code].id,
                    job_title=job_title,
                    employment_status=status,
                    base_salary=salary,
                    join_date=datetime.date(2025, 3, 15),
                )
            )
        db.flush()

    # 5. Seed Staff Reports if empty
    if db.query(models.StaffReport).count() == 0:
        now = datetime.datetime.utcnow()
        manager_head = user_map["head@erpsystems.id"]
        hr_manager = user_map["hr.manager@erpsystems.id"]
        fin_manager = user_map["fin.manager@erpsystems.id"]

        reports_seed = [
            {
                "author": user_map["finance@erpsystems.id"],
                "dept": dept_map["FIN"].id,
                "module_key": "finance",
                "module_name": "Finance & Accounting",
                "activity_type": "Invoice Keluar",
                "title": "Rekonsiliasi Invoice Klien B2B Batch #114",
                "detail": "Seluruh 12 faktur tagihan klien korporat bulan berjalan telah dicocokkan dengan mutasi rekening BCA.",
                "amount": 185000000,
                "status": "approved",
                "reviewer": fin_manager,
                "review_note": "Sudah sesuai dengan bukti transfer bank. Disetujui untuk arsip audit.",
                "offset_hours": 36,
            },
            {
                "author": user_map["finance@erpsystems.id"],
                "dept": dept_map["FIN"].id,
                "module_key": "finance",
                "module_name": "Finance & Accounting",
                "activity_type": "Faktur Pajak",
                "title": "Pelaporan PPN Masa November",
                "detail": "Draft SPT Masa PPN dan daftar faktur masukan/keluaran siap diverifikasi manager keuangan.",
                "amount": 42500000,
                "status": "submitted",
                "reviewer": None,
                "review_note": None,
                "offset_hours": 5,
            },
            {
                "author": user_map["hr@erpsystems.id"],
                "dept": dept_map["HR"].id,
                "module_key": "hr",
                "module_name": "HR & Payroll",
                "activity_type": "Rekap Absensi & Payroll",
                "title": "Validasi Lembur & Tunjangan Tim Operasional",
                "detail": "Rekap jam lembur 8 karyawan gudang dan 4 kurir ekspedisi telah diverifikasi dengan log absensi.",
                "amount": 18400000,
                "status": "approved",
                "reviewer": hr_manager,
                "review_note": "Approved untuk masuk komponen payroll bulan ini.",
                "offset_hours": 28,
            },
            {
                "author": user_map["hr@erpsystems.id"],
                "dept": dept_map["HR"].id,
                "module_key": "hr",
                "module_name": "HR & Payroll",
                "activity_type": "Rekrutmen",
                "title": "Pengajuan Kontrak Kandidat Backend Engineer",
                "detail": "Kandidat lulus tahap user interview. Menunggu persetujuan penawaran kompensasi.",
                "amount": 15000000,
                "status": "submitted",
                "reviewer": None,
                "review_note": None,
                "offset_hours": 3,
            },
            {
                "author": user_map["ops@erpsystems.id"],
                "dept": dept_map["OPS"].id,
                "module_key": "purchasing",
                "module_name": "Purchasing & Procurement",
                "activity_type": "Purchase Order (PO)",
                "title": "PO-2026-089 Pengadaan Bahan Baku Kemasan",
                "detail": "Pemesanan 5.000 unit karton packaging dari PT Kemas Nusantara dengan termin tempo 30 hari.",
                "amount": 64000000,
                "status": "submitted",
                "reviewer": None,
                "review_note": None,
                "offset_hours": 2,
            },
            {
                "author": user_map["ops@erpsystems.id"],
                "dept": dept_map["OPS"].id,
                "module_key": "inventory",
                "module_name": "Warehouse / Inventory",
                "activity_type": "Stock Opname",
                "title": "Audit Stok Gudang Blok B",
                "detail": "Ditemukan selisih 4 unit SKU-882 saat pengecekan fisik rak B3. Menunggu verifikasi surat jalan.",
                "amount": 3200000,
                "status": "revision",
                "reviewer": manager_head,
                "review_note": "Lampirkan nomor surat jalan keluar terakhir sebelum penyesuaian stok disetujui.",
                "offset_hours": 18,
            },
            {
                "author": user_map["ops@erpsystems.id"],
                "dept": dept_map["OPS"].id,
                "module_key": "logistics",
                "module_name": "Logistics",
                "activity_type": "Surat Jalan",
                "title": "Pengiriman Armada Rute Jabodetabek #SJ-412",
                "detail": "Pengiriman 14 palet barang ke 6 titik distributor utama selesai tepat waktu.",
                "amount": 112000000,
                "status": "approved",
                "reviewer": manager_head,
                "review_note": "POD lengkap diterima.",
                "offset_hours": 48,
            },
            {
                "author": user_map["sales@erpsystems.id"],
                "dept": dept_map["SLS"].id,
                "module_key": "sales",
                "module_name": "Sales & CRM",
                "activity_type": "Sales Order",
                "title": "Kontrak Penjualan Q4 — PT Mitra Niaga",
                "detail": "Closing order 250 paket produk enterprise dengan jadwal pengiriman bertahap 2 termin.",
                "amount": 275000000,
                "status": "submitted",
                "reviewer": None,
                "review_note": None,
                "offset_hours": 1,
            },
            {
                "author": user_map["sales@erpsystems.id"],
                "dept": dept_map["SLS"].id,
                "module_key": "marketing",
                "module_name": "Marketing",
                "activity_type": "Ads Report",
                "title": "Laporan Performa Kampanye B2B November",
                "detail": "Total 48 prospek B2B terkualifikasi masuk ke pipeline sales dengan biaya akuisisi terkendali.",
                "amount": 22000000,
                "status": "approved",
                "reviewer": manager_head,
                "review_note": "Rasio konversi meningkat dibanding bulan lalu. Pertahankan.",
                "offset_hours": 60,
            },
        ]

        for item in reports_seed:
            created = now - datetime.timedelta(hours=item["offset_hours"])
            db.add(
                models.StaffReport(
                    author_id=item["author"].id,
                    department_id=item["dept"],
                    module_key=item["module_key"],
                    module_name=item["module_name"],
                    activity_type=item["activity_type"],
                    title=item["title"],
                    detail=item["detail"],
                    amount=item["amount"],
                    status=item["status"],
                    reviewer_id=item["reviewer"].id if item["reviewer"] else None,
                    review_note=item["review_note"],
                    reviewed_at=created + datetime.timedelta(hours=1) if item["reviewer"] else None,
                    created_at=created,
                    updated_at=created,
                )
            )

    db.commit()
