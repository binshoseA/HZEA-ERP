import { useState } from 'react';
import { motion } from 'framer-motion';
import { DEMO_ACCOUNTS } from '../utils/erpConfig';
import { api, setToken } from '../services/api';

export default function LoginPage({ onLogin, darkMode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.login(email.trim(), password);
      setToken(res.access_token);
      onLogin(res.user);
    } catch (err) {
      setError(err.message || 'Gagal terhubung ke server backend.');
    } finally {
      setLoading(false);
    }
  };

  const applyDemoAccount = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('erpsystems123');
    setError('');
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 sm:p-6 transition-colors ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full max-w-lg rounded-2xl border p-7 sm:p-8 ${
          darkMode
            ? 'bg-slate-900 border-slate-800 shadow-2xl'
            : 'bg-white border-slate-200 shadow-soft'
        }`}
      >
        {/* Brand header */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            E
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight leading-none">
              ERP<span className="text-blue-600 dark:text-blue-400">systems</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Portal Manajemen Operasional &amp; Pelaporan Terpadu
            </p>
          </div>
        </div>

        <div className="mb-5">
          <h2 className="text-lg font-bold">Masuk ke akun Anda</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Autentikasi terhubung ke backend untuk sinkronisasi laporan Staff, Manajemen, dan Eksekutif.
          </p>
        </div>

        {error && (
          <div className="mb-4 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-rose-500/10 border border-rose-500/30 text-rose-500">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Email Perusahaan
            </label>
            <input
              type="email"
              placeholder="nama@erpsystems.id"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm border outline-none transition ${
                darkMode
                  ? 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600'
              }`}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                Kata Sandi
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                {showPassword ? 'Sembunyikan' : 'Tampilkan'}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Masukkan kata sandi"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm border outline-none transition ${
                darkMode
                  ? 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600'
              }`}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-2.5 px-4 rounded-xl font-semibold text-sm transition active:scale-[0.99]"
          >
            {loading ? 'Memverifikasi...' : 'Masuk'}
          </button>
        </form>

        {/* Quick demo account helper */}
        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Akun Demo Berdasarkan Tingkatan
            </p>
            <span className="text-[11px] font-mono text-slate-400">pass: erpsystems123</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DEMO_ACCOUNTS.map((acc) => {
              const selected = email.toLowerCase() === acc.email.toLowerCase();
              return (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => applyDemoAccount(acc.email)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                    selected
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : darkMode
                        ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {acc.label}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
