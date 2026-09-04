from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, schemas
from database import engine, SessionLocal
from ml_engine import generate_hr_insights

# Ini buat mastiin tabel terhubung dengan model
models.Base.metadata.create_all(bind=engine)

# Inisialisasi Aplikasi
app = FastAPI(title="Sistem ERP Kantor API")
# Buka gerbang biar Frontend bisa ngambil data
app.add_middleware(
    CORSMiddleware,
    allow_origins=["hzea-erp.vercel.app"],  # Mengizinkan semua alamat web untuk narik data
    allow_credentials=True,
    allow_methods=["*"],  # Mengizinkan fitur GET, POST, PUT, DELETE
    allow_headers=["*"],
)

# Fungsi untuk membuka dan menutup koneksi database setiap kali ada request
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Endpoint 1: Halaman Depan (Cek Server Status)
@app.get("/")
def read_root():
    return {"status": "Sukses", "pesan": "Backend ERP Kantor udah nyala, Bos!"}

# Endpoint 2: Narik Data Karyawan!
@app.get("/employees")
def get_all_employees(db: Session = Depends(get_db)):
    # Perintah Python SELECT * FROM employees;
    karyawan = db.query(models.Employee).all()
    return karyawan

# Endpoint 3: Nambah Karyawan Baru (POST)
@app.post("/employees")
def create_employee(emp: schemas.EmployeeCreate, db: Session = Depends(get_db)):
    # Bikin objek karyawan baru berdasarkan data dari frontend
    karyawan_baru = models.Employee(
        user_id=emp.user_id,
        full_name=emp.full_name,
        nik=emp.nik,
        department_id=emp.department_id,
        job_title=emp.job_title,
        base_salary=emp.base_salary
    )
    
    # Masukin ke database dan simpan permanen
    db.add(karyawan_baru)
    db.commit()
    db.refresh(karyawan_baru)
    
    return {"pesan": "Karyawan sukses ditambahkan!", "data": karyawan_baru}

@app.get("/api/insights")
def get_ai_insights(db: Session = Depends(get_db)):
    return generate_hr_insights(db)