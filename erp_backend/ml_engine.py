import pandas as pd
from sqlalchemy.orm import Session
import models

def generate_hr_insights(db: Session):
    # 1. Tarik data employee dari database PostgreSQL
    employees = db.query(models.Employee).all()
    if not employees:
        return {
            "total_payroll": 0,
            "avg_salary": 0,
            "prediction_next_month": 0,
            "recommendation": "Belum ada data untuk dianalisis oleh AI."
        }
    
    # 2. Masukkan ke Pandas DataFrame untuk simulasi Data Science / ML
    data = [{
        "full_name": e.full_name,
        "base_salary": e.base_salary,
        "job_title": e.job_title
    } for e in employees]
    
    df = pd.DataFrame(data)
    
    total_payroll = df["base_salary"].sum()
    avg_salary = df["base_salary"].mean()
    
    # 3. Simulasi Predictive Analytics (Proyeksi beban gaji bulan depan dengan faktor tren 5%)
    prediction_next_month = total_payroll * 1.05
    
    # 4. Cari anomali atau data tertinggi untuk bahan rekomendasi
    highest_earner = df.loc[df["base_salary"].idxmax()]
    
    # 5. Susun kalimat Insight pintar ala AI
    recommendation = (
        f"Analisis AI mendeteksi total pengeluaran gaji saat ini sebesar Rp {total_payroll:,.0f}. "
        f"Proyeksi bulan depan diperkirakan naik menjadi Rp {prediction_next_month:,.0f} akibat ekspansi tim. "
        f"Gaji tertinggi saat ini tercatat pada {highest_earner['full_name']} ({highest_earner['job_title']}). "
        f"Rekomendasi: Lakukan optimalisasi anggaran departemen untuk menjaga kestabilan *cash flow*."
    )
    
    return {
        "total_payroll": float(total_payroll),
        "avg_salary": float(avg_salary),
        "prediction_next_month": float(prediction_next_month),
        "recommendation": recommendation
    }