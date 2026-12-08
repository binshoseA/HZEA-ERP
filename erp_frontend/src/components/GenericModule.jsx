import { useState, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from './PageTransition';
import { api } from '../services/api';
import { formatRupiah, REPORT_STATUS_META } from '../utils/erpConfig';
import { IconCheck, IconPlus, IconSearch, IconTrash, IconX } from './Icons';

export default function GenericModule({
  moduleKey,
  title,
  description,
  activities,
  user,
  darkMode,
  compactMode,
  addToast,
}) {
  const isReviewer = user.tier === 'executive' || user.tier === 'management';

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('Semua');
  const [formData, setFormData] = useState({
    activity_type: activities[0],
    title: '',
    detail: '',
    amount: '0',
  });

  const [reviewTarget, setReviewTarget] = useState(null);
  const [reviewNote, setReviewNote] = useState('');

  const fetchItems = useCallback(
    async (silent = false) => {
      try {
        const data = await api.getReports({ module_key: moduleKey });
        setItems(data);
      } catch (err) {
        if (!silent) {
          addToast({
            title: `Gagal memuat data ${title}`,
            description: err.message,
            type: 'danger',
          });
        }
      } finally {
        setLoading(false);
      }
    },
    [moduleKey, title, addToast]
  );

  useEffect(() => {
    let cancelled = false;
    api
      .getReports({ module_key: moduleKey })
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((err) => {
        if (!cancelled) {
          addToast({
            title: `Gagal memuat data ${title}`,
            description: err.message,
            type: 'danger',
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    const interval = setInterval(() => fetchItems(true), 10000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [moduleKey, title, addToast, fetchItems]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.createReport({
        module_key: moduleKey,
        module_name: title,
        activity_type: formData.activity_type,
        title: formData.title,
        detail: formData.detail,
        amount: parseFloat(formData.amount) || 0,
      });
      setIsOpen(false);
      setFormData({ activity_type: activities[0], title: '', detail: '', amount: '0' });
      await fetchItems(true);
      addToast({
        title: `Laporan ${title} tersimpan`,
        description: 'Data langsung tersinkronisasi ke dashboard Manajemen & Eksekutif.',
      });
    } catch (err) {
      addToast({ title: 'Gagal menyimpan data', description: err.message, type: 'danger' });
    }
  };

  const handleDelete = async (rep) => {
    try {
      await api.deleteReport(rep.id);
      await fetchItems(true);
      addToast({
        title: 'Catatan dihapus',
        description: `Entri "${rep.title}" telah dihapus.`,
        type: 'danger',
      });
    } catch (err) {
      addToast({ title: 'Gagal menghapus', description: err.message, type: 'danger' });
    }
  };

  const handleReview = async (status) => {
    if (!reviewTarget) return;
    try {
      await api.reviewReport(reviewTarget.id, { status, review_note: reviewNote });
      setReviewTarget(null);
      setReviewNote('');
      await fetchItems(true);
      addToast({
        title: status === 'approved' ? 'Laporan disetujui' : 'Permintaan revisi dikirim',
        description: `Status "${reviewTarget.title}" berhasil diperbarui.`,
      });
    } catch (err) {
      addToast({ title: 'Gagal review', description: err.message, type: 'danger' });
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchAct = selectedActivity === 'Semua' || item.activity_type === selectedActivity;
      const q = search.toLowerCase();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.activity_type.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.author_name.toLowerCase().includes(q);
      return matchAct && matchQuery;
    });
  }, [items, search, selectedActivity]);

  const approvedCount = items.filter((i) => i.status === 'approved').length;
  const pendingCount = items.filter((i) => i.status === 'submitted').length;

  const surface = darkMode
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200 shadow-soft';
  const inputCls = darkMode
    ? 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white';

  return (
    <PageTransition>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className={`text-2xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {title}
            </h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {description}
            </p>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition self-start sm:self-auto"
          >
            <IconPlus className="w-4 h-4" />
            <span>Input Laporan</span>
          </button>
        </div>

        {/* Summary strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Laporan</p>
            <p className={`text-2xl font-extrabold mt-1 tabular-nums ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {items.length}
            </p>
          </div>
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Disetujui</p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums text-emerald-500">{approvedCount}</p>
          </div>
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Menunggu Review</p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums text-amber-500">{pendingCount}</p>
          </div>
        </div>

        {/* Filter & Search bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <IconSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari judul, aktivitas, atau staff..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition ${inputCls}`}
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['Semua', ...activities].map((act) => (
              <button
                key={act}
                onClick={() => setSelectedActivity(act)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  selectedActivity === act
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : darkMode
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {act}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className={`rounded-2xl border overflow-hidden ${surface}`}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className={darkMode ? 'bg-slate-950/60' : 'bg-slate-50'}>
                <tr>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Staff &amp; Tanggal
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Kategori
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Laporan &amp; Detail
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Nominal
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Status
                  </th>
                  <th className="px-6 py-3.5 text-right text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {loading && (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-sm text-slate-400">
                      Memuat data modul...
                    </td>
                  </tr>
                )}
                {!loading && filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <p className={`text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Belum ada laporan di modul ini
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Klik &ldquo;Input Laporan&rdquo; untuk mengirim laporan ke Manajemen &amp; Eksekutif.
                      </p>
                    </td>
                  </tr>
                )}
                {!loading &&
                  filteredItems.map((item) => {
                    const meta = REPORT_STATUS_META[item.status] || REPORT_STATUS_META.submitted;
                    const py = compactMode ? 'py-2.5' : 'py-4';
                    return (
                      <tr
                        key={item.id}
                        className={`transition ${
                          darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'
                        }`}
                      >
                        <td className={`px-6 ${py} align-top whitespace-nowrap`}>
                          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            {item.author_name}
                          </p>
                          <p className="text-[11px] font-mono text-slate-400">
                            {new Date(item.created_at).toLocaleDateString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                        </td>
                        <td className={`px-6 ${py} align-top whitespace-nowrap`}>
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold ${
                              darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {item.activity_type}
                          </span>
                        </td>
                        <td className={`px-6 ${py} align-top max-w-md`}>
                          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            {item.title}
                          </p>
                          <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                            {item.detail}
                          </p>
                          {item.review_note && (
                            <p className="text-[11px] text-blue-500 mt-1">
                              Catatan: {item.review_note}
                            </p>
                          )}
                        </td>
                        <td className={`px-6 ${py} align-top text-sm font-bold tabular-nums whitespace-nowrap`}>
                          {item.amount > 0 ? formatRupiah(item.amount) : '-'}
                        </td>
                        <td className={`px-6 ${py} align-top whitespace-nowrap`}>
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${
                              darkMode ? meta.dark : meta.light
                            }`}
                          >
                            {meta.label}
                          </span>
                        </td>
                        <td className={`px-6 ${py} align-top text-right whitespace-nowrap`}>
                          <div className="inline-flex items-center gap-1.5">
                            {isReviewer && (
                              <button
                                onClick={() => {
                                  setReviewTarget(item);
                                  setReviewNote(item.review_note || '');
                                }}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
                              >
                                Tinjau
                              </button>
                            )}
                            {((item.author_id === user.id && item.status !== 'approved') ||
                              user.tier === 'executive') && (
                              <button
                                onClick={() => handleDelete(item)}
                                className={`p-1.5 rounded-lg transition ${
                                  darkMode
                                    ? 'text-slate-400 hover:bg-rose-500/15 hover:text-rose-400'
                                    : 'text-slate-400 hover:bg-rose-50 hover:text-rose-600'
                                }`}
                                title="Hapus catatan"
                              >
                                <IconTrash className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create Modal */}
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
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
                    <h3 className="text-lg font-bold">Input Laporan {title}</h3>
                    <p className="text-xs text-slate-400">
                      Tersinkronisasi langsung ke Manajemen &amp; Eksekutif
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <IconX className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Kategori Aktivitas
                      </label>
                      <select
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                        value={formData.activity_type}
                        onChange={(e) => setFormData({ ...formData, activity_type: e.target.value })}
                      >
                        {activities.map((act) => (
                          <option key={act} value={act}>
                            {act}
                          </option>
                        ))}
                      </select>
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
                      placeholder="Contoh: Invoice Klien #204 / Pengadaan Stok"
                      className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                      Keterangan Detail
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Tuliskan detail dokumen, nomor PO, atau catatan penting..."
                      required
                      className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition resize-none ${inputCls}`}
                      value={formData.detail}
                      onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
                    />
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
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
                      Simpan &amp; Kirim
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Quick Review Modal */}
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
                className={`relative z-10 rounded-2xl border p-6 w-full max-w-md shadow-2xl ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 text-white'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <h3 className="text-lg font-bold">{reviewTarget.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Staff: {reviewTarget.author_name}
                </p>
                <p className={`text-sm mt-3 p-3 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  {reviewTarget.detail}
                </p>
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Catatan Review
                  </label>
                  <textarea
                    rows="2"
                    value={reviewNote}
                    onChange={(e) => setReviewNote(e.target.value)}
                    placeholder="Tambahkan catatan persetujuan atau revisi..."
                    className={`w-full border px-3.5 py-2 rounded-xl text-sm outline-none resize-none ${inputCls}`}
                  />
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => handleReview('revision')}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-rose-500/30 text-rose-500 hover:bg-rose-500/10"
                  >
                    Minta Revisi
                  </button>
                  <button
                    onClick={() => handleReview('approved')}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <IconCheck className="w-3.5 h-3.5" />
                    <span>Setujui</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
