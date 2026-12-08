import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { filterAllowedNavItems } from './utils/erpConfig';
import { api, getToken, setToken } from './services/api';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ReportsHub from './components/ReportsHub';
import HRModule from './components/HRModule';
import GenericModule from './components/GenericModule';
import SettingsPage from './components/SettingsPage';
import ToastContainer from './components/Toast';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(() => Boolean(getToken()));
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('erp_dark_mode') === 'true';
  });
  const [compactMode, setCompactMode] = useState(() => {
    return localStorage.getItem('erp_compact_mode') === 'true';
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [pendingReportCount, setPendingReportCount] = useState(0);
  const [toasts, setToasts] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('erp_dark_mode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('erp_compact_mode', String(compactMode));
  }, [compactMode]);

  // Restore session if token exists
  useEffect(() => {
    if (!getToken()) return;
    api
      .getMe()
      .then((me) => setUser(me))
      .catch(() => {
        setToken(null);
        setUser(null);
      })
      .finally(() => setCheckingSession(false));
  }, []);

  // Poll pending report count for header notification badge
  useEffect(() => {
    if (!user) return;
    const loadCount = async () => {
      try {
        const list = await api.getReports({ status: 'submitted' });
        setPendingReportCount(list.length);
      } catch {
        // ignore transient polling failures
      }
    };
    loadCount();
    const timer = setInterval(loadCount, 12000);
    return () => clearInterval(timer);
  }, [user]);

  useEffect(() => {
    const handleShortcut = (e) => {
      if (user && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [user]);

  const addToast = useCallback(({ title, description, type = 'success' }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    setPendingReportCount(0);
    setMobileMenuOpen(false);
    setCommandOpen(false);
    navigate('/');
  };

  if (checkingSession) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center text-sm font-medium ${
          darkMode ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-600'
        }`}
      >
        Memulihkan sesi ERPsystems...
      </div>
    );
  }

  if (!user) {
    return <LoginPage darkMode={darkMode} onLogin={(userData) => setUser(userData)} />;
  }

  const allowedNavItems = filterAllowedNavItems(user);

  return (
    <div
      className={`h-screen flex overflow-hidden font-sans transition-colors duration-200 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <Sidebar
        user={user}
        allowedNavItems={allowedNavItems}
        darkMode={darkMode}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header
          user={user}
          allowedNavItems={allowedNavItems}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onLogout={handleLogout}
          pendingReportCount={pendingReportCount}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <Dashboard
                    darkMode={darkMode}
                    user={user}
                    allowedNavItems={allowedNavItems}
                  />
                }
              />
              <Route
                path="/reports-monitor"
                element={
                  <ReportsHub
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                    onSyncPendingCount={setPendingReportCount}
                  />
                }
              />
              <Route
                path="/my-reports"
                element={
                  <ReportsHub
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                    onSyncPendingCount={setPendingReportCount}
                  />
                }
              />
              <Route
                path="/settings"
                element={
                  <SettingsPage
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    compactMode={compactMode}
                    setCompactMode={setCompactMode}
                    user={user}
                    allowedNavItems={allowedNavItems}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/hr"
                element={
                  <HRModule
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/finance"
                element={
                  <GenericModule
                    moduleKey="finance"
                    title="Finance & Accounting"
                    description="Manajemen faktur, kas operasional, dan kepatuhan pajak."
                    activities={['Invoice Keluar', 'Faktur Pajak', 'Rekonsiliasi Kas']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/purchasing"
                element={
                  <GenericModule
                    moduleKey="purchasing"
                    title="Purchasing & Procurement"
                    description="Pengadaan barang, negosiasi, dan manajemen vendor."
                    activities={['Purchase Order (PO)', 'Evaluasi Vendor']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/inventory"
                element={
                  <GenericModule
                    moduleKey="inventory"
                    title="Warehouse / Inventory"
                    description="Kontrol stok gudang, mutasi barang masuk dan keluar."
                    activities={['Barang Masuk', 'Barang Keluar', 'Stock Opname']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/manufacturing"
                element={
                  <GenericModule
                    moduleKey="manufacturing"
                    title="Manufacturing / Production"
                    description="Jadwal produksi harian, kapasitas lini, dan kontrol kualitas."
                    activities={['Production Report', 'QC Check']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/sales"
                element={
                  <GenericModule
                    moduleKey="sales"
                    title="Sales & CRM"
                    description="Penjualan B2B, pesanan pelanggan, dan retensi klien."
                    activities={['Sales Order', 'Customer Follow-up']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/logistics"
                element={
                  <GenericModule
                    moduleKey="logistics"
                    title="Logistics"
                    description="Pengiriman armada, surat jalan, dan pelacakan ekspedisi."
                    activities={['Surat Jalan', 'POD']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/marketing"
                element={
                  <GenericModule
                    moduleKey="marketing"
                    title="Marketing"
                    description="Perencanaan kampanye, promosi produk, dan performa iklan."
                    activities={['Campaign Draft', 'Ads Report']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/it-db"
                element={
                  <GenericModule
                    moduleKey="it-db"
                    title="Database Control"
                    description="Manajemen snapshot basis data, replikasi, dan audit kueri."
                    activities={['Backup DB', 'Query Log']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
              <Route
                path="/it-server"
                element={
                  <GenericModule
                    moduleKey="it-server"
                    title="Server & Security"
                    description="Pengaturan firewall, pemindaian port, dan keamanan infrastruktur."
                    activities={['Firewall Update', 'Port Scan']}
                    user={user}
                    darkMode={darkMode}
                    compactMode={compactMode}
                    addToast={addToast}
                  />
                }
              />
            </Routes>
          </AnimatePresence>
        </main>
      </div>

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        allowedNavItems={allowedNavItems}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} darkMode={darkMode} />
    </div>
  );
}
