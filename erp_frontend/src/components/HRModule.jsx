import { useState, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from './PageTransition';
import { api } from '../services/api';
import { formatRupiah } from '../utils/erpConfig';
import { IconPlus, IconSearch, IconTrash, IconX } from './Icons';

const DEPARTMENTS = [
  'Information Technology',
  'Finance & Accounting',
  'Operations & Supply Chain',
  'Human Resources',
  'Sales & Marketing',
];

export default function HRModule({ darkMode, compactMode, addToast }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('Semua');
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    nik: '',
    department_name: 'Information Technology',
    job_title: '',
    base_salary: '',
    employment_status: 'Tetap',
  });

  const fetchEmployees = useCallback(async () => {
    try {
      const data = await api.getEmployees();
      setEmployees(data);
    } catch (err) {
      addToast({
        title: 'Gagal memuat data karyawan',
        description: err.message,
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    let cancelled = false;
    api
      .getEmployees()
      .then((data) => {
        if (!cancelled) setEmployees(data);
      })
      .catch((err) => {
        if (!cancelled) {
          addToast({
            title: 'Gagal memuat data karyawan',
            description: err.message,
            type: 'danger',
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [addToast]);

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    try {
      await api.createEmployee({
        full_name: formData.full_name,
        nik: formData.nik,
        department_name: formData.department_name,
        job_title: formData.job_title,
        employment_status: formData.employment_status,
        base_salary: parseFloat(formData.base_salary) || 0,
      });
      setIsOpen(false);
      setFormData({
        full_name: '',
        nik: '',
        department_name: 'Information Technology',
        job_title: '',
        base_salary: '',
        employment_status: 'Tetap',
      });
      await fetchEmployees();
      addToast({
        title: 'Karyawan berhasil ditambahkan',
        description: `${formData.full_name} telah disimpan ke database.`,
      });
    } catch (err) {
      addToast({
        title: 'Gagal menyimpan karyawan',
        description: err.message,
        type: 'danger',
      });
    }
  };

  const handleDelete = async (emp) => {
    try {
      await api.deleteEmployee(emp.id);
      await fetchEmployees();
      addToast({
        title: 'Data karyawan dihapus',
        description: `${emp.full_name} dihapus dari database.`,
        type: 'danger',
      });
    } catch (err) {
      addToast({
        title: 'Gagal menghapus karyawan',
        description: err.message,
        type: 'danger',
      });
    }
  };

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesDept = deptFilter === 'Semua' || emp.department_name === deptFilter;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        emp.full_name.toLowerCase().includes(q) ||
        emp.nik.toLowerCase().includes(q) ||
        emp.job_title.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [employees, search, deptFilter]);

  const totalPayroll = employees.reduce((sum, e) => sum + (Number(e.base_salary) || 0), 0);
  const avgSalary = employees.length > 0 ? totalPayroll / employees.length : 0;

  const surface = darkMode
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200 shadow-soft';
  const inputCls = darkMode
    ? 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white';

  const getInitials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');

  return (
    <PageTransition>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className={`text-2xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              HR &amp; Payroll
            </h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Data karyawan tersinkronisasi langsung dengan database backend.
            </p>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition self-start sm:self-auto"
          >
            <IconPlus className="w-4 h-4" />
            <span>Tambah Karyawan</span>
          </button>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Karyawan</p>
            <p className={`text-2xl font-extrabold mt-1 tabular-nums ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {employees.length} Orang
            </p>
          </div>
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Beban Gaji / Bln</p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums text-emerald-500">
              {formatRupiah(totalPayroll)}
            </p>
          </div>
          <div className={`rounded-2xl border p-4 ${surface}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Rata-rata Gaji Pokok</p>
            <p className={`text-2xl font-extrabold mt-1 tabular-nums ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {formatRupiah(avgSalary)}
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <IconSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama, NIK, atau jabatan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition ${inputCls}`}
            />
          </div>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className={`px-4 py-2.5 rounded-xl border text-sm font-medium outline-none transition ${inputCls}`}
          >
            <option value="Semua">Semua Departemen</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className={`rounded-2xl border overflow-hidden ${surface}`}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className={darkMode ? 'bg-slate-950/60' : 'bg-slate-50'}>
                <tr>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Karyawan
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Departemen &amp; Jabatan
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Status
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Gaji Pokok
                  </th>
                  <th className="px-6 py-3.5 text-right text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {loading && (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-sm text-slate-400">
                      Memuat data karyawan...
                    </td>
                  </tr>
                )}
                {!loading && filteredEmployees.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-sm text-slate-400">
                      Tidak ada karyawan yang sesuai dengan filter pencarian.
                    </td>
                  </tr>
                )}
                {!loading &&
                  filteredEmployees.map((emp) => (
                    <tr
                      key={emp.id}
                      className={`transition ${
                        darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className={`px-6 ${compactMode ? 'py-2.5' : 'py-4'}`}>
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                              darkMode ? 'bg-blue-500/15 text-blue-300' : 'bg-blue-50 text-blue-700'
                            }`}
                          >
                            {getInitials(emp.full_name)}
                          </div>
                          <div>
                            <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                              {emp.full_name}
                            </p>
                            <span className="font-mono text-xs text-slate-400">{emp.nik}</span>
                          </div>
                        </div>
                      </td>
                      <td className={`px-6 ${compactMode ? 'py-2.5' : 'py-4'}`}>
                        <p className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                          {emp.job_title}
                        </p>
                        <p className="text-xs text-slate-400">{emp.department_name || 'Umum'}</p>
                      </td>
                      <td className={`px-6 ${compactMode ? 'py-2.5' : 'py-4'}`}>
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                            emp.employment_status === 'Kontrak'
                              ? darkMode
                                ? 'bg-amber-500/15 text-amber-300'
                                : 'bg-amber-50 text-amber-700'
                              : darkMode
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {emp.employment_status || 'Tetap'}
                        </span>
                      </td>
                      <td className={`px-6 ${compactMode ? 'py-2.5' : 'py-4'} text-sm font-bold text-emerald-500 tabular-nums`}>
                        {formatRupiah(emp.base_salary)}
                      </td>
                      <td className={`px-6 ${compactMode ? 'py-2.5' : 'py-4'} text-right`}>
                        <button
                          onClick={() => handleDelete(emp)}
                          className={`p-2 rounded-lg transition ${
                            darkMode
                              ? 'text-slate-400 hover:bg-rose-500/15 hover:text-rose-400'
                              : 'text-slate-400 hover:bg-rose-50 hover:text-rose-600'
                          }`}
                          title="Hapus karyawan"
                        >
                          <IconTrash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Employee Modal */}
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
                    <h3 className="text-lg font-bold">Tambah Karyawan Baru</h3>
                    <p className="text-xs text-slate-400">Lengkapi profil SDM &amp; nominal gaji pokok</p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <IconX className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleCreateEmployee} className="space-y-4 mt-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Nama Lengkap</label>
                    <input
                      type="text"
                      placeholder="Contoh: Raka Pratama"
                      required
                      className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">NIK</label>
                      <input
                        type="text"
                        placeholder="EMP-009"
                        required
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm font-mono outline-none transition ${inputCls}`}
                        value={formData.nik}
                        onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">Status</label>
                      <select
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                        value={formData.employment_status}
                        onChange={(e) => setFormData({ ...formData, employment_status: e.target.value })}
                      >
                        <option value="Tetap">Tetap</option>
                        <option value="Kontrak">Kontrak</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">Departemen</label>
                      <select
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                        value={formData.department_name}
                        onChange={(e) => setFormData({ ...formData, department_name: e.target.value })}
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">Jabatan</label>
                      <input
                        type="text"
                        placeholder="UI/UX Designer"
                        required
                        className={`w-full border px-3.5 py-2.5 rounded-xl text-sm outline-none transition ${inputCls}`}
                        value={formData.job_title}
                        onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                      Gaji Pokok (IDR)
                    </label>
                    <input
                      type="number"
                      min="0"
                      placeholder="12000000"
                      required
                      className={`w-full border px-3.5 py-2.5 rounded-xl text-sm tabular-nums outline-none transition ${inputCls}`}
                      value={formData.base_salary}
                      onChange={(e) => setFormData({ ...formData, base_salary: e.target.value })}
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
                      Simpan Data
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
