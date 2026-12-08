import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { IconMoon, IconSearch, IconSettings, IconSun, ModuleIcon } from './Icons';

export default function CommandPalette({
  isOpen,
  onClose,
  allowedNavItems,
  darkMode,
  setDarkMode,
}) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredModules = allowedNavItems.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path) => {
    navigate(path);
    setQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.14 }}
            className={`relative w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div
              className={`flex items-center gap-3 px-4 py-3 border-b ${
                darkMode ? 'border-slate-800' : 'border-slate-100'
              }`}
            >
              <IconSearch className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Cari menu ERP..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <kbd
                className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-400'
                    : 'bg-slate-100 border-slate-200 text-slate-500'
                }`}
              >
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Menu Tersedia ({filteredModules.length})
              </p>

              {filteredModules.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-slate-400">
                  Tidak ada menu yang cocok dengan &ldquo;{query}&rdquo;.
                </div>
              )}

              {filteredModules.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleSelect(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition ${
                    darkMode
                      ? 'hover:bg-slate-800/80 text-slate-200'
                      : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      darkMode ? 'bg-blue-500/15 text-blue-400' : 'bg-blue-50 text-blue-600'
                    }`}
                  >
                    <ModuleIcon iconKey={item.iconKey} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold truncate">{item.label}</p>
                    <p className="text-xs text-slate-400 truncate">{item.description}</p>
                  </div>
                </button>
              ))}

              <div
                className={`my-2 border-t ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}
              />

              <button
                onClick={() => {
                  setDarkMode(!darkMode);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition ${
                  darkMode ? 'hover:bg-slate-800/80 text-slate-200' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    darkMode ? 'bg-amber-500/15 text-amber-400' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {darkMode ? <IconSun className="w-4 h-4" /> : <IconMoon className="w-4 h-4" />}
                </div>
                <span className="text-sm font-medium">
                  Ubah ke {darkMode ? 'Light Mode' : 'Dark Mode'}
                </span>
              </button>

              <button
                onClick={() => handleSelect('/settings')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition ${
                  darkMode ? 'hover:bg-slate-800/80 text-slate-200' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <IconSettings className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Buka Pengaturan Sistem</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
