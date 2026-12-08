-- ============================================================================
-- ERPsystems Schema for Supabase (PostgreSQL)
-- Jalankan di Supabase -> SQL Editor jika ingin membuat/mereset tabel manual.
-- Catatan: Backend FastAPI juga otomatis menjalankan create_all & seed saat startup.
-- ============================================================================

-- Jika sebelumnya ada tabel versi lama yang strukturnya berbeda,
-- uncomment baris DROP di bawah ini untuk reset bersih:
-- DROP TABLE IF EXISTS staff_reports CASCADE;
-- DROP TABLE IF EXISTS employees CASCADE;
-- DROP TABLE IF EXISTS users CASCADE;
-- DROP TABLE IF EXISTS departments CASCADE;
-- DROP TABLE IF EXISTS roles CASCADE;

CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    tier VARCHAR(30) NOT NULL DEFAULT 'staff'
);

CREATE TABLE IF NOT EXISTS departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role_id INTEGER REFERENCES roles(id),
    department_id INTEGER REFERENCES departments(id),
    tier VARCHAR(30) NOT NULL DEFAULT 'staff',
    access_scope VARCHAR(30) NOT NULL DEFAULT 'GENERAL',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ix_users_email ON users(email);

CREATE TABLE IF NOT EXISTS employees (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
    full_name VARCHAR(150) NOT NULL,
    nik VARCHAR(30) UNIQUE NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    job_title VARCHAR(100) NOT NULL,
    employment_status VARCHAR(30) DEFAULT 'Tetap',
    join_date DATE DEFAULT CURRENT_DATE,
    base_salary DOUBLE PRECISION DEFAULT 0.0
);

CREATE TABLE IF NOT EXISTS staff_reports (
    id VARCHAR(36) PRIMARY KEY,
    author_id VARCHAR(36) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    department_id INTEGER REFERENCES departments(id),
    module_key VARCHAR(50) NOT NULL,
    module_name VARCHAR(100) NOT NULL,
    activity_type VARCHAR(100) NOT NULL,
    title VARCHAR(180) NOT NULL,
    detail TEXT NOT NULL,
    amount DOUBLE PRECISION DEFAULT 0.0,
    status VARCHAR(30) NOT NULL DEFAULT 'submitted',
    reviewer_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
    review_note TEXT,
    reviewed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ix_staff_reports_author_id ON staff_reports(author_id);
CREATE INDEX IF NOT EXISTS ix_staff_reports_department_id ON staff_reports(department_id);
CREATE INDEX IF NOT EXISTS ix_staff_reports_module_key ON staff_reports(module_key);
CREATE INDEX IF NOT EXISTS ix_staff_reports_status ON staff_reports(status);
CREATE INDEX IF NOT EXISTS ix_staff_reports_created_at ON staff_reports(created_at);
