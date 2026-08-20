import uuid
import random
from faker import Faker
from database import SessionLocal
import models

fake = Faker('id_ID')

def seed_data():
    db = SessionLocal()
    
    # 1. OTOMATIS BIKIN DATA DEPARTEMEN JULUAN JIKA KOSONG
    dept_count = db.query(models.Department).count()
    if dept_count == 0:
        print("Tabel departemen kosong, membuat departemen default...")
        dept_names = ["Engineering", "Human Resources", "Finance", "Marketing", "Operations"]
        for name in dept_names:
            dept = models.Department(name=name)
            db.add(dept)
        db.commit()

    # Ambil daftar ID departemen yang valid dari database
    departments = db.query(models.Department).all()
    dept_ids = [d.id for d in departments]

    # 2. Cek apakah karyawan sudah disuntik sebelumnya
    count = db.query(models.Employee).count()
    if count > 10:
        print(f"Udah ada {count} data karyawan di database, bos!")
        db.close()
        return
        
    print("Memulai proses injeksi 50 data karyawan dummy...")
    
    jabatan_list = [
        'Software Engineer', 'Network Engineer', 'Cloud Engineer', 
        'UI/UX Designer', 'Product Manager', 'Data Analyst', 
        'DevOps Engineer', 'System Administrator'
    ]
    
    for _ in range(50):
        new_user_id = uuid.uuid4()
        
        # Buat User baru
        new_user = models.User(
            id=new_user_id,
            email=fake.unique.email(),
            password_hash="dummy_hashed_password_123",
            is_active=True
        )
        db.add(new_user)
        db.flush() 

        # Ambil ID departemen secara aman dari database yang ada
        safe_dept_id = random.choice(dept_ids) if dept_ids else 1

        # Buat Employee yang terikat ke User dan Department yang valid
        emp = models.Employee(
            user_id=new_user_id,
            full_name=fake.name(),
            nik=str(fake.random_number(digits=16, fix_len=True)),
            department_id=safe_dept_id, 
            job_title=random.choice(jabatan_list),
            base_salary=float(random.randrange(8000000, 25000000, 500000))
        )
        db.add(emp)
    
    db.commit()
    db.close()
    print("BOOM! 🔥 50 Data Karyawan & Departemen sukses menembus PostgreSQL!")

if __name__ == "__main__":
    seed_data()