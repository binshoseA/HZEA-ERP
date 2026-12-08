const STORAGE_KEY = 'erpsystems_dummy_db_v1';

const DEMO_USERS = [
  {
    id: 'u-exec-1',
    full_name: 'Bindu Hosea Marbun',
    email: 'bindu@erpsystems.id',
    initials: 'BM',
    role: 'Chief Executive',
    tier: 'executive',
    access: 'ALL',
    department: 'Executive',
    department_id: 1,
  },
  {
    id: 'u-mgr-head',
    full_name: 'Rendra Wijaya',
    email: 'head@erpsystems.id',
    initials: 'RW',
    role: 'Department Head',
    tier: 'management',
    access: 'HEAD',
    department: 'Operations & Supply Chain',
    department_id: 4,
  },
  {
    id: 'u-mgr-hr',
    full_name: 'Clara Gunawan',
    email: 'hr.manager@erpsystems.id',
    initials: 'CG',
    role: 'HR Manager',
    tier: 'management',
    access: 'HR_ONLY',
    department: 'Human Resources',
    department_id: 2,
  },
  {
    id: 'u-mgr-fin',
    full_name: 'Hendra Kusuma',
    email: 'fin.manager@erpsystems.id',
    initials: 'HK',
    role: 'Finance Manager',
    tier: 'management',
    access: 'FIN_ONLY',
    department: 'Finance & Accounting',
    department_id: 3,
  },
  {
    id: 'u-stf-hr',
    full_name: 'Nadia Kusuma',
    email: 'hr@erpsystems.id',
    initials: 'NK',
    role: 'HR Staff',
    tier: 'staff',
    access: 'HR_ONLY',
    department: 'Human Resources',
    department_id: 2,
  },
  {
    id: 'u-stf-fin',
    full_name: 'Siti Rahmawati',
    email: 'finance@erpsystems.id',
    initials: 'SR',
    role: 'Finance Staff',
    tier: 'staff',
    access: 'FIN_ONLY',
    department: 'Finance & Accounting',
    department_id: 3,
  },
  {
    id: 'u-stf-ops',
    full_name: 'Budi Santoso',
    email: 'ops@erpsystems.id',
    initials: 'BS',
    role: 'Operations Staff',
    tier: 'staff',
    access: 'GENERAL',
    department: 'Operations & Supply Chain',
    department_id: 4,
  },
  {
    id: 'u-stf-sls',
    full_name: 'Dimas Pratama',
    email: 'sales@erpsystems.id',
    initials: 'DP',
    role: 'Sales Staff',
    tier: 'staff',
    access: 'GENERAL',
    department: 'Sales & Marketing',
    department_id: 5,
  },
  {
    id: 'u-it-1',
    full_name: 'Andi Saputra',
    email: 'it@erpsystems.id',
    initials: 'AS',
    role: 'IT Admin',
    tier: 'it',
    access: 'IT_ONLY',
    department: 'Information Technology',
    department_id: 6,
  },
];

