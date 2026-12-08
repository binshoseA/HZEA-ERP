import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TIER_LABELS } from '../utils/erpConfig';
import { IconChevronLeft, IconX, ModuleIcon } from './Icons';

export default function Sidebar({
  user,
  allowedNavItems,
  darkMode,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const location = useLocation();

  const groups = [];
  allowedNavItems.forEach((item) => {
    let group = groups.find((g) => g.name === item.group);
    if (!group) {
      group = { name: item.group, items: [] };
      groups.push(group);
    }
    group.items.push(item);
  });

  const renderNavContent = (isMobile = false) => {
    const isMini = collapsed && !isMobile;

    return (
      <div className="flex flex-col h-full">
        {/* Brand header */}
        <div
          className={`h-16 flex-shrink-0 flex items-center justify-between px-4 border-b ${
            darkMode ? 'border-slate-800' : 'border-slate-200'
          }`}
        >
          <Link
            to="/"
            onClick={() => isMobile && setMobileOpen(false)}
            className="flex items-center gap-2.5 min-w-0"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              E
            </div>
            {!isMini && (
              <div className="truncate">
                <h1
                  className={`text-base font-extrabold tracking-tight leading-none ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  ERP<span className="text-blue-600 dark:text-blue-400">systems</span>
                </h1>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                  {user.department}
                </p>
              </div>
            )}
          </Link>

          {isMobile ? (
            <button
              onClick={() => setMobileOpen(false)}
              className={`p-1.5 rounded-lg transition ${
                darkMode
                  ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
              aria-label="Tutup menu"
            >
              <IconX className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className={`p-1.5 rounded-lg border transition hidden lg:flex items-center justify-center ${
                darkMode
                  ? 'border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                  : 'border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
              title={collapsed ? 'Perluas sidebar' : 'Perkecil sidebar'}
            >
              <IconChevronLeft
                className={`w-4 h-4 transition-transform duration-200 ${
                  collapsed ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {groups.map((group) => (
            <div key={group.name}>
              {!isMini && (
                <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.name}
                </p>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => isMobile && setMobileOpen(false)}
                      title={isMini ? item.label : undefined}
                      className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? darkMode
                            ? 'text-white bg-blue-600/20 border border-blue-500/30'
                            : 'text-blue-700 bg-blue-50'
                          : darkMode
                            ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      } ${isMini ? 'justify-center px-2' : ''}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={isMobile ? 'activeBarMobile' : 'activeBarDesktop'}
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-blue-600"
                        />
                      )}
                      <span
                        className={`flex-shrink-0 ${
                          isActive ? 'text-blue-600 dark:text-blue-400' : ''
                        }`}
                      >
                        <ModuleIcon iconKey={item.iconKey} className="w-[18px] h-[18px]" />
                      </span>
                      {!isMini && <span className="truncate">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom user role info */}
        <div
          className={`p-3 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}
        >
          <div
            className={`rounded-xl p-2.5 flex items-center gap-3 ${
              darkMode
                ? 'bg-slate-800/50 border border-slate-800'
                : 'bg-slate-50 border border-slate-200/80'
            } ${isMini ? 'justify-center p-2' : ''}`}
          >
            <div className="w-8 h-8 rounded-lg bg-slate-800 dark:bg-slate-700 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
              {user.initials}
            </div>
            {!isMini && (
              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-bold truncate ${
                    darkMode ? 'text-slate-100' : 'text-slate-800'
                  }`}
                >
                  {user.role}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  Tingkatan: {TIER_LABELS[user.tier] || user.tier}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <aside
        className={`hidden lg:flex flex-col flex-shrink-0 z-20 transition-all duration-300 border-r ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
        style={{ width: collapsed ? '4.75rem' : '16.5rem' }}
      >
        {renderNavContent(false)}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className={`relative w-72 max-w-[85vw] h-full z-10 border-r shadow-xl ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              {renderNavContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
