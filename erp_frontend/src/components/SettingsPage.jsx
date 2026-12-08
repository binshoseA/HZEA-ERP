import PageTransition from './PageTransition';
import { isDummySession } from '../services/api';
import { mockApi } from '../services/mockBackend';
import { TIER_LABELS } from '../utils/erpConfig';
import { IconShield } from './Icons';

function ToggleSwitch({ enabled, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
        enabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function SettingsPage({
  darkMode,
  setDarkMode,
  compactMode,
  setCompactMode,
  user,
  allowedNavItems,
  addToast,
}) {
  const surface = darkMode
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200 shadow-soft';

  const handleResetDummy = () => {
    mockApi.resetDummyDb();
    if (addToast) {
      addToast({
        title: 'Data dummy direset',
        description: 'Daftar karyawan dan laporan telah dikembalikan ke data awal.',
      });
    }
  };

  return (
    <PageTransition>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h2 className={`text-2xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Pengaturan Sistem
          </h2>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Konfigurasi tampilan antarmuka, kepadatan tabel, dan ringkasan hak akses akun.
          </p>
        </div>

        {/* Appearance & Layout */}
        <div className={`p-6 rounded-2xl border space-y-6 ${surface}`}>
          <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Mode Gelap (Dark Mode)
              </p>
              <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Sesuaikan kontras antarmuka untuk kenyamanan kerja di pencahayaan rendah.
              </p>
            </div>
            <ToggleSwitch enabled={darkMode} onChange={setDarkMode} label="Aktifkan Mode Gelap" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Kepadatan Tabel Ringkas
              </p>
              <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Tampilkan lebih banyak baris data per layar pada modul HR dan Laporan.
              </p>
            </div>
            <ToggleSwitch enabled={compactMode} onChange={setCompactMode} label="Aktifkan Tabel Ringkas" />
          </div>
        </div>

        {/* RBAC Access Summary */}
        <div className={`p-6 rounded-2xl border space-y-4 ${surface}`}>
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                darkMode ? 'bg-blue-500/15 text-blue-400' : 'bg-blue-50 text-blue-600'
              }`}
            >
              <IconShield className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Hak Akses &amp; Tingkatan ({user.role} — {TIER_LABELS[user.tier] || user.tier})
              </h3>
              <p className="text-xs text-slate-400">
                Akun: {user.email} • Divisi: {user.department}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {allowedNavItems.map((item) => (
              <span
                key={item.path}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  darkMode
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {isDummySession() && (
          <div className={`p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surface}`}>
            <div>
              <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Reset Data Dummy
              </p>
              <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Mengembalikan data dummy karyawan dan laporan staff ke kondisi awal.
              </p>
            </div>
            <button
              onClick={handleResetDummy}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 transition self-start sm:self-auto"
            >
              Reset Data Dummy
            </button>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