function createInitialDb() {
  const now = Date.now();
  const hoursAgo = (h) => new Date(now - h * 3600 * 1000).toISOString();

  return {
    employees: [
      {
        id: 'emp-1',
        full_name: 'Andi Saputra',
        nik: 'EMP-001',
        department_id: 6,
        department_name: 'Information Technology',
        job_title: 'Lead System Engineer',
        employment_status: 'Tetap',
        base_salary: 18500000,
      },
      {
        id: 'emp-2',
        full_name: 'Siti Rahmawati',
        nik: 'EMP-002',
        department_id: 3,
        department_name: 'Finance & Accounting',
        job_title: 'Finance & Tax Specialist',
        employment_status: 'Tetap',
        base_salary: 14500000,
      },
      {
        id: 'emp-3',
        full_name: 'Budi Santoso',
        nik: 'EMP-003',
        department_id: 4,
        department_name: 'Operations & Supply Chain',
        job_title: 'Supply Chain Coordinator',
        employment_status: 'Tetap',
        base_salary: 13200000,
      },
      {
        id: 'emp-4',
        full_name: 'Nadia Kusuma',
        nik: 'EMP-004',
        department_id: 2,
        department_name: 'Human Resources',
        job_title: 'HR Generalist',
        employment_status: 'Tetap',
        base_salary: 12000000,
      },
      {
        id: 'emp-5',
        full_name: 'Dimas Pratama',
        nik: 'EMP-005',
        department_id: 5,
        department_name: 'Sales & Marketing',
        job_title: 'Account Executive',
        employment_status: 'Tetap',
        base_salary: 11800000,
      },
      {
        id: 'emp-6',
        full_name: 'Clara Gunawan',
        nik: 'EMP-006',
        department_id: 2,
        department_name: 'Human Resources',
        job_title: 'HR Manager',
        employment_status: 'Tetap',
        base_salary: 21000000,
      },
      {
        id: 'emp-7',
        full_name: 'Hendra Kusuma',
        nik: 'EMP-007',
        department_id: 3,
        department_name: 'Finance & Accounting',
        job_title: 'Finance Manager',
        employment_status: 'Tetap',
        base_salary: 22500000,
      },
      {
        id: 'emp-8',
        full_name: 'Rendra Wijaya',
        nik: 'EMP-008',
        department_id: 4,
        department_name: 'Operations & Supply Chain',
        job_title: 'Head of Operations',
        employment_status: 'Tetap',
        base_salary: 26000000,
      },
    ],
    reports: [
      {
        id: 'rep-1',
        author_id: 'u-stf-fin',
        author_name: 'Siti Rahmawati',
        author_email: 'finance@erpsystems.id',
        author_role: 'Finance Staff',
        author_tier: 'staff',
        department_id: 3,
        department_name: 'Finance & Accounting',
        module_key: 'finance',
        module_name: 'Finance & Accounting',
        activity_type: 'Invoice Keluar',
        title: 'Rekonsiliasi Invoice Klien B2B Batch #114',
        detail:
          'Seluruh 12 faktur tagihan klien korporat bulan berjalan telah dicocokkan dengan mutasi rekening BCA.',
        amount: 185000000,
        status: 'approved',
        reviewer_name: 'Hendra Kusuma',
        review_note: 'Sudah sesuai dengan bukti transfer bank. Disetujui untuk arsip audit.',
        reviewed_at: hoursAgo(35),
        created_at: hoursAgo(36),
        updated_at: hoursAgo(35),
      },
      {
        id: 'rep-2',
        author_id: 'u-stf-fin',
        author_name: 'Siti Rahmawati',
        author_email: 'finance@erpsystems.id',
        author_role: 'Finance Staff',
        author_tier: 'staff',
        department_id: 3,
        department_name: 'Finance & Accounting',
        module_key: 'finance',
        module_name: 'Finance & Accounting',
        activity_type: 'Faktur Pajak',
        title: 'Pelaporan PPN Masa November',
        detail:
          'Draft SPT Masa PPN dan daftar faktur masukan/keluaran siap diverifikasi manager keuangan.',
        amount: 42500000,
        status: 'submitted',
        reviewer_name: null,
        review_note: null,
        reviewed_at: null,
        created_at: hoursAgo(5),
        updated_at: hoursAgo(5),
      },
      {
        id: 'rep-3',
        author_id: 'u-stf-hr',
        author_name: 'Nadia Kusuma',
        author_email: 'hr@erpsystems.id',
        author_role: 'HR Staff',
        author_tier: 'staff',
        department_id: 2,
        department_name: 'Human Resources',
        module_key: 'hr',
        module_name: 'HR & Payroll',
        activity_type: 'Rekap Absensi & Payroll',
        title: 'Validasi Lembur & Tunjangan Tim Operasional',
        detail:
          'Rekap jam lembur 8 karyawan gudang dan 4 kurir ekspedisi telah diverifikasi dengan log absensi.',
        amount: 18400000,
        status: 'approved',
        reviewer_name: 'Clara Gunawan',
        review_note: 'Approved untuk masuk komponen payroll bulan ini.',
        reviewed_at: hoursAgo(27),
        created_at: hoursAgo(28),
        updated_at: hoursAgo(27),
      },
      {
        id: 'rep-4',
        author_id: 'u-stf-hr',
        author_name: 'Nadia Kusuma',
        author_email: 'hr@erpsystems.id',
        author_role: 'HR Staff',
        author_tier: 'staff',
        department_id: 2,
        department_name: 'Human Resources',
        module_key: 'hr',
        module_name: 'HR & Payroll',
        activity_type: 'Rekrutmen',
        title: 'Pengajuan Kontrak Kandidat Backend Engineer',
        detail:
          'Kandidat lulus tahap user interview. Menunggu persetujuan penawaran kompensasi.',
        amount: 15000000,
        status: 'submitted',
        reviewer_name: null,
        review_note: null,
        reviewed_at: null,
        created_at: hoursAgo(3),
        updated_at: hoursAgo(3),
      },
      {
        id: 'rep-5',
        author_id: 'u-stf-ops',
        author_name: 'Budi Santoso',
        author_email: 'ops@erpsystems.id',
        author_role: 'Operations Staff',
        author_tier: 'staff',
        department_id: 4,
        department_name: 'Operations & Supply Chain',
        module_key: 'purchasing',
        module_name: 'Purchasing & Procurement',
        activity_type: 'Purchase Order (PO)',
        title: 'PO-2026-089 Pengadaan Bahan Baku Kemasan',
        detail:
          'Pemesanan 5.000 unit karton packaging dari PT Kemas Nusantara dengan termin tempo 30 hari.',
        amount: 64000000,
        status: 'submitted',
        reviewer_name: null,
        review_note: null,
        reviewed_at: null,
        created_at: hoursAgo(2),
        updated_at: hoursAgo(2),
      },
      {
        id: 'rep-6',
        author_id: 'u-stf-ops',
        author_name: 'Budi Santoso',
        author_email: 'ops@erpsystems.id',
        author_role: 'Operations Staff',
        author_tier: 'staff',
        department_id: 4,
        department_name: 'Operations & Supply Chain',
        module_key: 'inventory',
        module_name: 'Warehouse / Inventory',
        activity_type: 'Stock Opname',
        title: 'Audit Stok Gudang Blok B',
        detail:
          'Ditemukan selisih 4 unit SKU-882 saat pengecekan fisik rak B3. Menunggu verifikasi surat jalan.',
        amount: 3200000,
        status: 'revision',
        reviewer_name: 'Rendra Wijaya',
        review_note:
          'Lampirkan nomor surat jalan keluar terakhir sebelum penyesuaian stok disetujui.',
        reviewed_at: hoursAgo(17),
        created_at: hoursAgo(18),
        updated_at: hoursAgo(17),
      },
      {
        id: 'rep-7',
        author_id: 'u-stf-ops',
        author_name: 'Budi Santoso',
        author_email: 'ops@erpsystems.id',
        author_role: 'Operations Staff',
        author_tier: 'staff',
        department_id: 4,
        department_name: 'Operations & Supply Chain',
        module_key: 'logistics',
        module_name: 'Logistics',
        activity_type: 'Surat Jalan',
        title: 'Pengiriman Armada Rute Jabodetabek #SJ-412',
        detail:
          'Pengiriman 14 palet barang ke 6 titik distributor utama selesai tepat waktu.',
        amount: 112000000,
        status: 'approved',
        reviewer_name: 'Rendra Wijaya',
        review_note: 'POD lengkap diterima.',
        reviewed_at: hoursAgo(47),
        created_at: hoursAgo(48),
        updated_at: hoursAgo(47),
      },
      {
        id: 'rep-8',
        author_id: 'u-stf-sls',
        author_name: 'Dimas Pratama',
        author_email: 'sales@erpsystems.id',
        author_role: 'Sales Staff',
        author_tier: 'staff',
        department_id: 5,
        department_name: 'Sales & Marketing',
        module_key: 'sales',
        module_name: 'Sales & CRM',
        activity_type: 'Sales Order',
        title: 'Kontrak Penjualan Q4 — PT Mitra Niaga',
        detail:
          'Closing order 250 paket produk enterprise dengan jadwal pengiriman bertahap 2 termin.',
        amount: 275000000,
        status: 'submitted',
        reviewer_name: null,
        review_note: null,
        reviewed_at: null,
        created_at: hoursAgo(1),
        updated_at: hoursAgo(1),
      },
      {
        id: 'rep-9',
        author_id: 'u-stf-sls',
        author_name: 'Dimas Pratama',
        author_email: 'sales@erpsystems.id',
        author_role: 'Sales Staff',
        author_tier: 'staff',
        department_id: 5,
        department_name: 'Sales & Marketing',
        module_key: 'marketing',
        module_name: 'Marketing',
        activity_type: 'Ads Report',
        title: 'Laporan Performa Kampanye B2B November',
        detail:
          'Total 48 prospek B2B terkualifikasi masuk ke pipeline sales dengan biaya akuisisi terkendali.',
        amount: 22000000,
        status: 'approved',
        reviewer_name: 'Rendra Wijaya',
        review_note: 'Rasio konversi meningkat dibanding bulan lalu. Pertahankan.',
        reviewed_at: hoursAgo(59),
        created_at: hoursAgo(60),
        updated_at: hoursAgo(59),
      },
    ],
  };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage parse failure
  }
  const seeded = createInitialDb();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function getMockUserFromToken(token) {
  if (!token || !token.startsWith('mock-token:')) {
    throw new Error('Sesi tidak valid. Silakan login kembali.');
  }
  const userId = token.slice('mock-token:'.length);
  const found = DEMO_USERS.find((u) => u.id === userId);
  if (!found) {
    throw new Error('Pengguna tidak ditemukan.');
  }
  return found;
}

