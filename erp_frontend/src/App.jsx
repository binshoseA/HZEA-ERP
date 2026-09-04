import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

// ==========================================

// ==========================================
const IconDashboard = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
const IconHR = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
const IconFinance = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
const IconPurchasing = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
const IconInventory = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
const IconMfg = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756.2924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
const IconSales = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
const IconLogistics = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path></svg>
const IconMarketing = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.987 3.987 0 01-1.564-.317z"></path></svg>
const IconReporting = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
const IconIT = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>

const PageTransition = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3, ease: "easeOut" }} className="h-full">
    {children}
  </motion.div>
)

const formatRupiah = (number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(number);

// ==========================================
// 2. LOGIKA ROLE BERDASARKAN EMAIL
// ==========================================
function getUserProfile(email) {
  const lowerEmail = email.toLowerCase();
  
  if (lowerEmail.includes('bindu')) {
    return { name: 'Bindu Hosea Marbun', role: 'Super Admin', initials: 'BM', email, access: 'ALL' };
  }
  if (lowerEmail.includes('it@')) {
    return { name: 'IT Infrastructure', role: 'IT Admin', initials: 'IT', email, access: 'IT_ONLY' };
  }
  if (lowerEmail.includes('head@') || lowerEmail.includes('manager')) {
    return { name: 'Department Head', role: 'Approver', initials: 'DH', email, access: 'HEAD' };
  }
  if (lowerEmail.includes('hr@') || lowerEmail.includes('hrd@')) {
    return { name: 'HR Officer', role: 'Human Resources', initials: 'HR', email, access: 'HR_ONLY' };
  }
  if (lowerEmail.includes('finance@') || lowerEmail.includes('keuangan')) {
    return { name: 'Finance Staff', role: 'Finance & Accounting', initials: 'FA', email, access: 'FIN_ONLY' };
  }

  const nameParts = lowerEmail.split('@')[0].split(/[._]/);
  const name = nameParts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
  const initials = nameParts.map(p => p.charAt(0).toUpperCase()).join('').substring(0, 2);
  
  return { name: name || 'User', role: 'General Staff', initials: initials || 'U', email, access: 'GENERAL' };
}

// ==========================================
// 3. KOMPONEN-KOMPONEN UTAMA
// ==========================================
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => { 
    e.preventDefault(); 
    const userProfile = getUserProfile(email);
    onLogin(userProfile); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <form onSubmit={handleLogin} className="bg-slate-900 p-10 rounded-3xl w-96 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600"></div>
        <h2 className="text-2xl font-bold text-white mb-2 text-center">HZEA.ERP</h2>
        <p className="text-sm text-slate-400 text-center mb-8">Secure Access Control</p>
        
        <input type="email" placeholder="Email (Coba: bindu@, hr@, finance@, it@)" className="w-full p-3 mb-4 rounded-lg bg-slate-950 text-white border border-slate-700 outline-none focus:border-indigo-500 transition" required value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="w-full p-3 mb-8 rounded-lg bg-slate-950 text-white border border-slate-700 outline-none focus:border-indigo-500 transition" required value={password} onChange={e => setPassword(e.target.value)} />
        
        <button type="submit" className="w-full bg-indigo-600 text-white p-3 rounded-lg font-bold hover:bg-indigo-700 transition active:scale-95">Log in Securely</button>
      </form>
    </div>
  )
}

