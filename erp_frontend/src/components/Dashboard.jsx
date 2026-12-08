import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from './PageTransition';
import { api } from '../services/api';
import { formatRupiah, REPORT_STATUS_META, TIER_LABELS } from '../utils/erpConfig';
import {
  IconArrowUpRight,
  IconFinance,
  IconHR,
  IconIT,
  IconReporting,
  IconShield,
  ModuleIcon,
} from './Icons';

const IT_LOGS = [
  { time: '20:42 WIB', event: 'Backup database selesai otomatis', level: 'Sukses' },
  { time: '19:15 WIB', event: 'Firewall rule #42 diperbarui oleh sistem', level: 'Info' },
  { time: '17:03 WIB', event: 'Pemeriksaan kebijakan akses RBAC lolos', level: 'Sukses' },
  { time: '14:28 WIB', event: 'Lonjakan request API tertahan rate limiter', level: 'Peringatan' },
];

export default function Dashboard({ darkMode, user, allowedNavItems }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSummary = useCallback(async () => {
    try {
      const data = await api.getDashboardSummary();
      setSummary(data);
    } catch {
      // Keep previous summary on transient poll error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    api
      .getDashboardSummary()
      .then((data) => {
        if (!cancelled) setSummary(data);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    const interval = setInterval(fetchSummary, 12000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [fetchSummary]);

  const todayFormatted = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const quickModules = allowedNavItems.filter((item) => item.path !== '/').slice(0, 6);
  const isReviewer = user.tier === 'executive' || user.tier === 'management';
  const primaryActionPath = isReviewer
    ? '/reports-monitor'
    : user.tier === 'staff'
      ? '/my-reports'
      : quickModules[0]?.path;
  const primaryActionLabel = isReviewer
    ? 'Buka Monitoring Staff'
    : user.tier === 'staff'
      ? 'Buka Laporan Saya'
      : `Buka ${quickModules[0]?.shortLabel || 'Menu'}`;

  const cardSurface = darkMode
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200 shadow-soft';

  const metrics = summary?.metrics || {
    total_reported_value: 0,
    total_payroll: 0,
    total_employees: 0,
    total_reports: 0,
    pending_reports: 0,
    approved_reports: 0,
    revision_reports: 0,
  };

  const kpiCards = [
    {
      label: 'Total Nilai Laporan',
      value: formatRupiah(metrics.total_reported_value),
      delta: `${metrics.total_reports} laporan`,
      sub: 'akumulasi laporan divisi',
      icon: <IconFinance className="w-5 h-5" />,
      iconBg: darkMode ? 'bg-blue-500/15 text-blue-400' : 'bg-blue-50 text-blue-600',
      pill: darkMode ? 'bg-blue-500/15 text-blue-300' : 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Total Beban Payroll',
      value: formatRupiah(metrics.total_payroll),
      delta: `${metrics.total_employees} karyawan`,
      sub: 'data karyawan aktif',
      icon: <IconHR className="w-5 h-5" />,
      iconBg: darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700',
      pill: darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600',
    },
    {
      label: 'Menunggu Review',
      value: `${metrics.pending_reports} Laporan`,
      delta: `${metrics.revision_reports} revisi`,
      sub: isReviewer ? 'perlu persetujuan manajemen' : 'menunggu persetujuan',
      icon: <IconReporting className="w-5 h-5" />,
      iconBg: darkMode ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-50 text-amber-600',
      pill: darkMode ? 'bg-amber-500/15 text-amber-300' : 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Laporan Disetujui',
      value: `${metrics.approved_reports} Selesai`,
      delta: 'Tersinkron',
      sub: 'tercatat di server pusat',
      icon: <IconShield className="w-5 h-5" />,
      iconBg: darkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-50 text-emerald-600',
      pill: darkMode ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-50 text-emerald-700',
    },
  ];

  const itCards = [
    {
      label: 'Server Status',
      value: 'Online',
      sub: 'Backend API terhubung & sinkron',
      badge: 'Sehat',
      icon: <IconIT className="w-5 h-5" />,
      color: 'text-emerald-500',
    },
    {
      label: 'Total Laporan Tercatat',
      value: `${metrics.total_reports} Entri`,
      sub: `${metrics.pending_reports} menunggu review`,
      badge: 'Aktif',
      icon: <IconReporting className="w-5 h-5" />,
      color: 'text-blue-500',
    },
    {
      label: 'Keamanan & RBAC',
      value: 'Terlindungi',
      sub: 'Autentikasi token & tingkatan aktif',
      badge: 'Aman',
      icon: <IconShield className="w-5 h-5" />,
      color: 'text-slate-500',
    },
  ];

  const divisionSummary = summary?.division_summary || [];
  const recentReports = summary?.recent_reports || [];

  return (
    <PageTransition>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div
          className={`rounded-2xl border p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${cardSurface}`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                  darkMode ? 'bg-blue-500/15 text-blue-300' : 'bg-blue-50 text-blue-700'
                }`}
              >
                {user.role} • {TIER_LABELS[user.tier] || user.tier}
              </span>
              <span className="text-xs text-slate-400">{todayFormatted}</span>
            </div>
            <h2
              className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Halo, {user.full_name}
            </h2>
            <p className={`text-sm mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {user.tier === 'executive'
                ? 'Menampilkan ringkasan seluruh divisi dan laporan dari tiap staff secara tersinkronisasi.'
                : user.tier === 'management'
                  ? `Menampilkan laporan staff dan metrik operasional untuk divisi ${user.department}.`
                  : `Menampilkan ringkasan pekerjaan dan status laporan Anda di divisi ${user.department}.`}
            </p>
          </div>

          {primaryActionPath && (
            <Link
              to={primaryActionPath}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition self-start md:self-auto"
            >
              <span>{primaryActionLabel}</span>
              <IconArrowUpRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Role-specific KPI section */}
        {user.access !== 'IT_ONLY' ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {kpiCards.map((card) => (
                <div
                  key={card.label}
                  className={`rounded-2xl border p-5 transition-colors ${cardSurface}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconBg}`}
                    >
                      {card.icon}
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${card.pill}`}>
                      {card.delta}
                    </span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-4">
                    {card.label}
                  </p>
                  <p
                    className={`text-xl font-extrabold mt-1 tabular-nums ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {loading ? '...' : card.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{card.sub}</p>
                </div>
              ))}
            </div>

            {/* Recent Synced Reports + Division Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Recent Reports */}
              <div className={`lg:col-span-8 rounded-2xl border p-6 ${cardSurface}`}>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <h3
                      className={`text-base font-bold ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {isReviewer ? 'Laporan Staff Terbaru' : 'Laporan Saya Terbaru'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Otomatis tersinkronisasi dari database backend
                    </p>
                  </div>

                  <Link
                    to={isReviewer ? '/reports-monitor' : '/my-reports'}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Lihat semua →
                  </Link>
                </div>

                {recentReports.length === 0 ? (
                  <p className="text-sm text-slate-400 py-8 text-center">
                    {loading ? 'Memuat laporan...' : 'Belum ada laporan tercatat.'}
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {recentReports.map((rep) => {
                      const meta = REPORT_STATUS_META[rep.status] || REPORT_STATUS_META.submitted;
                      return (
                        <div
                          key={rep.id}
                          className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                            darkMode
                              ? 'bg-slate-950/60 border-slate-800'
                              : 'bg-slate-50 border-slate-200/70'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`text-xs font-bold ${
                                  darkMode ? 'text-white' : 'text-slate-900'
                                }`}
                              >
                                {rep.title}
                              </span>
                              <span className="text-[11px] text-slate-400">
                                • {rep.module_name}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5 truncate">
                              Oleh <span className="font-semibold">{rep.author_name}</span> ({rep.department_name})
                              {rep.amount > 0 ? ` • ${formatRupiah(rep.amount)}` : ''}
                            </p>
                          </div>

                          <span
                            className={`self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap ${
                              darkMode ? meta.dark : meta.light
                            }`}
                          >
                            {meta.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Division Breakdown */}
              <div className={`lg:col-span-4 rounded-2xl border p-6 ${cardSurface}`}>
                <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Rekap Per Divisi
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Status laporan berdasarkan departemen
                </p>

                <div className="mt-5 space-y-3">
                  {divisionSummary.length === 0 && (
                    <p className="text-xs text-slate-400 py-6 text-center">
                      Belum ada aktivitas divisi.
                    </p>
                  )}
                  {divisionSummary.map((item) => (
                    <div
                      key={item.department}
                      className={`p-3 rounded-xl border ${
                        darkMode
                          ? 'bg-slate-950/60 border-slate-800'
                          : 'bg-slate-50 border-slate-200/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-xs font-bold truncate ${
                            darkMode ? 'text-slate-200' : 'text-slate-800'
                          }`}
                        >
                          {item.department}
                        </p>
                        <span className="text-xs font-bold tabular-nums text-blue-600 dark:text-blue-400">
                          {item.total} lap.
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5 text-[11px] font-medium">
                        <span className="text-amber-500">{item.submitted} review</span>
                        <span className="text-emerald-500">{item.approved} disetujui</span>
                        {item.revision > 0 && (
                          <span className="text-rose-500">{item.revision} revisi</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          /* IT_ONLY View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {itCards.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border p-5 flex items-center justify-between ${cardSurface}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        darkMode ? 'bg-slate-800' : 'bg-slate-100'
                      } ${item.color}`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p
                        className={`text-xl font-extrabold mt-0.5 tabular-nums ${
                          darkMode ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {item.value}
                      </p>
                      <p className="text-xs text-slate-400">{item.sub}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      darkMode ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>

            <div className={`lg:col-span-5 rounded-2xl border p-6 ${cardSurface}`}>
              <h3 className={`text-base font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Log Keamanan &amp; Infrastruktur Terbaru
              </h3>
              <div className="space-y-3">
                {IT_LOGS.map((log, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border ${
                      darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200/60'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono text-slate-400">{log.time}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md font-semibold text-[10px] ${
                          log.level === 'Peringatan'
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                        }`}
                      >
                        {log.level}
                      </span>
                    </div>
                    <p className={`text-xs font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                      {log.event}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick Menu Access */}
        {quickModules.length > 0 && (
          <div>
            <h3
              className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                darkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Akses Cepat Menu Divisi
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {quickModules.map((mod) => (
                <Link
                  key={mod.path}
                  to={mod.path}
                  className={`group rounded-xl border p-4 flex items-center gap-3.5 transition-colors ${cardSurface} ${
                    darkMode ? 'hover:border-blue-500/50' : 'hover:border-blue-300'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition ${
                      darkMode
                        ? 'bg-slate-800 text-blue-400 group-hover:bg-blue-600 group-hover:text-white'
                        : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                    }`}
                  >
                    <ModuleIcon iconKey={mod.iconKey} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-bold truncate ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {mod.label}
                    </p>
                    <p className="text-xs text-slate-400 truncate">{mod.description}</p>
                  </div>
                  <IconArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
