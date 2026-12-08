export const formatRupiah = (number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(number) || 0);

export const TIER_LABELS = {
  executive: 'Eksekutif',
  management: 'Manajemen',
  staff: 'Staff',
  it: 'IT Admin',
};

export const REPORT_STATUS_META = {
  submitted: {
    label: 'Menunggu Review',
    light: 'bg-amber-50 text-amber-700 border-amber-200',
    dark: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  approved: {
    label: 'Disetujui',
    light: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dark: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  revision: {
    label: 'Perlu Revisi',
    light: 'bg-rose-50 text-rose-700 border-rose-200',
    dark: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
};

export const NAV_ITEMS = [
  {
    path: '/',
    label: 'Dashboard Utama',
    shortLabel: 'Dashboard',
    group: 'Utama',
    iconKey: 'dashboard',
    description: 'Ringkasan metrik keuangan, SDM, dan laporan terbaru.',
    access: ['ALL', 'HEAD', 'HR_ONLY', 'FIN_ONLY', 'GENERAL', 'IT_ONLY'],
  },
  {
    path: '/reports-monitor',
    label: 'Monitoring Laporan Staff',
    shortLabel: 'Monitoring Staff',
    group: 'Utama',
    iconKey: 'reporting',
    description: 'Pantau, tinjau, dan setujui laporan dari setiap staff secara tersinkronisasi.',
    access: ['ALL', 'HEAD', 'HR_ONLY', 'FIN_ONLY'],
    tiers: ['executive', 'management'],
  },
  {
    path: '/my-reports',
    label: 'Laporan Saya',
    shortLabel: 'Laporan Saya',
    group: 'Utama',
    iconKey: 'reporting',
    description: 'Kirim laporan divisi dan pantau status persetujuan manajemen.',
    access: ['HR_ONLY', 'FIN_ONLY', 'GENERAL'],
    tiers: ['staff'],
  },
  {
    path: '/hr',
    label: 'HR & Payroll',
    shortLabel: 'HR & Payroll',
    group: 'SDM & Keuangan',
    iconKey: 'hr',
    description: 'Direktori karyawan, struktur departemen, dan nominal gaji pokok.',
    access: ['ALL', 'HEAD', 'HR_ONLY'],
    moduleKey: 'hr',
  },
  {
    path: '/finance',
    label: 'Finance & Accounting',
    shortLabel: 'Finance',
    group: 'SDM & Keuangan',
    iconKey: 'finance',
    description: 'Manajemen faktur, kas operasional, dan pelaporan pajak.',
    access: ['ALL', 'HEAD', 'FIN_ONLY'],
    moduleKey: 'finance',
  },
  {
    path: '/purchasing',
    label: 'Purchasing',
    shortLabel: 'Purchasing',
    group: 'Operasional',
    iconKey: 'purchasing',
    description: 'Pengadaan barang, purchase order, dan manajemen vendor.',
    access: ['ALL', 'HEAD', 'GENERAL'],
    moduleKey: 'purchasing',
  },
  {
    path: '/inventory',
    label: 'Warehouse / Inventory',
    shortLabel: 'Inventory',
    group: 'Operasional',
    iconKey: 'inventory',
    description: 'Kontrol stok gudang, barang masuk, dan barang keluar.',
    access: ['ALL', 'HEAD', 'GENERAL'],
    moduleKey: 'inventory',
  },
  {
    path: '/manufacturing',
    label: 'Production',
    shortLabel: 'Production',
    group: 'Operasional',
    iconKey: 'mfg',
    description: 'Jadwal produksi, kontrol kualitas (QC), dan efisiensi.',
    access: ['ALL', 'HEAD', 'GENERAL'],
    moduleKey: 'manufacturing',
  },
  {
    path: '/logistics',
    label: 'Logistics',
    shortLabel: 'Logistics',
    group: 'Operasional',
    iconKey: 'logistics',
    description: 'Pengiriman armada, surat jalan, dan bukti serah terima.',
    access: ['ALL', 'HEAD', 'GENERAL'],
    moduleKey: 'logistics',
  },
  {
    path: '/sales',
    label: 'Sales & CRM',
    shortLabel: 'Sales & CRM',
    group: 'Penjualan & Pemasaran',
    iconKey: 'sales',
    description: 'Pesanan penjualan, data pelanggan, dan tindak lanjut.',
    access: ['ALL', 'HEAD', 'GENERAL'],
    moduleKey: 'sales',
  },
  {
    path: '/marketing',
    label: 'Marketing',
    shortLabel: 'Marketing',
    group: 'Penjualan & Pemasaran',
    iconKey: 'marketing',
    description: 'Kampanye pemasaran, promo, dan performa iklan.',
    access: ['ALL', 'HEAD', 'GENERAL'],
    moduleKey: 'marketing',
  },
  {
    path: '/it-db',
    label: 'Database Control',
    shortLabel: 'Database',
    group: 'Infrastruktur IT',
    iconKey: 'it',
    description: 'Manajemen backup database dan audit log kueri.',
    access: ['ALL', 'IT_ONLY'],
    moduleKey: 'it-db',
  },
  {
    path: '/it-server',
    label: 'Server & Security',
    shortLabel: 'Server & Security',
    group: 'Infrastruktur IT',
    iconKey: 'shield',
    description: 'Pengaturan firewall, monitoring port, dan keamanan.',
    access: ['ALL', 'IT_ONLY'],
    moduleKey: 'it-server',
  },
];

export function filterAllowedNavItems(user) {
  if (!user) return [];
  return NAV_ITEMS.filter((item) => {
    const matchAccess = item.access.includes(user.access);
    const matchTier = !item.tiers || item.tiers.includes(user.tier);
    return matchAccess && matchTier;
  });
}

export const DEMO_ACCOUNTS = [
  { label: 'Eksekutif', email: 'bindu@erpsystems.id', tier: 'executive' },
  { label: 'Dept. Head', email: 'head@erpsystems.id', tier: 'management' },
  { label: 'HR Manager', email: 'hr.manager@erpsystems.id', tier: 'management' },
  { label: 'Fin Manager', email: 'fin.manager@erpsystems.id', tier: 'management' },
  { label: 'HR Staff', email: 'hr@erpsystems.id', tier: 'staff' },
  { label: 'Fin Staff', email: 'finance@erpsystems.id', tier: 'staff' },
  { label: 'Ops Staff', email: 'ops@erpsystems.id', tier: 'staff' },
  { label: 'Sales Staff', email: 'sales@erpsystems.id', tier: 'staff' },
  { label: 'IT Admin', email: 'it@erpsystems.id', tier: 'it' },
];