function SettingsPage({ darkMode, setDarkMode }) {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Pengaturan Sistem</h2>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Konfigurasi antarmuka dan preferensi aplikasi.</p>
        </div>
        
        <div className={`p-6 rounded-xl border max-w-2xl space-y-6 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between pb-6 border-b border-slate-700/50">
            <div>
              <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Mode Gelap (Dark Mode)</p>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Ubah tema aplikasi menjadi gelap untuk kenyamanan mata.</p>
            </div>
            <button onClick={() => setDarkMode(!darkMode)} className={`px-5 py-2.5 rounded-lg font-bold text-sm transition ${darkMode ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}>
              {darkMode ? '🌙 Aktif' : '☀️ Nonaktif'}
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}

function Dashboard({ darkMode, user }) {
  return (
    <PageTransition>
      <div className="space-y-6">
        <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Halo, {user.name} 👋</h2>
        <div className={`p-4 mb-6 rounded-lg border-l-4 border-indigo-500 ${darkMode ? 'bg-indigo-900/20 text-indigo-200' : 'bg-indigo-50 text-indigo-800'}`}>
          Anda masuk sebagai <strong>{user.role}</strong>. Akses dibatasi sesuai hak perizinan divisi.
        </div>

        {user.access !== 'IT_ONLY' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-indigo-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Revenue</p>
                <p className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{formatRupiah(750000000)}</p>
              </div>
              <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-emerald-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Proyeksi AI Bulan Depan</p>
                <p className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{formatRupiah(787500000)}</p>
              </div>
              <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-amber-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Karyawan</p>
                <p className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>50 Aktif</p>
              </div>
              <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-rose-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status Risiko</p>
                <p className="text-xl font-bold mt-2 text-emerald-500">Normal / Stabil</p>
              </div>
            </div>
          </>
        )}

        {user.access === 'IT_ONLY' && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className={`p-5 rounded-xl border border-t-4 border-t-rose-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Server Status</p>
               <p className="text-xl font-bold mt-2 text-emerald-500">Online (99.9% Uptime)</p>
             </div>
           </div>
        )}
      </div>
    </PageTransition>
  )
}

function HRModule({ darkMode }) {
  const [employees, setEmployees] = useState([
    { id: 1, full_name: "Andi Saputra", nik: "HR-001", job_title: "Senior Developer", base_salary: 18500000 }
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ full_name: '', nik: '', job_title: '', base_salary: '' });

  const handleCreateEmployee = (e) => {
    e.preventDefault();
    const newEmp = { id: Date.now(), ...formData, base_salary: parseFloat(formData.base_salary) };
    setEmployees([newEmp, ...employees]);
    setIsOpen(false);
    setFormData({ full_name: '', nik: '', job_title: '', base_salary: '' });
    alert("Data pegawai berhasil disimpan!");
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div><h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>HR & Payroll</h2><p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Manajemen Karyawan & Gaji</p></div>
          <button onClick={() => setIsOpen(true)} className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700">+ Tambah Karyawan</button>
        </div>

        <div className={`rounded-xl shadow-sm border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <table className="min-w-full divide-y divide-slate-700">
            <thead className={darkMode ? 'bg-slate-950' : 'bg-slate-50'}>
              <tr><th className="px-6 py-4 text-left text-xs font-bold uppercase text-slate-500">Nama & NIK</th><th className="px-6 py-4 text-left text-xs font-bold uppercase text-slate-500">Jabatan</th><th className="px-6 py-4 text-left text-xs font-bold uppercase text-slate-500">Gaji Pokok</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td className={`px-6 py-4 text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{emp.full_name} <span className="block text-xs font-normal text-slate-500">{emp.nik}</span></td>
                  <td className="px-6 py-4 text-sm text-slate-400">{emp.job_title}</td>
                  <td className="px-6 py-4 text-sm font-bold text-emerald-500">{formatRupiah(emp.base_salary)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isOpen && (
            <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4">
              <div className={`rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 ${darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-800'}`}>
                <h3 className="text-lg font-bold border-b border-slate-700 pb-3">Form Input HR</h3>
                <form onSubmit={handleCreateEmployee} className="space-y-3">
                  <input type="text" placeholder="Nama Lengkap" required className="w-full border p-3 rounded-lg text-sm bg-slate-800 border-slate-700 text-white outline-none" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} />
                  <input type="text" placeholder="NIK" required className="w-full border p-3 rounded-lg text-sm bg-slate-800 border-slate-700 text-white outline-none" value={formData.nik} onChange={e => setFormData({...formData, nik: e.target.value})} />
                  <input type="text" placeholder="Jabatan" required className="w-full border p-3 rounded-lg text-sm bg-slate-800 border-slate-700 text-white outline-none" value={formData.job_title} onChange={e => setFormData({...formData, job_title: e.target.value})} />
                  <input type="number" placeholder="Gaji Pokok (Angka)" required className="w-full border p-3 rounded-lg text-sm bg-slate-800 border-slate-700 text-white outline-none" value={formData.base_salary} onChange={e => setFormData({...formData, base_salary: e.target.value})} />
                  <div className="flex justify-end gap-2 pt-3">
                    <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-slate-400">Batal</button>
                    <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg">Simpan Data</button>
                  </div>
                </form>
              </div>
            </div>
          )}
      </div>
    </PageTransition>
  )
}

function GenericModule({ title, description, activities, darkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const storageKey = `erp_module_${title.replace(/\s+/g, '_')}`;
  const [items, setItems] = useState(() => {
    const savedData = localStorage.getItem(storageKey);
    return savedData ? JSON.parse(savedData) : [];
  });
  const [formData, setFormData] = useState({ activity: activities[0], detail: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = { activity: formData.activity, detail: formData.detail, date: new Date().toLocaleDateString('id-ID') };
    const updatedItems = [newItem, ...items];
    setItems(updatedItems);
    localStorage.setItem(storageKey, JSON.stringify(updatedItems));
    setIsOpen(false);
    setFormData({ activity: activities[0], detail: '' });
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div><h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{title}</h2><p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p></div>
          <button onClick={() => setIsOpen(true)} className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700">+ Input Aktivitas</button>
        </div>

        <div className={`rounded-xl shadow-sm border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <table className="min-w-full divide-y divide-slate-700">
            <thead className={darkMode ? 'bg-slate-950' : 'bg-slate-50'}>
              <tr><th className="px-6 py-4 text-left text-xs font-bold uppercase text-slate-500">Tanggal</th><th className="px-6 py-4 text-left text-xs font-bold uppercase text-slate-500">Aktivitas</th><th className="px-6 py-4 text-left text-xs font-bold uppercase text-slate-500">Keterangan</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {items.length === 0 && <tr><td colSpan="3" className="px-6 py-8 text-center text-sm text-slate-500">Belum ada data.</td></tr>}
              {items.map((item, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-4 text-sm text-slate-400">{item.date}</td>
                  <td className={`px-6 py-4 text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{item.activity}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{item.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isOpen && (
            <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4">
              <div className={`rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 ${darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-800'}`}>
                <h3 className="text-lg font-bold border-b border-slate-700 pb-3">Form Input {title}</h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <select className="w-full border p-3 rounded-lg text-sm bg-slate-800 border-slate-700 text-white" value={formData.activity} onChange={e => setFormData({...formData, activity: e.target.value})}>
                    {activities.map((act, i) => <option key={i} value={act}>{act}</option>)}
                  </select>
                  <input type="text" placeholder="Keterangan Detail..." required className="w-full border p-3 rounded-lg text-sm bg-slate-800 border-slate-700 text-white outline-none" value={formData.detail} onChange={e => setFormData({...formData, detail: e.target.value})} />
                  <div className="flex justify-end gap-2 pt-3">
                    <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-slate-400">Batal</button>
                    <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg">Simpan Data</button>
                  </div>
                </form>
              </div>
            </div>
          )}
      </div>
    </PageTransition>
  )
}

// ==========================================
// 4. STRUKTUR UTAMA APLIKASI
// ==========================================
export default function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  // Navigasi dengan RBAC KETAT
  const allNavItems = [
    { path: '/', label: 'Dashboard Utama', icon: <IconDashboard />, access: ['ALL', 'HEAD', 'HR_ONLY', 'FIN_ONLY', 'GENERAL', 'IT_ONLY'] },
    { path: '/hr', label: 'HR & Payroll', icon: <IconHR />, access: ['ALL', 'HEAD', 'HR_ONLY'] },
    { path: '/finance', label: 'Finance & Accounting', icon: <IconFinance />, access: ['ALL', 'HEAD', 'FIN_ONLY'] },
    { path: '/purchasing', label: 'Purchasing', icon: <IconPurchasing />, access: ['ALL', 'HEAD', 'GENERAL'] },
    { path: '/inventory', label: 'Warehouse / Inventory', icon: <IconInventory />, access: ['ALL', 'HEAD', 'GENERAL'] },
    { path: '/manufacturing', label: 'Production', icon: <IconMfg />, access: ['ALL', 'HEAD', 'GENERAL'] },
    { path: '/sales', label: 'Sales & CRM', icon: <IconSales />, access: ['ALL', 'HEAD', 'GENERAL'] },
    { path: '/logistics', label: 'Logistics', icon: <IconLogistics />, access: ['ALL', 'HEAD', 'GENERAL'] },
    { path: '/marketing', label: 'Marketing', icon: <IconMarketing />, access: ['ALL', 'HEAD', 'GENERAL'] },
    { path: '/reporting', label: 'Reporting & Analytics', icon: <IconReporting />, access: ['ALL', 'HEAD'] },
    { path: '/it-db', label: 'Database Control', icon: <IconIT />, access: ['ALL', 'IT_ONLY'] },
    { path: '/it-server', label: 'Server & Security', icon: <IconIT />, access: ['ALL', 'IT_ONLY'] }
  ];

  if (!user) return <LoginPage onLogin={(userData) => setUser(userData)} />;

  const allowedNavItems = allNavItems.filter(item => item.access.includes(user.access));

  return (
    <div className={`h-screen flex overflow-hidden font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* SIDEBAR */}
      <aside className={`w-64 flex-shrink-0 flex flex-col z-20 shadow-2xl transition-colors duration-300 ${darkMode ? 'bg-slate-950 border-r border-slate-800' : 'bg-slate-900 text-slate-300'}`}>
        <div className={`h-16 flex-shrink-0 flex items-center px-6 border-b ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-800 bg-slate-950'}`}>
          <h1 className="text-xl font-bold text-white tracking-wider">HZEA<span className="text-indigo-500">.ERP</span></h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Role: {user.role}</p>
          {allowedNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm ${isActive ? 'bg-indigo-600 text-white shadow-md' : darkMode ? 'hover:bg-slate-900 hover:text-white text-slate-400' : 'hover:bg-slate-800 hover:text-white'}`}>
                {item.icon} {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* MAIN KONTEN */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* HEADER */}
        <header className={`h-16 flex-shrink-0 border-b flex items-center justify-between px-8 z-10 shadow-sm transition-colors duration-300 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex-1"></div>
          <div className="flex items-center gap-6">
            
            <div className="relative">
              <div onClick={() => setShowProfile(!showProfile)} className="flex items-center gap-3 pl-6 border-l border-slate-700 cursor-pointer select-none">
                <div className="text-right">
                  <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-700'}`}>{user.name}</p>
                  <p className="text-xs text-slate-500">{user.role}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                  {user.initials}
                </div>
              </div>

              <AnimatePresence>
                {showProfile && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className={`absolute right-0 mt-3 w-56 rounded-xl shadow-2xl border py-2 z-50 ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`}>
                    <div className="px-4 py-3 border-b border-slate-700/50">
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Signed in as</p>
                      <p className="text-sm font-bold truncate text-indigo-400">{user.email}</p>
                    </div>
                    <div className="py-2">
                      <Link to="/settings" onClick={() => setShowProfile(false)} className={`block w-full text-left px-4 py-2 text-sm transition ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}>⚙️ Pengaturan Sistem</Link>
                    </div>
                    <div className="border-t border-slate-700/50 my-1"></div>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm font-bold text-rose-500 hover:bg-rose-500/10 transition">🚪 Keluar</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* SCROLLABLE ROUTES */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Dashboard darkMode={darkMode} user={user} />} />
              <Route path="/settings" element={<SettingsPage darkMode={darkMode} setDarkMode={setDarkMode} />} />
              <Route path="/hr" element={<HRModule darkMode={darkMode} />} />
              <Route path="/finance" element={<GenericModule title="Finance & Accounting" description="Manajemen Faktur dan Kas." activities={["Invoice Keluar", "Faktur Pajak"]} darkMode={darkMode} />} />
              <Route path="/purchasing" element={<GenericModule title="Purchasing & Procurement" description="Pembelian dan Vendor." activities={["Purchase Order (PO)"]} darkMode={darkMode} />} />
              <Route path="/inventory" element={<GenericModule title="Warehouse / Inventory" description="Stok dan Barang." activities={["Barang Masuk", "Barang Keluar"]} darkMode={darkMode} />} />
              <Route path="/manufacturing" element={<GenericModule title="Manufacturing / Production" description="Jadwal Produksi dan QC." activities={["Production Report", "QC Check"]} darkMode={darkMode} />} />
              <Route path="/sales" element={<GenericModule title="Sales & CRM" description="Penjualan dan Pelanggan." activities={["Sales Order", "Customer Follow-up"]} darkMode={darkMode} />} />
              <Route path="/logistics" element={<GenericModule title="Logistics" description="Pengiriman dan Ekspedisi." activities={["Surat Jalan", "POD"]} darkMode={darkMode} />} />
              <Route path="/marketing" element={<GenericModule title="Marketing" description="Kampenyek & Promo." activities={["Campaign Draft", "Ads Report"]} darkMode={darkMode} />} />
              <Route path="/reporting" element={<GenericModule title="Reporting" description="Pusat Analitik & Laporan." activities={["Monthly Report"]} darkMode={darkMode} />} />
              <Route path="/it-db" element={<GenericModule title="Database Control" description="Manajemen basis data." activities={["Backup DB", "Query Log"]} darkMode={darkMode} />} />
              <Route path="/it-server" element={<GenericModule title="Server & Security" description="Pengaturan firewall & server." activities={["Firewall Update", "Port Scan"]} darkMode={darkMode} />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}