function filterVisibleReports(reports, user) {
  if (user.tier === 'executive' || user.access === 'HEAD') {
    return reports;
  }
  if (user.tier === 'management') {
    return reports.filter((r) => r.department_id === user.department_id);
  }
  return reports.filter((r) => r.author_id === user.id);
}

export const mockApi = {
  login: async (email, password) => {
    const normalized = email.trim().toLowerCase();
    const user = DEMO_USERS.find((u) => u.email.toLowerCase() === normalized);
    if (!user || !password) {
      throw new Error('Email atau kata sandi salah. Gunakan salah satu Akun Demo.');
    }
    return {
      access_token: `mock-token:${user.id}`,
      token_type: 'bearer',
      user,
    };
  },

  getMe: async (token) => {
    return getMockUserFromToken(token);
  },

  getDashboardSummary: async (token) => {
    const user = getMockUserFromToken(token);
    const db = loadDb();
    const visible = filterVisibleReports(db.reports, user);

    const deptMap = {};
    visible.forEach((rep) => {
      const name = rep.department_name || 'Umum';
      if (!deptMap[name]) {
        deptMap[name] = {
          department: name,
          total: 0,
          submitted: 0,
          approved: 0,
          revision: 0,
          amount: 0,
        };
      }
      deptMap[name].total += 1;
      deptMap[name][rep.status] = (deptMap[name][rep.status] || 0) + 1;
      deptMap[name].amount += Number(rep.amount || 0);
    });

    return {
      metrics: {
        total_reported_value: visible.reduce((s, r) => s + Number(r.amount || 0), 0),
        total_payroll: db.employees.reduce((s, e) => s + Number(e.base_salary || 0), 0),
        total_employees: db.employees.length,
        total_reports: visible.length,
        pending_reports: visible.filter((r) => r.status === 'submitted').length,
        approved_reports: visible.filter((r) => r.status === 'approved').length,
        revision_reports: visible.filter((r) => r.status === 'revision').length,
      },
      division_summary: Object.values(deptMap),
      recent_reports: visible.slice(0, 6),
    };
  },

  getEmployees: async (token) => {
    getMockUserFromToken(token);
    return loadDb().employees;
  },

  createEmployee: async (token, payload) => {
    getMockUserFromToken(token);
    const db = loadDb();
    if (db.employees.some((e) => e.nik.toLowerCase() === payload.nik.trim().toLowerCase())) {
      throw new Error(`NIK ${payload.nik} sudah terdaftar.`);
    }
    const newEmp = {
      id: `emp-${Date.now()}`,
      full_name: payload.full_name.trim(),
      nik: payload.nik.trim(),
      department_id: 1,
      department_name: payload.department_name || 'Umum',
      job_title: payload.job_title.trim(),
      employment_status: payload.employment_status || 'Tetap',
      base_salary: Number(payload.base_salary || 0),
    };
    db.employees.unshift(newEmp);
    saveDb(db);
    return newEmp;
  },

  deleteEmployee: async (token, id) => {
    getMockUserFromToken(token);
    const db = loadDb();
    db.employees = db.employees.filter((e) => e.id !== id);
    saveDb(db);
    return null;
  },

  getReports: async (token, params = {}) => {
    const user = getMockUserFromToken(token);
    const db = loadDb();
    let list = filterVisibleReports(db.reports, user);

    if (params.module_key) {
      list = list.filter((r) => r.module_key === params.module_key);
    }
    if (params.status && params.status !== 'all') {
      list = list.filter((r) => r.status === params.status);
    }
    if (params.author_id) {
      list = list.filter((r) => r.author_id === params.author_id);
    }
    if (params.q) {
      const q = params.q.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.detail.toLowerCase().includes(q) ||
          r.activity_type.toLowerCase().includes(q)
      );
    }
    return [...list].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  getStaffStats: async (token) => {
    const user = getMockUserFromToken(token);
    const db = loadDb();
    let staffList = DEMO_USERS.filter((u) => u.tier === 'staff');
    if (user.tier === 'management' && user.access !== 'HEAD') {
      staffList = staffList.filter((s) => s.department_id === user.department_id);
    }

    return staffList.map((st) => {
      const reps = db.reports.filter((r) => r.author_id === st.id);
      return {
        staff_id: st.id,
        staff_name: st.full_name,
        staff_email: st.email,
        department_name: st.department,
        role_name: st.role,
        total_reports: reps.length,
        submitted_count: reps.filter((r) => r.status === 'submitted').length,
        approved_count: reps.filter((r) => r.status === 'approved').length,
        revision_count: reps.filter((r) => r.status === 'revision').length,
        total_amount: reps.reduce((s, r) => s + Number(r.amount || 0), 0),
        last_report_at: reps[0]?.created_at || null,
      };
    });
  },

  createReport: async (token, payload) => {
    const user = getMockUserFromToken(token);
    const db = loadDb();
    const nowIso = new Date().toISOString();
    const newRep = {
      id: `rep-${Date.now()}`,
      author_id: user.id,
      author_name: user.full_name,
      author_email: user.email,
      author_role: user.role,
      author_tier: user.tier,
      department_id: user.department_id,
      department_name: user.department,
      module_key: payload.module_key,
      module_name: payload.module_name,
      activity_type: payload.activity_type,
      title: payload.title.trim(),
      detail: payload.detail.trim(),
      amount: Number(payload.amount || 0),
      status: 'submitted',
      reviewer_name: null,
      review_note: null,
      reviewed_at: null,
      created_at: nowIso,
      updated_at: nowIso,
    };
    db.reports.unshift(newRep);
    saveDb(db);
    return newRep;
  },

  updateReport: async (token, id, payload) => {
    const user = getMockUserFromToken(token);
    const db = loadDb();
    const rep = db.reports.find((r) => r.id === id);
    if (!rep) throw new Error('Laporan tidak ditemukan.');
    if (rep.author_id !== user.id && user.tier !== 'executive') {
      throw new Error('Tidak memiliki izin mengedit laporan ini.');
    }
    if (payload.activity_type !== undefined) rep.activity_type = payload.activity_type;
    if (payload.title !== undefined) rep.title = payload.title.trim();
    if (payload.detail !== undefined) rep.detail = payload.detail.trim();
    if (payload.amount !== undefined) rep.amount = Number(payload.amount || 0);
    if (rep.status === 'revision' && rep.author_id === user.id) {
      rep.status = 'submitted';
    }
    rep.updated_at = new Date().toISOString();
    saveDb(db);
    return rep;
  },

  reviewReport: async (token, id, payload) => {
    const user = getMockUserFromToken(token);
    const db = loadDb();
    const rep = db.reports.find((r) => r.id === id);
    if (!rep) throw new Error('Laporan tidak ditemukan.');
    rep.status = payload.status;
    rep.review_note = payload.review_note?.trim() || null;
    rep.reviewer_name = user.full_name;
    rep.reviewed_at = new Date().toISOString();
    rep.updated_at = new Date().toISOString();
    saveDb(db);
    return rep;
  },

  deleteReport: async (token, id) => {
    getMockUserFromToken(token);
    const db = loadDb();
    db.reports = db.reports.filter((r) => r.id !== id);
    saveDb(db);
    return null;
  },

  resetDummyDb: () => {
    const fresh = createInitialDb();
    saveDb(fresh);
  },
};
