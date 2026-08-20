import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

// ==========================================
// KUMPULAN IKON SVG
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

const PageTransition = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3, ease: "easeOut" }} className="h-full">
    {children}
  </motion.div>
)

function Sidebar({ darkMode }) {
  const location = useLocation()
  const navItems = [
    { path: '/', label: 'Dashboard Utama', icon: <IconDashboard /> },
    { path: '/hr', label: 'HR & Payroll', icon: <IconHR /> },
    { path: '/finance', label: 'Finance & Accounting', icon: <IconFinance /> },
    { path: '/purchasing', label: 'Purchasing', icon: <IconPurchasing /> },
    { path: '/inventory', label: 'Warehouse / Inventory', icon: <IconInventory /> },
    { path: '/manufacturing', label: 'Production', icon: <IconMfg /> },
    { path: '/sales', label: 'Sales & CRM', icon: <IconSales /> },
    { path: '/logistics', label: 'Logistics', icon: <IconLogistics /> },
    { path: '/marketing', label: 'Marketing', icon: <IconMarketing /> },
    { path: '/reporting', label: 'Reporting & Analytics', icon: <IconReporting /> }
  ]

  return (
    <aside className={`w-64 flex flex-col fixed h-full z-20 shadow-2xl transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-300 border-r border-slate-800' : 'bg-slate-900 text-slate-300'}`}>
      <div className={`h-16 flex items-center px-6 border-b ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-800 bg-slate-950'}`}>
        <h1 className="text-xl font-bold text-white tracking-wider">HZEA<span className="text-indigo-500">.ERP</span></h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 mt-4">Core Modules</p>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path))
          return (
            <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm active:scale-95 hover:translate-x-1 ${isActive ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50' : darkMode ? 'hover:bg-slate-900 hover:text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
              {item.icon}
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

// ==========================================
// MODUL HR & PAYROLL
// ==========================================
function HRModule({ darkMode }) {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({ full_name: '', nik: '', job_title: '', base_salary: 0, doc_type: 'CV & KTP' })

  const fetchEmployees = () => {
    fetch('http://127.0.0.1:8000/employees')
      .then(res => res.json())
      .then(data => { setEmployees(data); setLoading(false) })
      .catch(err => { console.error("Gagal narik data:", err); setLoading(false) })
  }

  useEffect(() => { fetchEmployees() }, [])

  const handleCreateEmployee = (e) => {
    e.preventDefault()
    const dataKirim = {
      ...formData,
      user_id: crypto.randomUUID(),
      department_id: 1,
      base_salary: parseFloat(formData.base_salary)
    }

    fetch('http://127.0.0.1:8000/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataKirim)
    })
    .then(res => res.json())
    .then(() => {
      alert("Pegawai & Dokumen pendukung berhasil disimpan ke Database!")
      fetchEmployees()
      setIsOpen(false)
      setFormData({ full_name: '', nik: '', job_title: '', base_salary: 0, doc_type: 'CV & KTP' })
    })
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Human Resource & Payroll</h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Aktivitas: Data Karyawan, Cuti, Absensi, Payroll + Lampiran Dokumen.</p>
          </div>
          <button onClick={() => setIsOpen(true)} className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition shadow-sm cursor-pointer">+ Input Data HR</button>
        </div>

        <div className={`rounded-xl shadow-sm border overflow-hidden transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          {loading ? (
            <div className={`p-16 text-center animate-pulse ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Memuat data dari PostgreSQL...</div>
          ) : (
            <table className="min-w-full divide-y divide-slate-700">
              <thead className={darkMode ? 'bg-slate-950' : 'bg-slate-50'}>
                <tr>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Nama & NIK</th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Jabatan</th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Gaji Pokok</th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Supporting File</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${darkMode ? 'divide-slate-800' : 'divide-slate-200'}`}>
                {employees.map((emp) => (
                  <tr key={emp.id} className={`transition-colors ${darkMode ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}>
                    <td className={`px-6 py-4 text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{emp.full_name} <span className={`text-xs font-mono block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>({emp.nik})</span></td>
                    <td className={`px-6 py-4 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{emp.job_title || 'Staff'}</td>
                    <td className={`px-6 py-4 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Rp {emp.base_salary?.toLocaleString('id-ID')}</td>
                    <td className="px-6 py-4 text-sm text-indigo-400 font-medium cursor-pointer hover:underline" onClick={() => alert("Melihat dokumen: CV, KTP, ijazah, kontrak kerja.")}>📂 Berkas Pegawai.pdf</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className={`rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 ${darkMode ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'}`}>
                <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                  <h3 className="text-lg font-bold">Form Input HR & Payroll</h3>
                  <button onClick={() => setIsOpen(false)} className="text-slate-400 font-bold text-xl cursor-pointer">&times;</button>
                </div>
                <form onSubmit={handleCreateEmployee} className="space-y-3">
                  <div><label className="text-xs font-bold uppercase text-slate-400">Nama Lengkap</label><input type="text" required className={`w-full border p-2.5 rounded-lg text-sm outline-none ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`} value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} /></div>
                  <div><label className="text-xs font-bold uppercase text-slate-400">NIK</label><input type="text" required className={`w-full border p-2.5 rounded-lg text-sm outline-none font-mono ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`} value={formData.nik} onChange={e => setFormData({...formData, nik: e.target.value})} /></div>
                  <div><label className="text-xs font-bold uppercase text-slate-400">Jabatan</label><input type="text" required className={`w-full border p-2.5 rounded-lg text-sm outline-none ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`} value={formData.job_title} onChange={e => setFormData({...formData, job_title: e.target.value})} /></div>
                  <div><label className="text-xs font-bold uppercase text-slate-400">Gaji Pokok</label><input type="number" required className={`w-full border p-2.5 rounded-lg text-sm outline-none ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`} value={formData.base_salary} onChange={e => setFormData({...formData, base_salary: e.target.value})} /></div>
                  <div><label className="text-xs font-bold uppercase text-slate-400">Jenis Dokumen</label><select className={`w-full border p-2.5 rounded-lg text-sm ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`} value={formData.doc_type} onChange={e => setFormData({...formData, doc_type: e.target.value})}><option>CV, KTP, ijazah, kontrak kerja</option><option>Surat izin / surat dokter</option><option>Slip gaji / payroll report</option></select></div>
                  <div className="flex justify-end gap-2 pt-3"><button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-slate-400 cursor-pointer">Batal</button><button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg cursor-pointer">Simpan ke DB</button></div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}

// ==========================================
// MODUL UMUM (DENGAN LOCALSTORAGE)
// ==========================================
function GenericModule({ title, description, activities, darkMode }) {
  const [isOpen, setIsOpen] = useState(false)
  const storageKey = `erp_module_${title.replace(/\s+/g, '_')}`
  const [items, setItems] = useState(() => {
    const savedData = localStorage.getItem(storageKey)
    return savedData ? JSON.parse(savedData) : []
  })

  const [selectedActivity, setSelectedActivity] = useState(activities[0])
  const [formData, setFormData] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const newItem = { 
      activity: selectedActivity, 
      detail: formData.detail || 'Transaksi Umum',
      fileName: formData.fileName || 'Dokumen_Audit.pdf',
      date: new Date().toLocaleDateString('id-ID')
    }
    
    const updatedItems = [newItem, ...items]
    setItems(updatedItems)
    localStorage.setItem(storageKey, JSON.stringify(updatedItems))
    setFormData({})
    setIsOpen(false)
    alert("Data berhasil disimpan dan diamankan ke sistem!")
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{title}</h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>
          </div>
          <button onClick={() => setIsOpen(true)} className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition shadow-sm cursor-pointer">+ Input Aktivitas</button>
        </div>

        {items.length === 0 ? (
          <div className={`rounded-xl shadow-sm border border-dashed p-16 text-center ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'}`}>
            <h3 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-700'}`}>Belum Ada Catatan Aktivitas</h3>
            <p className="text-sm max-w-sm mb-6">Pilih aktivitas dan lampirkan dokumen pendukung sesuai standar operasional {title}.</p>
            <button onClick={() => setIsOpen(true)} className="text-indigo-400 font-semibold text-sm cursor-pointer hover:underline">+ Input Aktivitas Pertama</button>
          </div>
        ) : (
          <div className={`rounded-xl shadow-sm border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <table className="min-w-full divide-y divide-slate-700">
              <thead className={darkMode ? 'bg-slate-950' : 'bg-slate-50'}>
                <tr>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Aktivitas / Input</th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Keterangan Utama</th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Supporting File</th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Status</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${darkMode ? 'divide-slate-800' : 'divide-slate-200'}`}>
                {items.map((item, idx) => (
                  <tr key={idx} className={`transition-colors ${darkMode ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}>
                    <td className={`px-6 py-4 text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{item.activity}</td>
                    <td className={`px-6 py-4 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{item.detail}</td>
                    <td className="px-6 py-4 text-sm text-indigo-400 font-medium">📎 {item.fileName}</td>
                    <td className="px-6 py-4 text-sm"><span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800">Verified</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className={`rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 ${darkMode ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'}`}>
                <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                  <h3 className="text-lg font-bold">Form Input {title}</h3>
                  <button onClick={() => setIsOpen(false)} className="text-slate-400 font-bold text-xl cursor-pointer">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase">Pilih Jenis Aktivitas</label>
                    <select className={`w-full border p-2.5 rounded-lg text-sm ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`} value={selectedActivity} onChange={e => setSelectedActivity(e.target.value)}>
                      {activities.map((act, i) => (<option key={i} value={act}>{act}</option>))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase">Keterangan / Nomor Referensi</label>
                    <input type="text" required placeholder="Cth: INV-2026-001 / PO-992" className={`w-full border p-2.5 rounded-lg text-sm outline-none ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`} value={formData.detail || ''} onChange={e => setFormData({...formData, detail: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase">Upload Supporting File Wajib</label>
                    <input type="file" onChange={e => setFormData({...formData, fileName: e.target.files[0]?.name || 'Dokumen.pdf'})} className={`w-full border p-2 rounded-lg text-sm file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 file:bg-indigo-950 file:text-indigo-300' : 'bg-white border-slate-300 file:bg-indigo-50 file:text-indigo-700'}`} />
                  </div>
                  <div className="flex justify-end gap-2 pt-3">
                    <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-slate-400 cursor-pointer">Batal</button>
                    <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg cursor-pointer">Simpan Data</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}

// ==========================================
// REPORTING MODULE
// ==========================================
function ReportingModule({ darkMode }) {
  const reportsTree = [
    { category: "Finance Reports", items: ["Income Report", "Expense Report", "Cash Flow"] },
    { category: "Purchasing Reports", items: ["Purchase Report", "Supplier Report"] },
    { category: "Inventory Reports", items: ["Stock Report", "Stock Movement", "Low Stock Alert"] },
    { category: "Production Reports", items: ["Production Report", "Production Efficiency"] },
    { category: "Sales Reports", items: ["Sales Report", "Revenue Report", "Top Products"] },
    { category: "Logistics Reports", items: ["Delivery Report", "Delivery Performance"] }
  ]

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Reporting & Analytics Center</h2>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Pusat laporan komprehensif lintas departemen perusahaan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportsTree.map((branch, idx) => (
            <div key={idx} className={`rounded-xl shadow-sm border p-6 space-y-4 transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center gap-3 border-b border-slate-700 pb-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm">📊</div>
                <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{branch.category}</h3>
              </div>
              <ul className="space-y-2">
                {branch.items.map((item, i) => (
                  <li key={i} onClick={() => alert(`Membuka analitik: ${item}`)} className={`text-sm cursor-pointer flex items-center gap-2 py-1 px-2 rounded transition-colors ${darkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}>
                    <span className="text-slate-500">├──</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}

// ==========================================
// DASHBOARD UTAMA
// ==========================================
function Dashboard({ darkMode }) {
  const [insight, setInsight] = useState(null)
  const [loadingAI, setLoadingAI] = useState(true)

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/insights')
      .then(res => res.json())
      .then(data => {
        setInsight(data)
        setLoadingAI(false)
      })
      .catch(err => {
        console.error("Gagal memuat AI Insight:", err)
        setLoadingAI(false)
      })
  }, [])

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Command Center & AI Insights</h2>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Ringkasan operasional perusahaan dengan analisis prediktif berbasis Pandas & PostgreSQL.</p>
        </div>

        {/* KARTU STATISTIK UTAMA (DITARIK DARI DATABASE) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-indigo-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Payroll Bulanan</p>
            <p className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {loadingAI ? "Menghitung..." : `Rp ${insight?.total_payroll?.toLocaleString('id-ID') || 0}`}
            </p>
          </div>
          <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-emerald-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Proyeksi Bulan Depan (ML)</p>
            <p className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {loadingAI ? "Menghitung..." : `Rp ${insight?.prediction_next_month?.toLocaleString('id-ID') || 0}`}
            </p>
          </div>
          <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-amber-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Rata-Rata Gaji</p>
            <p className={`text-xl font-bold mt-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {loadingAI ? "Menghitung..." : `Rp ${insight?.avg_salary?.toLocaleString('id-ID', { maximumFractionDigits: 0 }) || 0}`}
            </p>
          </div>
          <div className={`p-5 rounded-xl border shadow-sm border-t-4 border-t-rose-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status Risiko Finansial</p>
            <p className="text-xl font-bold mt-2 text-emerald-500">Normal / Stabil</p>
          </div>
        </div>

        {/* KOTAK AI PREDICTIVE INSIGHT */}
        <div className={`rounded-2xl border p-6 space-y-3 relative overflow-hidden shadow-lg ${darkMode ? 'bg-gradient-to-r from-indigo-950/80 to-slate-900 border-indigo-900/50 text-white' : 'bg-gradient-to-r from-indigo-900 to-slate-900 text-white border-indigo-800'}`}>
          <div className="absolute -right-10 -bottom-10 opacity-10 text-9xl">🤖</div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold bg-indigo-500 text-white rounded-md tracking-wide">AI PREDICTIVE ENGINE</span>
            <span className="text-xs text-indigo-300">Live Database Connected (Pandas)</span>
          </div>
          <h3 className="text-lg font-bold">Rekomendasi Strategis untuk Manajemen</h3>
          <p className="text-sm text-indigo-200 leading-relaxed max-w-4xl">
            {loadingAI ? "Menganalisis data karyawan secara real-time..." : insight?.recommendation}
          </p>
        </div>
      </div>
    </PageTransition>
  )
}

// ==========================================
// UTAMA APLIKASI
// ==========================================
export default function App() {
  const location = useLocation()
  const [darkMode, setDarkMode] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  return (
    <div className={`min-h-screen flex font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Sidebar darkMode={darkMode} />
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* HEADER */}
        <header className={`h-16 border-b flex items-center justify-between px-8 z-10 sticky top-0 shadow-sm transition-colors duration-300 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className={`flex items-center gap-4 border rounded-lg px-3 py-1.5 w-72 transition-colors ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input type="text" placeholder="Cari data, menu, atau laporan..." className={`border-none outline-none text-sm w-full bg-transparent ${darkMode ? 'text-white placeholder-slate-400' : 'text-slate-800'}`} />
          </div>

          <div className="flex items-center gap-6">
            {/* TOMBOL DARK MODE */}
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-lg cursor-pointer transition ${darkMode ? 'bg-slate-800 text-amber-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {darkMode ? '☀️ Terang' : '🌙 Gelap'}
            </button>

            {/* PROFIL ADMINISTRATOR (INTERAKTIF & BISA DIKLIK) */}
            <div className="relative">
              <div onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-3 pl-6 border-l border-slate-700 cursor-pointer select-none">
                <div className="text-right hidden md:block">
                  <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-700'}`}>Administrator</p>
                  <p className="text-xs text-slate-500">Super Admin</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md">A</div>
              </div>

              {/* DROPDOWN MENU PROFIL */}
              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className={`absolute right-0 mt-3 w-48 rounded-xl shadow-2xl border py-2 z-50 ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`}>
                    <div className="px-4 py-2 border-b border-slate-700/50">
                      <p className="text-xs font-bold">Masuk sebagai</p>
                      <p className="text-xs text-indigo-400 font-mono truncate">admin@hzea.erp</p>
                    </div>
                    <button onClick={() => { alert("Membuka Profil Admin"); setShowProfileMenu(false) }} className={`w-full text-left px-4 py-2 text-sm transition ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}>👤 Profil Saya</button>
                    <button onClick={() => { alert("Membuka Pengaturan Sistem"); setShowProfileMenu(false) }} className={`w-full text-left px-4 py-2 text-sm transition ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}>⚙️ Pengaturan Akun</button>
                    <div className="border-t border-slate-700/50 my-1"></div>
                    <button onClick={() => { alert("Berhasil Keluar (Log out)"); setShowProfileMenu(false) }} className="w-full text-left px-4 py-2 text-sm text-rose-500 hover:bg-rose-500/10 transition">🚪 Keluar</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* KONTEN UTAMA ROUTING */}
        <div className="p-8 flex-1 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Dashboard darkMode={darkMode} />} />
              <Route path="/hr" element={<HRModule darkMode={darkMode} />} />
              <Route path="/finance" element={<GenericModule title="Finance & Accounting" description="Aktivitas: Invoice, Pembayaran, Pengeluaran, Pajak." activities={["Invoice / Faktur", "Bukti Transfer / Payment", "Receipt / Kuitansi", "Faktur Pajak"]} darkMode={darkMode} />} />
              <Route path="/purchasing" element={<GenericModule title="Purchasing & Procurement" description="Aktivitas: Purchase Request, Purchase Order, Pembelian, Penerimaan." activities={["PR Document", "Purchase Order (PO)", "Quotation Supplier", "Delivery Order (Penerimaan)"]} darkMode={darkMode} />} />
              <Route path="/inventory" element={<GenericModule title="Warehouse / Inventory" description="Aktivitas: Barang Masuk/Keluar, Stock Opname, Adjustment." activities={["Goods Receipt (Barang Masuk)", "Goods Issue (Barang Keluar)", "Stock Opname", "Adjustment Stok"]} darkMode={darkMode} />} />
              <Route path="/manufacturing" element={<GenericModule title="Manufacturing / Production" description="Aktivitas: Production Order, Penggunaan Bahan, QC Report." activities={["Production Order", "Material Requisition", "Production Report", "QC Report"]} darkMode={darkMode} />} />
              <Route path="/sales" element={<GenericModule title="Sales & CRM" description="Aktivitas: Sales Order, Faktur Penjualan, Pengiriman, Return." activities={["Sales Order (SO)", "Invoice Penjualan", "Delivery Order (Pengiriman)", "Customer Return Form"]} darkMode={darkMode} />} />
              <Route path="/logistics" element={<GenericModule title="Logistics Management" description="Aktivitas: Pengiriman, Ekspedisi, POD, Klaim Kerusakan." activities={["Surat Jalan Pengiriman", "Shipping Document", "Proof of Delivery (POD)", "Damage Report / Klaim"]} darkMode={darkMode} />} />
              <Route path="/marketing" element={<GenericModule title="Marketing & Campaign" description="Aktivitas: Campaign Brief, Promo, Event, Laporan Hasil." activities={["Campaign Brief", "Proposal Promo", "Event Proposal", "Campaign Report"]} darkMode={darkMode} />} />
              <Route path="/reporting" element={<ReportingModule darkMode={darkMode} />} />
            </Routes>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}