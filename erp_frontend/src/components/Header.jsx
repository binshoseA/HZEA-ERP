import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TIER_LABELS } from '../utils/erpConfig';
import {
  IconBell,
  IconLogout,
  IconMenu,
  IconMoon,
  IconSearch,
  IconSettings,
  IconSun,
} from './Icons';

export default function Header({
  user,
  allowedNavItems,
  darkMode,
  setDarkMode,
  onOpenMobileMenu,
  onOpenCommandPalette,
  onLogout,
  pendingReportCount = 0,
}) {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const location = useLocation();

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentNav = allowedNavItems.find((item) => item.path === location.pathname);
  const pageTitle =
    location.pathname === '/settings'
      ? 'Pengaturan Sistem'
      : currentNav?.label || 'Dashboard Utama';
  const pageGroup =
    location.pathname === '/settings' ? 'Preferensi' : currentNav?.group || 'Workspace';

  const notifications = [
    ...(pendingReportCount > 0
      ? [
          {
            id: 'pending-rep',
            title:
              user.tier === 'staff'
                ? `${pendingReportCount} laporan menunggu review`
                : `${pendingReportCount} laporan staff menunggu review`,
            detail:
              user.tier === 'staff'
                ? 'Cek status terbaru di menu Laporan Saya.'
                : 'Tinjau laporan staff melalui menu Monitoring Laporan Staff.',
            time: 'Live',
            unread: true,
          },
        ]
      : []),
    {
      id: 'sync-info',
      title: 'Sinkronisasi backend aktif',
      detail: 'Data laporan tersinkronisasi otomatis antar tingkatan.',
      time: 'Real-time',
      unread: false,
    },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header
      className={`h-16 flex-shrink-0 border-b flex items-center justify-between px-4 sm:px-8 z-10 transition-colors duration-200 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      {/* Left: mobile menu + breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className={`lg:hidden p-2 rounded-lg border transition ${
            darkMode
              ? 'border-slate-800 text-slate-300 hover:bg-slate-800'
              : 'border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
          aria-label="Buka navigasi"
        >
          <IconMenu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <span>ERPsystems</span>
            <span>/</span>
            <span className="truncate">{pageGroup}</span>
          </div>
          <h2
            className={`text-sm sm:text-base font-bold truncate ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {pageTitle}
          </h2>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          onClick={onOpenCommandPalette}
          className={`hidden md:flex items-center gap-3 px-3 py-1.5 rounded-lg border text-xs transition ${
            darkMode
              ? 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700'
          }`}
        >
          <IconSearch className="w-3.5 h-3.5" />
          <span>Cari menu...</span>
          <kbd
            className={`px-1.5 py-0.5 rounded font-mono text-[10px] border ${
              darkMode
                ? 'bg-slate-800 border-slate-700 text-slate-400'
                : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            Ctrl K
          </kbd>
        </button>

        <button
          onClick={onOpenCommandPalette}
          className={`md:hidden p-2 rounded-lg border transition ${
            darkMode
              ? 'border-slate-800 text-slate-300 hover:bg-slate-800'
              : 'border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
          aria-label="Cari menu"
        >
          <IconSearch className="w-4 h-4" />
        </button>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-lg border transition ${
            darkMode
              ? 'border-slate-800 bg-slate-950 text-amber-400 hover:bg-slate-800'
              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
          title={darkMode ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
          aria-label="Ubah tema"
        >
          {darkMode ? <IconSun className="w-4 h-4" /> : <IconMoon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => {
              setShowNotifs(!showNotifs);
              setShowProfile(false);
            }}
            className={`relative p-2 rounded-lg border transition ${
              darkMode
                ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
            aria-label="Notifikasi"
          >
            <IconBell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-900" />
            )}
          </button>

          <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                className={`absolute right-0 mt-2 w-80 rounded-xl shadow-xl border overflow-hidden z-50 ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-100'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div
                  className={`px-4 py-3 flex items-center justify-between border-b ${
                    darkMode ? 'border-slate-800' : 'border-slate-100'
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Notifikasi ({unreadCount})
                  </span>
                </div>
                <div className="divide-y divide-slate-200/70 dark:divide-slate-800 max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 ${
                        n.unread
                          ? darkMode
                            ? 'bg-blue-500/5'
                            : 'bg-blue-50/50'
                          : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold">{n.title}</p>
                        <span className="text-[10px] text-slate-400 flex-shrink-0">{n.time}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{n.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifs(false);
            }}
            className={`flex items-center gap-2.5 pl-2.5 pr-2 py-1 rounded-lg border transition select-none ${
              darkMode
                ? 'border-slate-800 hover:bg-slate-800/70'
                : 'border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="hidden sm:block text-right">
              <p
                className={`text-xs font-bold leading-tight ${
                  darkMode ? 'text-white' : 'text-slate-800'
                }`}
              >
                {user.full_name}
              </p>
              <p className="text-[11px] text-slate-400 leading-tight">
                {user.role} • {TIER_LABELS[user.tier] || user.tier}
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
              {user.initials}
            </div>
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                className={`absolute right-0 mt-2 w-60 rounded-xl shadow-xl border py-1.5 z-50 ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div
                  className={`px-4 py-2.5 border-b ${
                    darkMode ? 'border-slate-800' : 'border-slate-100'
                  }`}
                >
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                    Masuk sebagai ({TIER_LABELS[user.tier] || user.tier})
                  </p>
                  <p className="text-sm font-bold truncate mt-0.5">{user.full_name}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 truncate">{user.email}</p>
                </div>

                <div className="p-1.5">
                  <Link
                    to="/settings"
                    onClick={() => setShowProfile(false)}
                    className={`flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
                      darkMode ? 'hover:bg-slate-800 text-slate-200' : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <IconSettings className="w-4 h-4 text-slate-400" />
                    <span>Pengaturan Sistem</span>
                  </Link>

                  <button
                    onClick={onLogout}
                    className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-rose-500 hover:bg-rose-500/10 transition"
                  >
                    <IconLogout className="w-4 h-4" />
                    <span>Keluar</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
