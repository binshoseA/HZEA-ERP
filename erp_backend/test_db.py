from app.config import settings
from app.database import Base, SessionLocal, check_database_connection, engine
from app import models
from app.seed import seed_initial_data


def main():
    print(f"Database provider : {settings.db_provider}")
    print("Menguji koneksi database...")
    check_database_connection()
    print("Koneksi berhasil!")

    print("Memastikan tabel tersedia...")
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        print("Menjalankan seed data awal...")
        seed_initial_data(db)
        users_count = db.query(models.User).count()
        emp_count = db.query(models.Employee).count()
        rep_count = db.query(models.StaffReport).count()
        print(
            f"Siap! Users: {users_count}, Employees: {emp_count}, StaffReports: {rep_count}"
        )
    finally:
        db.close()


if __name__ == "__main__":
    main()
