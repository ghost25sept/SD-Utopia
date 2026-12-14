const modules = [
  { title: 'Data Siswa', description: 'Identitas dan status administrasi siswa', status: 'Direncanakan' },
  { title: 'Data Guru', description: 'Profil dan penugasan tenaga pendidik', status: 'Direncanakan' },
  { title: 'Kelas', description: 'Rombongan belajar dan tahun ajaran', status: 'Direncanakan' },
  { title: 'Audit Aktivitas', description: 'Jejak perubahan data administratif', status: 'Direncanakan' },
];

export default function App() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">S</span><span>SD Utopia<small>School Operating System</small></span></div>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-item active" href="#overview">Overview</a>
        <a className="nav-item" href="#modules">Modul sistem</a>
        <div className="sidebar-note">Fondasi sistem sekolah yang aman, sederhana, dan mudah dikembangkan.</div>
      </aside>
      <section className="content" id="overview">
        <header className="topbar"><span>Workspace / Overview</span><span className="environment">ENVIRONMENT · DEVELOPMENT</span></header>
        <section className="welcome">
          <p className="eyebrow">SCHOOL DIGITAL OPERATING SYSTEM</p>
          <h1>Selamat datang di <em>SD Utopia.</em></h1>
          <p>Fondasi digital untuk membantu sekolah mengelola administrasi dan kegiatan pendidikan.</p>
        </section>
        <section className="notice">
          <strong>Development preview</strong>
          <span>Ini masih kerangka Phase 1. Belum ada data sekolah atau siswa sungguhan yang tersimpan.</span>
        </section>
        <div className="section-heading" id="modules"><div><p className="eyebrow">CORE FOUNDATION</p><h2>Modul inti</h2></div><span className="count">0 dari 4 aktif</span></div>
        <div className="module-grid">
          {modules.map((module) => <article className="module-card" key={module.title}>
            <div className="module-icon">{module.title.slice(0, 1)}</div>
            <h3>{module.title}</h3><p>{module.description}</p><span className="status">{module.status}</span>
          </article>)}
        </div>
        <footer>SD Utopia · Phase 1 Foundation · Data demonstrasi saja</footer>
      </section>
    </main>
  );
}
