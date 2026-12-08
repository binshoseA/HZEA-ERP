import { useState, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from './PageTransition';
import { api } from '../services/api';
import {
  formatRupiah,
  NAV_ITEMS,
  REPORT_STATUS_META,
  TIER_LABELS,
} from '../utils/erpConfig';
import { IconCheck, IconPlus, IconSearch, IconTrash, IconX } from './Icons';

export default function ReportsHub({
  user,
  darkMode,
  compactMode,
  addToast,
  onSyncPendingCount,
}) {
  const isReviewer = user.tier === 'executive' || user.tier === 'management';

  const [reports, setReports] = useState([]);
  const [staffStats, setStaffStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAuthorId, setSelectedAuthorId] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');

  // Review modal state (Manajemen / Eksekutif)
  const [reviewTarget, setReviewTarget] = useState(null);
  const [reviewNote, setReviewNote] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Create / Edit modal state (Staff)
  const [formOpen, setFormOpen] = useState(false);
  const [editingReport, setEditingReport] = useState(null);
  const [formData, setFormData] = useState({
    module_key: 'sales',
    activity_type: 'Laporan Harian',
    title: '',
    detail: '',
    amount: '0',
  });

  const allowedModules = useMemo(
    () => NAV_ITEMS.filter((item) => item.moduleKey && item.access.includes(user.access)),
    [user.access]
  );

  const fetchSyncedData = useCallback(
    async (silent = false) => {
      if (silent) setSyncing(true);
      try {
        const [repList, statsList] = await Promise.all([
          api.getReports(),
          isReviewer ? api.getStaffStats() : Promise.resolve([]),
        ]);
        setReports(repList);
        if (isReviewer) setStaffStats(statsList);
        setLastSyncedAt(new Date());
        if (onSyncPendingCount) {
          onSyncPendingCount(repList.filter((r) => r.status === 'submitted').length);
        }
      } catch (err) {
        if (!silent) {
          addToast({
            title: 'Gagal memuat laporan',
            description: err.message,
            type: 'danger',
          });
        }
      } finally {
        setLoading(false);
        setSyncing(false);
      }
    },
    [isReviewer, addToast, onSyncPendingCount]
  );

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api.getReports(),
      isReviewer ? api.getStaffStats() : Promise.resolve([]),
    ])
      .then(([repList, statsList]) => {
        if (cancelled) return;
        setReports(repList);
        if (isReviewer) setStaffStats(statsList);
        setLastSyncedAt(new Date());
        if (onSyncPendingCount) {
          onSyncPendingCount(repList.filter((r) => r.status === 'submitted').length);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          addToast({
            title: 'Gagal memuat laporan',
            description: err.message,
            type: 'danger',
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    const interval = setInterval(() => {
      fetchSyncedData(true);
    }, 10000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [isReviewer, addToast, onSyncPendingCount, fetchSyncedData]);

  const filteredReports = useMemo(() => {
    return reports.filter((rep) => {
      if (statusFilter !== 'all' && rep.status !== statusFilter) return false;
      if (selectedAuthorId && rep.author_id !== selectedAuthorId) return false;
      if (moduleFilter !== 'all' && rep.module_key !== moduleFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          rep.title.toLowerCase().includes(q) ||
          rep.detail.toLowerCase().includes(q) ||
          rep.author_name.toLowerCase().includes(q) ||
          rep.module_name.toLowerCase().includes(q) ||
          rep.activity_type.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [reports, statusFilter, selectedAuthorId, moduleFilter, search]);

  const counts = useMemo(
    () => ({
      total: reports.length,
      submitted: reports.filter((r) => r.status === 'submitted').length,
      approved: reports.filter((r) => r.status === 'approved').length,
      revision: reports.filter((r) => r.status === 'revision').length,
      totalAmount: reports.reduce((acc, r) => acc + (Number(r.amount) || 0), 0),
    }),
    [reports]
  );

  const openReviewModal = (rep) => {
    setReviewTarget(rep);
    setReviewNote(rep.review_note || '');
  };

  const handleReviewSubmit = async (nextStatus) => {
    if (!reviewTarget) return;
    setSubmittingReview(true);
    try {
      await api.reviewReport(reviewTarget.id, {
        status: nextStatus,
        review_note: reviewNote,
      });
      setReviewTarget(null);
      setReviewNote('');
      await fetchSyncedData(true);
      addToast({
        title: nextStatus === 'approved' ? 'Laporan disetujui' : 'Permintaan revisi dikirim',
        description: `Status laporan "${reviewTarget.title}" telah diperbarui dan tersinkron ke staff.`,
      });
    } catch (err) {
      addToast({ title: 'Gagal memperbarui review', description: err.message, type: 'danger' });
    } finally {
      setSubmittingReview(false);
    }
  };

  const openCreateModal = () => {
    const defaultMod = allowedModules[0]?.moduleKey || 'sales';
    setEditingReport(null);
    setFormData({
      module_key: defaultMod,
      activity_type: 'Laporan Operasional',
      title: '',
      detail: '',
      amount: '0',
    });
    setFormOpen(true);
  };

  const openEditModal = (rep) => {
    setEditingReport(rep);
    setFormData({
      module_key: rep.module_key,
      activity_type: rep.activity_type,
      title: rep.title,
      detail: rep.detail,
      amount: String(rep.amount || 0),
    });
    setFormOpen(true);
  };

  const handleSaveReport = async (e) => {
    e.preventDefault();
    try {
      if (editingReport) {
        await api.updateReport(editingReport.id, {
          activity_type: formData.activity_type,
          title: formData.title,
          detail: formData.detail,
          amount: parseFloat(formData.amount) || 0,
        });
        addToast({
          title: 'Laporan diperbarui',
          description: 'Perubahan telah dikirim ulang ke Manajemen untuk ditinjau.',
        });
      } else {
        const mod = allowedModules.find((m) => m.moduleKey === formData.module_key);
        await api.createReport({
          module_key: formData.module_key,
          module_name: mod?.label || formData.module_key,
          activity_type: formData.activity_type,
          title: formData.title,
          detail: formData.detail,
          amount: parseFloat(formData.amount) || 0,
        });
        addToast({
          title: 'Laporan terkirim',
          description: 'Laporan Anda langsung tersinkronisasi ke dashboard Manajemen & Eksekutif.',
        });
      }
      setFormOpen(false);
      await fetchSyncedData(true);
    } catch (err) {
      addToast({ title: 'Gagal menyimpan laporan', description: err.message, type: 'danger' });
    }
  };

  const handleDeleteReport = async (rep) => {
    try {
      await api.deleteReport(rep.id);
      await fetchSyncedData(true);
      addToast({
        title: 'Laporan dihapus',
        description: `"${rep.title}" telah dihapus.`,
        type: 'danger',
      });
    } catch (err) {
      addToast({ title: 'Gagal menghapus', description: err.message, type: 'danger' });
    }
  };

  const surface = darkMode
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200 shadow-soft';
  const inputCls = darkMode
    ? 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white';

  const formatDateTime = (iso) => {
    if (!iso) return '-';
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  };

  const syncTimeLabel = lastSyncedAt
    ? lastSyncedAt.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : '-';

  return (
    <PageTransition>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                  darkMode ? 'bg-blue-500/15 text-blue-300' : 'bg-blue-50 text-blue-700'
                }`}
              >
                Tingkatan: {TIER_LABELS[user.tier] || user.tier}
              </span>
              <span className="text-xs text-slate-400">
                Terakhir sinkron: <span className="font-mono">{syncTimeLabel}</span>
              </span>
            </div>
            <h2
              className={`text-2xl font-extrabold tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {isReviewer ? 'Monitoring Laporan Staff' : 'Laporan Saya'}
            </h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {user.tier === 'executive'
                ? 'Pantau seluruh laporan dari tiap staff di semua divisi secara tersinkronisasi.'
                : user.tier === 'management'
                  ? 'Tinjau, setujui, atau minta revisi laporan yang dikirimkan oleh setiap staff.'
                  : 'Kelola laporan kerja Anda dan pantau status persetujuan dari Manajemen.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              onClick={() => fetchSyncedData(true)}
              disabled={syncing}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition ${
                darkMode
                  ? 'border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {syncing ? 'Menyinkronkan...' : 'Sinkronkan'}
            </button>

            <button
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition"
            >
              <IconPlus className="w-4 h-4" />
              <span>Kirim Laporan</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Total Laporan
            </p>
            <p className={`text-2xl font-extrabold mt-1 tabular-nums ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {counts.total}
            </p>
          </div>
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Menunggu Review
            </p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums text-amber-500">
              {counts.submitted}
            </p>
          </div>
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Disetujui
            </p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums text-emerald-500">
              {counts.approved}
            </p>
          </div>
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Perlu Revisi
            </p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums text-rose-500">
              {counts.revision}
            </p>
          </div>
          <div className={`col-span-2 lg:col-span-1 rounded-2xl border p-4 ${surface}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Nilai Terlapor
            </p>
            <p className={`text-lg font-extrabold mt-1.5 tabular-nums truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {formatRupiah(counts.totalAmount)}
            </p>
          </div>
        </div>

        {/* Per-Staff Selector Cards (Manajemen & Eksekutif only) */}
        {isReviewer && staffStats.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Laporan Berdasarkan Tiap Staff ({staffStats.length} Staff)
              </h3>
              {selectedAuthorId && (
                <button
                  onClick={() => setSelectedAuthorId('')}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Tampilkan Semua Staff
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {staffStats.map((st) => {
                const isSelected = selectedAuthorId === st.staff_id;
                return (
                  <button
                    key={st.staff_id}
                    onClick={() =>
                      setSelectedAuthorId(isSelected ? '' : st.staff_id)
                    }
                    className={`text-left rounded-2xl border p-4 transition ${
                      isSelected
                        ? 'border-blue-600 ring-2 ring-blue-600/20 ' +
                          (darkMode ? 'bg-blue-950/30' : 'bg-blue-50/60')
                        : surface +
                          (darkMode
                            ? ' hover:border-slate-700'
                            : ' hover:border-slate-300')
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-bold truncate ${
                            darkMode ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {st.staff_name}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {st.role_name} • {st.department_name}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-md tabular-nums ${
                          darkMode
                            ? 'bg-slate-800 text-slate-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {st.total_reports} lap.
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mt-3 text-[11px] font-semibold">
                      <span className="text-amber-500">{st.submitted_count} review</span>
                      <span className="text-emerald-500">{st.approved_count} disetujui</span>
                      {st.revision_count > 0 && (
                        <span className="text-rose-500">{st.revision_count} revisi</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <IconSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari judul laporan, staff, atau detail..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition ${inputCls}`}
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className={`px-3.5 py-2.5 rounded-xl border text-sm font-medium outline-none transition ${inputCls}`}
            >
              <option value="all">Semua Divisi / Modul</option>
              {NAV_ITEMS.filter((n) => n.moduleKey).map((m) => (
                <option key={m.moduleKey} value={m.moduleKey}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Semua' },
              { id: 'submitted', label: 'Menunggu Review' },
              { id: 'approved', label: 'Disetujui' },
              { id: 'revision', label: 'Perlu Revisi' },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setStatusFilter(st.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  statusFilter === st.id
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : darkMode
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reports Table */}
        <div className={`rounded-2xl border overflow-hidden ${surface}`}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className={darkMode ? 'bg-slate-950/60' : 'bg-slate-50'}>
                <tr>
                  {isReviewer && (
                    <th className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Staff &amp; Divisi
                    </th>
                  )}
                  <th className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Modul &amp; Waktu
                  </th>
                  <th className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Laporan
                  </th>
                  <th className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Nominal
                  </th>
                  <th className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Status
                  </th>
                  <th className="px-5 py-3.5 text-right text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {loading && (
                  <tr>
                    <td colSpan={isReviewer ? 6 : 5} className="px-6 py-12 text-center text-sm text-slate-400">
                      Memuat laporan tersinkronisasi...
                    </td>
                  </tr>
                )}

                {!loading && filteredReports.length === 0 && (
                  <tr>
                    <td colSpan={isReviewer ? 6 : 5} className="px-6 py-12 text-center">
                      <p className={`text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Belum ada laporan yang sesuai filter
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Laporan baru dari staff akan muncul secara otomatis di sini.
                      </p>
                    </td>
                  </tr>
                )}

                {!loading &&
                  filteredReports.map((rep) => {
                    const meta = REPORT_STATUS_META[rep.status] || REPORT_STATUS_META.submitted;
                    const py = compactMode ? 'py-2.5' : 'py-4';
                    return (
                      <tr
                        key={rep.id}
                        className={`transition ${
                          darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'
                        }`}
                      >
                        {isReviewer && (
                          <td className={`px-5 ${py} align-top`}>
                            <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                              {rep.author_name}
                            </p>
                            <p className="text-xs text-slate-400">
                              {rep.author_role} • {rep.department_name}
                            </p>
                          </td>
                        )}

                        <td className={`px-5 ${py} align-top whitespace-nowrap`}>
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-md text-xs font-semibold ${
                              darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {rep.module_name}
                          </span>
                          <p className="text-[11px] font-mono text-slate-400 mt-1">
                            {formatDateTime(rep.created_at)}
                          </p>
                        </td>

                        <td className={`px-5 ${py} align-top max-w-md`}>
                          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            {rep.title}
                          </p>
                          <p className={`text-xs mt-0.5 line-clamp-2 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                            {rep.detail}
                          </p>
                          {rep.review_note && (
                            <div
                              className={`mt-2 px-2.5 py-1.5 rounded-lg text-[11px] border ${
                                darkMode
                                  ? 'bg-slate-950/70 border-slate-800 text-slate-300'
                                  : 'bg-slate-50 border-slate-200 text-slate-600'
                              }`}
                            >
                              <span className="font-semibold">{rep.reviewer_name || 'Manajemen'}:</span>{' '}
                              {rep.review_note}
                            </div>
                          )}
                        </td>

                        <td className={`px-5 ${py} align-top text-sm font-bold tabular-nums whitespace-nowrap ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                          {rep.amount > 0 ? formatRupiah(rep.amount) : '-'}
                        </td>

                        <td className={`px-5 ${py} align-top whitespace-nowrap`}>
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${
                              darkMode ? meta.dark : meta.light
                            }`}
                          >
                            {meta.label}
                          </span>
                        </td>

                        <td className={`px-5 ${py} align-top text-right whitespace-nowrap`}>
                          <div className="inline-flex items-center gap-1.5">
                            {isReviewer && (
                              <button
                                onClick={() => openReviewModal(rep)}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
                              >
                                Tinjau
                              </button>
                            )}

                            {rep.author_id === user.id && rep.status !== 'approved' && (
                              <button
                                onClick={() => openEditModal(rep)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                  darkMode
                                    ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {rep.status === 'revision' ? 'Perbaiki' : 'Edit'}
                              </button>
                            )}

                            {(rep.author_id === user.id && rep.status !== 'approved') ||
                            user.tier === 'executive' ? (
                              <button
                                onClick={() => handleDeleteReport(rep)}
                                className={`p-1.5 rounded-lg transition ${
                                  darkMode
                                    ? 'text-slate-400 hover:bg-rose-500/15 hover:text-rose-400'
                                    : 'text-slate-400 hover:bg-rose-50 hover:text-rose-600'
                                }`}
                                title="Hapus laporan"
                              >
                                <IconTrash className="w-4 h-4" />
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Review Modal (Manajemen / Eksekutif) */}
        <AnimatePresence>
          {reviewTarget && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setReviewTarget(null)}
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                className={`relative z-10 rounded-2xl border p-6 w-full max-w-lg shadow-2xl ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 text-white'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <div className="flex items-start justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {reviewTarget.module_name} • {reviewTarget.activity_type}
                    </p>
                    <h3 className="text-lg font-bold mt-0.5">{reviewTarget.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Dikirim oleh {reviewTarget.author_name} ({reviewTarget.department_name})
                    </p>
                  </div>
                  <button
                    onClick={() => setReviewTarget(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <IconX className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4 mt-4">
                  <div
                    className={`p-3.5 rounded-xl border text-sm leading-relaxed ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {reviewTarget.detail}
                    {reviewTarget.amount > 0 && (
                      <p className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs font-bold tabular-nums">
                        Nominal Terkait: {formatRupiah(reviewTarget.amount)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                      Catatan Tinjauan (Opsional)
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Berikan catatan persetujuan atau arahan revisi untuk staff..."
                      value={reviewNote}
                      onChange={(e) => setReviewNote(e.target.value)}
                      className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition resize-none ${inputCls}`}
                    />
                  </div>

                  <div className="flex flex-wrap justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      disabled={submittingReview}
                      onClick={() => handleReviewSubmit('revision')}
                      className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 transition"
                    >
                      Minta Revisi
                    </button>
                    <button
                      type="button"
                      disabled={submittingReview}
                      onClick={() => handleReviewSubmit('approved')}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition"
                    >
                      <IconCheck className="w-4 h-4" />
                      <span>Setujui Laporan</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Create / Edit Report Modal */}
        <AnimatePresence>
          {formOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setFormOpen(false)}
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                className={`relative z-10 rounded-2xl border p-6 w-full max-w-md shadow-2xl ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 text-white'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h3 className="text-lg font-bold">
                      {editingReport ? 'Perbaiki & Kirim Ulang Laporan' : 'Kirim Laporan Baru'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Laporan otomatis diteruskan ke Manajemen &amp; Eksekutif
                    </p>
                  </div>
                  <button
                    onClick={() => setFormOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <IconX className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSaveReport} className="space-y-4 mt-4">
                  {!editingReport && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Modul / Divisi
                      </label>
                      <select
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                        value={formData.module_key}
                        onChange={(e) => setFormData({ ...formData, module_key: e.target.value })}
                      >
                        {allowedModules.map((m) => (
                          <option key={m.moduleKey} value={m.moduleKey}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Jenis Aktivitas
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Sales Order / PO"
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                        value={formData.activity_type}
                        onChange={(e) => setFormData({ ...formData, activity_type: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Nominal (IDR)
                      </label>
                      <input
                        type="number"
                        min="0"
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm tabular-nums outline-none transition ${inputCls}`}
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                      Judul Laporan
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: PO Pengadaan Kemasan #091"
                      className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                      Detail Laporan
                    </label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Jelaskan progres, dokumen pendukung, atau catatan..."
                      className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition resize-none ${inputCls}`}
                      value={formData.detail}
                      onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
                    />
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                        darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"
                    >
                      {editingReport ? 'Kirim Ulang' : 'Kirim Laporan'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
