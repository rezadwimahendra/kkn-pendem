import { useState, useEffect } from 'react';
import { 
  Home, 
  MapPin, 
  BookOpen, 
  Image as ImageIcon, 
  Users, 
  Mail, 
  Sun, 
  Moon, 
  ArrowUp, 
  CheckCircle,
  Clock, 
  Heart,
  Droplets,
  Compass,
  Check,
  Send,
  Calendar,
  Grid
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [programFilter, setProgramFilter] = useState('all');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrolledNav, setScrolledNav] = useState(false);
  
  // Gallery Lightbox state
  const [lightboxImg, setLightboxImg] = useState(null);
  const [lightboxCaption, setLightboxCaption] = useState('');

  // Contact Form state & validation
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Handle dark mode changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Add border/shadow to nav on scroll
      if (window.scrollY > 50) {
        setScrolledNav(true);
      } else {
        setScrolledNav(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Semua kolom form wajib diisi!');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Auto reset submission notice after 4 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  // Village data
  const listDukuh = [
    {
      id: 'krajan',
      name: 'Dukuh Krajan',
      badge: 'Pusat Kegiatan',
      desc: 'Merupakan pusat administrasi Desa Pendem. Memiliki akses langsung ke Balai Desa, fasilitas umum, dan posko koordinasi utama mahasiswa KKN UNISNU.'
    },
    {
      id: 'sidorejo',
      name: 'Dukuh Sidorejo',
      badge: 'Perkebunan Kopi',
      desc: 'Terletak di dataran yang lebih tinggi dengan lanskap perbukitan. Dikenal dengan keramahan warganya dan potensi agro-wisata perkebunan kopi lokal.'
    },
    {
      id: 'randusari',
      name: 'Dukuh Randusari',
      badge: 'Sawah Terasering',
      desc: 'Dukuh dengan ciri khas lanskap sawah terasering yang elok. Menjadi target program pemetaan batas wilayah dan konservasi alam berkelanjutan.'
    },
    {
      id: 'belik',
      name: 'Dukuh Belik',
      badge: 'Sumber Mata Air',
      desc: 'Dekat dengan aliran air bersih alami dari pegunungan Muria (Air Terjun Sumanding). Menjadi sentra ketahanan pangan pertanian sayur mayur desa.'
    }
  ];

  // Work programs data
  const listProgram = [
    {
      id: 1,
      title: 'Pojok Literasi & Bimbingan Belajar Dusun',
      category: 'pendidikan',
      categoryLabel: 'Pendidikan',
      status: 'completed',
      statusLabel: 'Selesai',
      desc: 'Pengaktifan kembali ruang baca masyarakat, penyaluran donasi buku, bimbingan belajar gratis untuk anak SD, serta edukasi kreativitas sejak dini.',
      date: '12 - 18 Juli 2026',
      target: 'Anak-anak SD'
    },
    {
      id: 2,
      title: 'Sosialisasi Stunting dan Gizi Seimbang',
      category: 'kesehatan',
      categoryLabel: 'Kesehatan',
      status: 'completed',
      statusLabel: 'Selesai',
      desc: 'Penyuluhan interaktif bersama bidan desa untuk ibu balita tentang pencegahan stunting, pemantauan KIA di Posyandu, serta pembuatan PMT (Pemberian Makanan Tambahan) sehat.',
      date: '20 - 22 Juli 2026',
      target: 'Ibu & Balita'
    },
    {
      id: 3,
      title: 'Konservasi Lahan Hijau Desa',
      category: 'lingkungan',
      categoryLabel: 'Lingkungan',
      status: 'completed',
      statusLabel: 'Selesai',
      desc: 'Penanaman puluhan bibit pohon buah-buahan (alpukat dan nangka) di area pekarangan kosong rawan longsor, serta pembuatan spot komposting limbah organik pertanian.',
      date: '24 - 26 Juli 2026',
      target: 'Warga & Lingkungan'
    },
    {
      id: 4,
      title: 'Digitalisasi UMKM & Pelatihan Branding Kopi Lokal',
      category: 'ekonomi',
      categoryLabel: 'Ekonomi/UMKM',
      status: 'ongoing',
      statusLabel: 'Berjalan',
      desc: 'Pelatihan pemasaran produk kopi bubuk khas Desa Pendem lewat media sosial, pembuatan Google Business Profile, dan redesain kemasan agar bernilai jual tinggi.',
      date: '29 Juli - Selesai',
      target: 'Komunitas UMKM Kopi'
    },
    {
      id: 5,
      title: 'Festival Anak Sholeh & Lomba Keagamaan',
      category: 'pendidikan',
      categoryLabel: 'Pendidikan',
      status: 'ongoing',
      statusLabel: 'Berjalan',
      desc: 'Penyelenggaraan serangkaian lomba keagamaan antar TPQ se-Desa Pendem (adzan, hafalan surat pendek, mewarnai kaligrafi) di Masjid Jami\' Baiturrahman.',
      date: '1 - 3 Agustus 2026',
      target: 'Santri TPQ'
    },
    {
      id: 6,
      title: 'Pembersihan Saluran Air Irigasi Sumanding',
      category: 'lingkungan',
      categoryLabel: 'Lingkungan',
      status: 'completed',
      statusLabel: 'Selesai',
      desc: 'Kerja bakti gotong royong membersihkan saluran air irigasi yang tersumbat agar aliran air terjun Sumanding lancar menuju persawahan warga Dukuh Belik.',
      date: '15 Juli 2026',
      target: 'Saluran Irigasi'
    }
  ];

  // Team representation
  const listTim = [
    { name: 'Ahmad Fauzan', role: 'Koordinator Desa (Kordes)', dept: 'S1 Teknik Informatika' },
    { name: 'Lailatul Fitri', role: 'Sekretaris', dept: 'S1 Manajemen' },
    { name: 'Rizky Syahputra', role: 'Bendahara', dept: 'S1 Akuntansi' },
    { name: 'Dwi Cahyo', role: 'Hubungan Masyarakat', dept: 'S1 Ilmu Komunikasi' },
    { name: 'Siti Aminah', role: 'Divisi Acara & Program', dept: 'S1 Pendidikan Agama Islam' },
    { name: 'Budi Santoso', role: 'Publikasi & Dokumentasi', dept: 'S1 Desain Komunikasi Visual' },
    { name: 'Evi Lestari', role: 'Divisi Kesehatan', dept: 'S1 Keperawatan' },
    { name: 'Farhan Hidayat', role: 'Logistik & Sarana Prasarana', dept: 'S1 Hukum Keluarga Islam' }
  ];

  // Gallery items matching local public assets
  const listGaleri = [
    { title: 'Bimbingan Belajar Siswa SDN Pendem', tag: 'Pendidikan', path: '/teaching.png' },
    { title: 'Terasering Sawah Dukuh Randusari', tag: 'Profil Desa', path: '/hero-bg.png' },
    { title: 'Pembersihan Irigasi Air Terjun Sumanding', tag: 'Lingkungan', path: '/waterfall.png' },
  ];

  const filteredPrograms = programFilter === 'all'
    ? listProgram
    : listProgram.filter(p => p.category === programFilter);

  const navigateToTab = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* Navbar Header */}
      <nav className={`navbar ${scrolledNav ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          <a href="#" className="logo-link" onClick={() => navigateToTab('home')}>
            <div className="logo-icon-wrapper">
              <Compass size={24} />
            </div>
            <div className="logo-text-title">
              <span>KKN PENDEM 2026</span>
              <span className="logo-text-sub">UNISNU JEPARA</span>
            </div>
          </a>

          <ul className="nav-links">
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'home' ? 'active' : ''}`}
                onClick={() => navigateToTab('home')}
              >
                Beranda
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'profil' ? 'active' : ''}`}
                onClick={() => navigateToTab('profil')}
              >
                Profil Desa
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'program' ? 'active' : ''}`}
                onClick={() => navigateToTab('program')}
              >
                Program Kerja
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'galeri' ? 'active' : ''}`}
                onClick={() => navigateToTab('galeri')}
              >
                Galeri
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'tim' ? 'active' : ''}`}
                onClick={() => navigateToTab('tim')}
              >
                Tim Kami
              </button>
            </li>
            <li>
              <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Ganti mode warna">
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content Area */}
      <main style={{ flexGrow: 1 }}>
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="hero">
              <div className="container">
                <div className="hero-overlay-card">
                  <span className="hero-tag">Kecamatan Kembang, Jepara</span>
                  <h1>Mengabdi dengan Hati, Membangun Desa Pendem</h1>
                  <p>
                    Portal resmi informasi kegiatan Kuliah Kerja Nyata (KKN) UNISNU Jepara Angkatan 2026. Sinergi mahasiswa dan masyarakat menuju desa mandiri dan lestari.
                  </p>
                  <div className="hero-actions">
                    <button className="btn btn-primary" onClick={() => navigateToTab('program')}>
                      <BookOpen size={18} /> Lihat Program Kerja
                    </button>
                    <button className="btn btn-secondary" onClick={() => navigateToTab('profil')}>
                      <MapPin size={18} /> Jelajahi Profil Desa
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats Bar */}
            <section className="stats-bar">
              <div className="container stats-grid">
                <div className="stat-card">
                  <span className="stat-number">4</span>
                  <span className="stat-label">Wilayah Dukuh</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">6+</span>
                  <span className="stat-label">Program Utama</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">8</span>
                  <span className="stat-label">Mahasiswa UNISNU</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Dedikasi Masyarakat</span>
                </div>
              </div>
            </section>

            {/* Home Features (Intro) */}
            <section className="section">
              <div className="container info-grid">
                <div className="info-img-wrapper">
                  <img src="/teaching.png" alt="KKN Mengajar" className="info-img" />
                </div>
                <div className="info-text-card">
                  <span className="section-label">Tentang KKN Pendem</span>
                  <h2 className="section-title" style={{ fontSize: '2rem', textAlign: 'left', marginBottom: '1.25rem' }}>
                    Sinergi & Pengabdian Masyarakat
                  </h2>
                  <p style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                    KKN merupakan wadah pengaplikasian ilmu perkuliahan secara nyata di lapangan. Di Desa Pendem, kami merancang berbagai program dengan pendekatan akademis dan kekeluargaan demi meningkatkan daya cipta lokal.
                  </p>
                  
                  <div className="info-bullet">
                    <div className="info-bullet-icon">
                      <Heart size={20} />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <div className="info-bullet-title">Pemberdayaan Berkelanjutan</div>
                      <div className="info-bullet-desc">Fokus program tidak hanya dampak sesaat, melainkan transfer pengetahuan agar masyarakat dapat mengembangkannya secara mandiri.</div>
                    </div>
                  </div>

                  <div className="info-bullet">
                    <div className="info-bullet-icon">
                      <Droplets size={20} />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <div className="info-bullet-title">Pelestarian Sumber Daya Desa</div>
                      <div className="info-bullet-desc">Menjaga keasrian alam pegunungan Desa Pendem serta revitalisasi sistem irigasi sumur air bersih Sumanding.</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Spotlight Program */}
            <section className="section section-alt">
              <div className="container">
                <div className="section-header">
                  <span className="section-label">Fokus Utama Kegiatan</span>
                  <h2 className="section-title">Program Kerja Teranyar</h2>
                  <p className="section-desc">Upaya strategis kami yang berpusat pada optimalisasi potensi perkebunan dan peningkatan literasi.</p>
                </div>

                <div className="programs-grid" style={{ marginBottom: '3rem' }}>
                  {listProgram.slice(3, 5).map((p) => (
                    <div key={p.id} className="program-card">
                      <div className={`program-accent-bar ${p.category}`}></div>
                      <div className="program-body">
                        <div className="program-meta">
                          <span className={`program-category-badge ${p.category}`}>{p.categoryLabel}</span>
                          <span className="program-status">
                            <span className={`status-dot ${p.status}`}></span>
                            {p.statusLabel}
                          </span>
                        </div>
                        <h3 className="program-title">{p.title}</h3>
                        <p className="program-desc">{p.desc}</p>
                        <div className="program-footer">
                          <span className="program-date-wrapper">
                            <Calendar size={14} />
                            {p.date}
                          </span>
                          <span className="program-target">{p.target}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ textAlign: 'center' }}>
                  <button className="btn btn-primary" onClick={() => navigateToTab('program')}>
                    Lihat Semua Program Kerja
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Profil Desa Tab */}
        {activeTab === 'profil' && (
          <div className="section animate-fade-in">
            <div className="container">
              <div className="section-header">
                <span className="section-label">Mengenal Wilayah</span>
                <h2 className="section-title">Selayang Pandang Desa Pendem</h2>
                <p className="section-desc">
                  Desa Pendem terletak di lereng pegunungan Kecamatan Kembang, Kabupaten Jepara. Dikenal dengan tatanan terasering persawahan dan keteduhan alamnya yang asri.
                </p>
              </div>

              {/* Dukuh Cards */}
              <div className="dukuh-grid">
                {listDukuh.map((dukuh) => (
                  <div key={dukuh.id} className="dukuh-card">
                    <div className="dukuh-header">
                      <div className="dukuh-icon">
                        <MapPin size={20} />
                      </div>
                      <span className="dukuh-badge">{dukuh.badge}</span>
                    </div>
                    <h3 className="dukuh-title">{dukuh.name}</h3>
                    <p className="dukuh-desc">{dukuh.desc}</p>
                  </div>
                ))}
              </div>

              {/* Highlight Potensi Sumanding */}
              <div className="profile-highlight">
                <div style={{ textItems: 'left', textAlign: 'left' }}>
                  <span className="section-label">Potensi Sumber Daya Air</span>
                  <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>
                    Air Terjun Sumanding & Pertanian Terasering
                  </h2>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Air terjun Sumanding merupakan anugerah alam yang menjadi andalan sistem pasokan pengairan Desa Pendem. Saluran irigasi yang meliuk di perbukitan dialokasikan secara merinci untuk memasok kebutuhan sawah warga secara swadaya kelompok tani.
                  </p>
                  <p style={{ color: 'var(--text-muted)' }}>
                    Melalui KKN ini, kami membantu penguatan kebersihan ekosistem aliran air tersebut, membebaskannya dari limbah plastik, serta melestarikan keasrian alam setempat agar terus mengalir menghidupi persawahan di Krajan dan Belik.
                  </p>
                </div>
                <div className="info-img-wrapper" style={{ height: '350px' }}>
                  <img src="/waterfall.png" alt="Air Terjun Sumanding" className="info-img" style={{ height: '100%' }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Program Kerja Tab */}
        {activeTab === 'program' && (
          <div className="section animate-fade-in">
            <div className="container">
              <div className="section-header">
                <span className="section-label">Kegiatan Utama KKN</span>
                <h2 className="section-title">Program Pengabdian Kerja</h2>
                <p className="section-desc">
                  Tabel rencana dan perwujudan aksi nyata mahasiswa KKN UNISNU Jepara di bidang sosial kemasyarakatan, literasi, sanitasi, dan ekonomi.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="filter-bar">
                <button 
                  className={`filter-btn ${programFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setProgramFilter('all')}
                >
                  <Grid size={16} /> Semua Program
                </button>
                <button 
                  className={`filter-btn ${programFilter === 'pendidikan' ? 'active' : ''}`}
                  onClick={() => setProgramFilter('pendidikan')}
                >
                  Pendidikan
                </button>
                <button 
                  className={`filter-btn ${programFilter === 'kesehatan' ? 'active' : ''}`}
                  onClick={() => setProgramFilter('kesehatan')}
                >
                  Kesehatan
                </button>
                <button 
                  className={`filter-btn ${programFilter === 'lingkungan' ? 'active' : ''}`}
                  onClick={() => setProgramFilter('lingkungan')}
                >
                  Lingkungan
                </button>
                <button 
                  className={`filter-btn ${programFilter === 'ekonomi' ? 'active' : ''}`}
                  onClick={() => setProgramFilter('ekonomi')}
                >
                  Ekonomi/UMKM
                </button>
              </div>

              {/* Programs Display */}
              {filteredPrograms.length > 0 ? (
                <div className="programs-grid">
                  {filteredPrograms.map((p) => (
                    <div key={p.id} className="program-card">
                      <div className={`program-accent-bar ${p.category}`}></div>
                      <div className="program-body">
                        <div className="program-meta">
                          <span className={`program-category-badge ${p.category}`}>{p.categoryLabel}</span>
                          <span className="program-status">
                            <span className={`status-dot ${p.status}`}></span>
                            {p.statusLabel}
                          </span>
                        </div>
                        <h3 className="program-title">{p.title}</h3>
                        <p className="program-desc">{p.desc}</p>
                        <div className="program-footer">
                          <span className="program-date-wrapper">
                            <Calendar size={14} />
                            {p.date}
                          </span>
                          <span className="program-target">{p.target}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                  Belum ada program kerja untuk kategori ini.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Galeri Tab */}
        {activeTab === 'galeri' && (
          <div className="section animate-fade-in">
            <div className="container">
              <div className="section-header">
                <span className="section-label">Dokumentasi Aksi</span>
                <h2 className="section-title">Galeri Kegiatan</h2>
                <p className="section-desc">
                  Kumpulan momen gotong royong dan kebersamaan mahasiswa KKN UNISNU 2026 bersama warga Desa Pendem. Klik gambar untuk memperbesar rincian.
                </p>
              </div>

              <div className="gallery-grid">
                {listGaleri.map((g, idx) => (
                  <div 
                    key={idx} 
                    className="gallery-item"
                    onClick={() => {
                      setLightboxImg(g.path);
                      setLightboxCaption(g.title);
                    }}
                  >
                    <img src={g.path} alt={g.title} className="gallery-img" />
                    <div className="gallery-overlay">
                      <span className="gallery-tag">{g.tag}</span>
                      <h3 className="gallery-title">{g.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tim KKN Tab */}
        {activeTab === 'tim' && (
          <div className="section animate-fade-in">
            <div className="container">
              <div className="section-header">
                <span className="section-label">Di Balik Layar</span>
                <h2 className="section-title">Anggota Kelompok KKN</h2>
                <p className="section-desc">
                  Mahasiswa Universitas Islam Nahdlatul Ulama (UNISNU) Jepara yang bertugas melaksanakan pengabdian masyarakat di Desa Pendem.
                </p>
              </div>

              <div className="team-grid">
                {listTim.map((member, idx) => (
                  <div key={idx} className="team-card">
                    <div className="team-avatar-wrapper">
                      <div className="team-avatar" style={{
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        fontWeight: '700',
                        fontFamily: 'var(--font-heading)'
                      }}>
                        {member.name.charAt(0)}
                      </div>
                    </div>
                    <span className="team-role">{member.role}</span>
                    <h3 className="team-name">{member.name}</h3>
                    <p className="team-dept">{member.dept}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>UNISNU Jepara</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Village Contact Feedback Section */}
      <section className="section section-alt" id="feedback-form">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info" style={{ textAlign: 'left' }}>
              <div>
                <span className="section-label">Hubungi Kami</span>
                <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                  Kirim Masukan & Saran Warga
                </h2>
                <p style={{ color: 'var(--text-muted)' }}>
                  Aspirasi dan saran dari warga Desa Pendem sangat berharga bagi kami untuk menyempurnakan implementasi program kerja KKN yang sedang berjalan.
                </p>
              </div>

              <div className="contact-card">
                <div className="contact-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="contact-card-title">Posko Utama KKN</h4>
                  <p className="contact-card-value">RT 03 / RW 06, Dukuh Krajan, Desa Pendem, Kec. Kembang, Jepara</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon-wrapper">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="contact-card-title">Surel Kontak</h4>
                  <p className="contact-card-value">kkn.pendem@unisnu.ac.id</p>
                </div>
              </div>
            </div>

            <div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                {formSubmitted && (
                  <div className="form-submit-alert success">
                    <CheckCircle size={18} />
                    <span>Terima kasih! Pesan Anda telah tersimpan dengan aman.</span>
                  </div>
                )}
                {formError && (
                  <div className="form-submit-alert" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#b91c1c', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                    <span>{formError}</span>
                  </div>
                )}

                <div className="form-group-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="warga-name">Nama Lengkap</label>
                    <input 
                      type="text" 
                      id="warga-name" 
                      className="form-input" 
                      placeholder="Contoh: Pak Budi"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="warga-email">Asal Dukuh / RT</label>
                    <input 
                      type="text" 
                      id="warga-email" 
                      className="form-input" 
                      placeholder="Contoh: Dukuh Belik, RT 03"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="warga-msg">Kritik, Saran, atau Aspirasi</label>
                  <textarea 
                    id="warga-msg" 
                    rows="4" 
                    className="form-input" 
                    placeholder="Tuliskan masukan Anda tentang program kerja KKN Pendem..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    style={{ resize: 'vertical' }}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={16} /> Kirim Masukan Warga
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Area */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand" style={{ textAlign: 'left' }}>
            <span className="footer-logo-title">
              <span>KKN DESA PENDEM</span>
              <span className="footer-logo-sub">UNISNU JEPARA ANGKATAN 2026</span>
            </span>
            <p className="footer-desc">
              Bakti mahasiswa UNISNU Jepara dalam mengoptimalkan potensi lokal kearifan Desa Pendem demi kesejahteraan berkelanjutan.
            </p>
          </div>

          <div style={{ textAlign: 'left' }}>
            <h4 className="footer-section-title">Navigasi Link</h4>
            <ul className="footer-links">
              <li>
                <button className="footer-link-btn" onClick={() => navigateToTab('home')}>Beranda</button>
              </li>
              <li>
                <button className="footer-link-btn" onClick={() => navigateToTab('profil')}>Profil Desa</button>
              </li>
              <li>
                <button className="footer-link-btn" onClick={() => navigateToTab('program')}>Program Kerja</button>
              </li>
            </ul>
          </div>

          <div style={{ textAlign: 'left' }}>
            <h4 className="footer-section-title">Dukungan Publikasi</h4>
            <ul className="footer-links">
              <li>
                <span className="footer-desc" style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                  Dikelola oleh Kelompok Kamanunggalan KKN Pendem. Hak Cipta &copy; 2026.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>Sistem Informasi Desa Pendem - Kec. Kembang - Kabupaten Jepara</span>
          <span>Dibuat oleh Tim KKN UNISNU 2026</span>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="lightbox animate-fade-in" onClick={() => setLightboxImg(null)}>
          <div className="lightbox-content-wrapper" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close-btn" onClick={() => setLightboxImg(null)} aria-label="Tutup foto">
              &times;
            </button>
            <img src={lightboxImg} alt={lightboxCaption} className="lightbox-img" />
            <div className="lightbox-caption">
              <h3>{lightboxCaption}</h3>
            </div>
          </div>
        </div>
      )}

      {/* Back to top button */}
      <button 
        className={`back-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Kembali ke atas"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}

export default App;
