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
  Grid,
  Menu,
  X
} from 'lucide-react';
import { 
  isSupabaseConfigured, 
  fetchGallerySupabase, 
  insertGallerySupabase, 
  updateGallerySupabase, 
  deleteGallerySupabase 
} from './supabase';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [programFilter, setProgramFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('all');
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
    
    const newAspirasi = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      message: formData.message,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      status: 'unread'
    };
    
    setListAspirasi([newAspirasi, ...listAspirasi]);
    setFormError('');
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Auto reset submission notice after 4 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  // Village data state
  const [listDukuh] = useState([
    {
      id: 'krajan',
      name: 'Dukuh Krajan',
      desc: 'Wilayah Dukuh Krajan terdiri dari 3 RW dan 11 RT.'
    },
    {
      id: 'sidorejo',
      name: 'Dukuh Sidorejo',
      desc: 'Wilayah Dukuh Sidorejo terdiri dari 1 RW dan 5 RT.'
    },
    {
      id: 'randusari',
      name: 'Dukuh Randusari',
      desc: 'Wilayah Dukuh Randusari terdiri dari 2 RW dan 8 RT.'
    },
    {
      id: 'belik',
      name: 'Dukuh Belik',
      desc: 'Wilayah Dukuh Belik terdiri dari 3 RW dan 14 RT.'
    }
  ]);

  // Work programs state
  const [listProgram, setListProgram] = useState(() => {
    const saved = localStorage.getItem('kkn_programs');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        title: 'Pendampingan UMKM Berbasis Potensi & Keunggulan Desa',
        category: 'ekonomi',
        categoryLabel: 'Ekonomi/UMKM',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Optimalisasi Pengelolaan Usaha Ayam Petelur BUMDes Desa Pendem melalui Pendampingan Manajemen Usaha dan Pemasaran Digital.',
        date: 'Agustus 2026',
        target: 'BUMDes & Pengusaha Telur'
      },
      {
        id: 2,
        title: 'Pendampingan Lembaga Pendidikan Ramah Anak & Pesantren Bebas Kekerasan',
        category: 'pendidikan',
        categoryLabel: 'Pendidikan',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Penyuluhan dilingkungan sekolah (SD/MI/SMP/MTs/SMA/MA/Pondok Pesantren) tentang Anti Bullying dan komunikasi yang baik, serta bimbingan belajar dan mengaji.',
        date: 'Agustus 2026',
        target: 'Siswa, Santri, & Guru'
      },
      {
        id: 3,
        title: 'Penguatan Literasi Digital & Transformasi Teknologi Masyarakat',
        category: 'pendidikan',
        categoryLabel: 'Pendidikan',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Penyuluhan terkait cara bijak menggunakan media sosial untuk kalangan pelajar (SMP/MTs/SMA/MA) dan pemuda Karang Taruna Desa Pendem.',
        date: 'Agustus 2026',
        target: 'Pelajar & Karang Taruna'
      },
      {
        id: 4,
        title: 'Pemberdayaan Ekonomi Kreatif & Kewirausahaan Masyarakat',
        category: 'ekonomi',
        categoryLabel: 'Ekonomi/UMKM',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Penyuluhan pemasaran digital (digital marketing), branding produk kreatif, serta inovasi pengemasan produk komoditas warga.',
        date: 'Agustus 2026',
        target: 'Pelaku Usaha Kreatif'
      },
      {
        id: 5,
        title: 'Peningkatan Kesehatan & Ketahanan Masyarakat Desa',
        category: 'kesehatan',
        categoryLabel: 'Kesehatan',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Ikut andil aktif dalam pelayanan POSYANDU bulanan, pelaksanaan rutinitas senam sehat warga, serta penyediaan pelayanan pengobatan tradisional.',
        date: 'Agustus 2026',
        target: 'Warga & Balita'
      },
      {
        id: 6,
        title: 'Pengelolaan Lingkungan & Desa Berkelanjutan',
        category: 'lingkungan',
        categoryLabel: 'Lingkungan',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Aksi gotong royong kerja bakti bersama warga desa Pendem dan kegiatan bersih-bersih rutin tempat ibadah setempat.',
        date: 'Agustus 2026',
        target: 'Tempat Ibadah & Desa'
      },
      {
        id: 7,
        title: 'Penguatan Administrasi & Tata Kelola Desa Berbasis Digital',
        category: 'ekonomi',
        categoryLabel: 'Ekonomi/UMKM',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Peningkatan dan pendampingan pengelolaan administrasi serta tata kelola berkas kependudukan di balai desa berbasis digital.',
        date: 'Agustus 2026',
        target: 'Perangkat Desa & Staf'
      },
      {
        id: 8,
        title: 'Pemberdayaan Pemuda & Karang Taruna Desa',
        category: 'pendidikan',
        categoryLabel: 'Pendidikan',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Penyelenggaraan penyuluhan kepemimpinan (leadership), public speaking pemuda, serta partisipasi aktif pada kepanitiaan HUT RI.',
        date: 'Agustus 2026',
        target: 'Pemuda & Karang Taruna'
      },
      {
        id: 9,
        title: 'Program Sertifikasi & Pendampingan Administrasi Tanah Wakaf',
        category: 'lingkungan',
        categoryLabel: 'Lingkungan',
        status: 'ongoing',
        statusLabel: 'Berjalan',
        desc: 'Penyuluhan pendampingan terkait perapian sertifikasi tanah, administrasi tanah wakaf demi legalitas hukum yang kuat.',
        date: 'Agustus 2026',
        target: 'Pengurus Wakaf & Desa'
      }
    ];
  });

  // Team members state with official full names, NIM, and Prodi from roster
  const [listTim, setListTim] = useState(() => {
    const defaultTeam = [
      { nim: '231240001370', name: 'Reza Dwi Mahendra', role: 'Kormades', dept: 'S1 Teknik Informatika', photo: '' },
      { nim: '231110003617', name: 'Rachel Aisya Maelani', role: 'Sekretaris', dept: 'S1 Manajemen', photo: '' },
      { nim: '231120002640', name: 'Elsa Siti Nur Azlina', role: 'Bendahara', dept: 'S1 Akuntansi', photo: '' },
      { nim: '231110003657', name: 'Fachrizal Nurfikri Noval Hidayat', role: 'Event Planner', dept: 'S1 Manajemen', photo: '' },
      { nim: '231330001256', name: 'Agus Kurniawan', role: 'Event Planner', dept: 'S2 PGSD', photo: '' },
      { nim: '231310005104', name: 'Abin Nor Ikhsan', role: 'Public Relation', dept: 'S1 Pendidikan Agama Islam', photo: '' },
      { nim: '231330001385', name: 'Natasya Dwi Sabrina', role: 'Public Relation', dept: 'S1 PGSD', photo: '' },
      { nim: '231420000694', name: 'Vanesa Ardelia', role: 'Konsumsi', dept: "S2 Perbankan Syari'ah", photo: '' },
      { nim: '231130001840', name: 'Vera Amelia Putri', role: 'Konsumsi', dept: 'S1 Ekonomi Islam', photo: '' },
      { nim: '221250000460', name: 'Ahmad Nafis Munhamik', role: 'Crew Support', dept: 'S2 Sistem Informasi', photo: '' },
      { nim: '231110003461', name: 'Muhammad Anwar Fais', role: 'Crew Support', dept: 'S1 Manajemen', photo: '' },
      { nim: '231320000792', name: 'Pamela Rachma Abadi', role: 'PDD', dept: 'S1 Pendidikan Bahasa Inggris', photo: '' },
      { nim: '231330001381', name: 'Muhammad Wildanul Aula', role: 'PDD', dept: 'S2 PGSD', photo: '' }
    ];

    const saved = localStorage.getItem('kkn_team');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return defaultTeam.map((def, idx) => {
          const match = parsed.find(p => p.nim === def.nim) || parsed[idx];
          return {
            ...def,
            name: match && match.name ? match.name : def.name,
            role: match && match.role ? match.role : def.role,
            dept: def.dept, // Ensure S2 degree updates take effect
            photo: match && match.photo ? match.photo : def.photo
          };
        });
      } catch (e) {
        return defaultTeam;
      }
    }
    return defaultTeam;
  });

  // Gallery items state
  const [listGaleri, setListGaleri] = useState(() => {
    const saved = localStorage.getItem('kkn_gallery');
    if (saved) return JSON.parse(saved);
    return [];
  });

  // Aspirasi / Messages state
  const [listAspirasi, setListAspirasi] = useState(() => {
    const saved = localStorage.getItem('kkn_aspirasi');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        name: 'Pak Sugeng',
        email: 'Dukuh Krajan, RT 01',
        message: 'Mohon dibantu bimbingan belajar bahasa inggris dasar untuk anak-anak.',
        date: '28 Juli 2026',
        status: 'unread'
      },
      {
        id: 2,
        name: 'Bu Hartini',
        email: 'Dukuh Belik, RT 03',
        message: 'Program penanaman bibit perkebunan sangat membantu.',
        date: '30 Juli 2026',
        status: 'read'
      }
    ];
  });

  // Custom logo state
  const [customLogo, setCustomLogo] = useState(() => {
    return localStorage.getItem('kkn_custom_logo') || '/logo.jpg';
  });

  // Admin login states
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('kkn_admin_logged') === 'true';
  });
  const [adminTab, setAdminTab] = useState('stats');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // Proker form states
  const [newProker, setNewProker] = useState({
    title: '',
    category: 'pendidikan',
    categoryLabel: 'Pendidikan',
    status: 'ongoing',
    statusLabel: 'Berjalan',
    desc: '',
    date: 'Agustus 2026',
    target: ''
  });

  // Gallery form states & notifications
  const [newGallery, setNewGallery] = useState({
    title: '',
    tag: 'Pendidikan',
    path: ''
  });
  const [galleryMsg, setGalleryMsg] = useState({ type: '', text: '' });
  const [editingGalleryIdx, setEditingGalleryIdx] = useState(null);
  const [editGalleryForm, setEditGalleryForm] = useState({ title: '', tag: 'Pendidikan', path: '' });

  const filteredPrograms = programFilter === 'all'
    ? listProgram
    : listProgram.filter(p => p.category === programFilter);

  const filteredGaleri = galleryFilter === 'all'
    ? listGaleri
    : listGaleri.filter(g => g.tag === galleryFilter || (galleryFilter === 'Ekonomi' && (g.tag === 'Ekonomi' || g.tag === 'Ekonomi/UMKM')));

  // Sync helpers
  useEffect(() => {
    localStorage.setItem('kkn_programs', JSON.stringify(listProgram));
  }, [listProgram]);

  useEffect(() => {
    localStorage.setItem('kkn_team', JSON.stringify(listTim));
  }, [listTim]);

  useEffect(() => {
    try {
      localStorage.setItem('kkn_gallery', JSON.stringify(listGaleri));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, [listGaleri]);

  // Initial Supabase gallery sync
  useEffect(() => {
    if (isSupabaseConfigured()) {
      fetchGallerySupabase().then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          setListGaleri(data);
          localStorage.setItem('kkn_gallery', JSON.stringify(data));
        }
      });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('kkn_aspirasi', JSON.stringify(listAspirasi));
  }, [listAspirasi]);

  // Auth functions
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginForm.username === 'admin' && loginForm.password === 'admin123') {
      setIsAdminLoggedIn(true);
      localStorage.setItem('kkn_admin_logged', 'true');
      setLoginError('');
      setLoginForm({ username: '', password: '' });
    } else {
      setLoginError('Username atau kata sandi admin salah!');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.setItem('kkn_admin_logged', 'false');
  };

  // Sync custom logo state
  useEffect(() => {
    if (customLogo && customLogo !== '/logo.jpg') {
      localStorage.setItem('kkn_custom_logo', customLogo);
    }
  }, [customLogo]);

  // Optimized file to base64 converter with Canvas Image Compression
  const handleFileChange = (e, callback) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxDim = 1200;
          let width = img.width;
          let height = img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          const compressed = canvas.toDataURL('image/jpeg', 0.82);
          callback(compressed);
        };
        img.onerror = () => callback(event.target.result);
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  // Proker handlers
  const handleAddProker = (e) => {
    e.preventDefault();
    if (!newProker.title.trim() || !newProker.desc.trim()) return;
    
    let catLabel = 'Pendidikan';
    if (newProker.category === 'ekonomi') catLabel = 'Ekonomi/UMKM';
    else if (newProker.category === 'kesehatan') catLabel = 'Kesehatan';
    else if (newProker.category === 'lingkungan') catLabel = 'Lingkungan';

    const item = {
      ...newProker,
      id: Date.now(),
      categoryLabel: catLabel,
      statusLabel: newProker.status === 'completed' ? 'Selesai' : 'Berjalan'
    };
    setListProgram([...listProgram, item]);
    setNewProker({
      title: '',
      category: 'pendidikan',
      categoryLabel: 'Pendidikan',
      status: 'ongoing',
      statusLabel: 'Berjalan',
      desc: '',
      date: 'Agustus 2026',
      target: ''
    });
  };

  const handleDeleteProker = (id) => {
    setListProgram(listProgram.filter((p) => p.id !== id));
  };

  // Gallery handlers with Supabase cloud sync & LocalStorage fallback
  const handleAddGallery = async (e) => {
    e.preventDefault();
    if (!newGallery.title.trim()) {
      setGalleryMsg({ type: 'error', text: 'Harap isi judul foto terlebih dahulu!' });
      return;
    }
    if (!newGallery.path) {
      setGalleryMsg({ type: 'error', text: 'Harap pilih berkas foto terlebih dahulu!' });
      return;
    }

    try {
      const item = { ...newGallery, id: Date.now() };
      const updated = [item, ...listGaleri];
      setListGaleri(updated);
      localStorage.setItem('kkn_gallery', JSON.stringify(updated));

      if (isSupabaseConfigured()) {
        await insertGallerySupabase(item);
      }

      setNewGallery({ title: '', tag: 'Pendidikan', path: '' });
      setGalleryMsg({ type: 'success', text: 'Foto galeri berhasil diunggah' + (isSupabaseConfigured() ? ' ke Supabase Cloud!' : '!') });
      
      const fileInput = e.target.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';

      setTimeout(() => setGalleryMsg({ type: '', text: '' }), 4000);
    } catch (err) {
      console.error(err);
      setGalleryMsg({ type: 'error', text: 'Gagal menyimpan. Berkas gambar terlalu besar!' });
    }
  };

  const handleDeleteGallery = async (idx) => {
    const targetItem = listGaleri[idx];
    const updated = listGaleri.filter((_, i) => i !== idx);
    setListGaleri(updated);
    localStorage.setItem('kkn_gallery', JSON.stringify(updated));
    if (editingGalleryIdx === idx) setEditingGalleryIdx(null);

    if (isSupabaseConfigured() && targetItem?.id) {
      await deleteGallerySupabase(targetItem.id);
    }
  };

  const handleStartEditGallery = (idx) => {
    setEditingGalleryIdx(idx);
    setEditGalleryForm({ ...listGaleri[idx] });
  };

  const handleSaveEditGallery = async (e, idx) => {
    e.preventDefault();
    if (!editGalleryForm.title.trim()) {
      setGalleryMsg({ type: 'error', text: 'Judul foto tidak boleh kosong!' });
      return;
    }
    if (!editGalleryForm.path) {
      setGalleryMsg({ type: 'error', text: 'Foto tidak boleh kosong!' });
      return;
    }

    try {
      const updated = [...listGaleri];
      updated[idx] = { ...editGalleryForm };
      setListGaleri(updated);
      localStorage.setItem('kkn_gallery', JSON.stringify(updated));

      if (isSupabaseConfigured() && editGalleryForm.id) {
        await updateGallerySupabase(editGalleryForm.id, editGalleryForm);
      }

      setEditingGalleryIdx(null);
      setGalleryMsg({ type: 'success', text: 'Foto galeri berhasil diperbarui!' });
      setTimeout(() => setGalleryMsg({ type: '', text: '' }), 4000);
    } catch (err) {
      console.error(err);
      setGalleryMsg({ type: 'error', text: 'Gagal menyimpan perubahan. Berkas gambar terlalu besar!' });
    }
  };

  const handleCancelEditGallery = () => {
    setEditingGalleryIdx(null);
  };

  // Aspirasi/feedback handlers
  const handleMarkAspirasiRead = (id) => {
    setListAspirasi(listAspirasi.map((a) => (a.id === id ? { ...a, status: 'read' } : a)));
  };

  const handleDeleteAspirasi = (id) => {
    setListAspirasi(listAspirasi.filter((a) => a.id !== id));
  };

  // Member name & photo handler
  const handleUpdateMemberName = (nim, newName) => {
    const updated = listTim.map((m) => (m.nim === nim ? { ...m, name: newName } : m));
    setListTim(updated);
    localStorage.setItem('kkn_team', JSON.stringify(updated));
  };

  const handleUpdateMemberPhoto = (nim, photoBase64) => {
    const updated = listTim.map((m) => (m.nim === nim ? { ...m, photo: photoBase64 } : m));
    setListTim(updated);
    localStorage.setItem('kkn_team', JSON.stringify(updated));
  };

  const handleResetLogo = () => {
    setCustomLogo('/logo.jpg');
    localStorage.removeItem('kkn_custom_logo');
  };

  const navigateToTab = (tabId) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* Navbar Header */}
      <nav className={`navbar ${scrolledNav ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          <a href="#" className="logo-link" onClick={() => navigateToTab('home')}>
            <div className="logo-icon-wrapper" style={{ maxWidth: '44px', height: '44px', padding: 0, margin: 0, justifyContent: 'center', background: 'none' }}>
              <img src={customLogo} alt="Logo" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: '4px' }} />
            </div>
            <div className="logo-text-title">
              <span>KKN PENDEM XXI</span>
              <span className="logo-text-sub">UNISNU JEPARA</span>
            </div>
          </a>

          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-nav-open' : ''}`}>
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
              <button 
                className={`nav-link-btn ${activeTab === 'admin' ? 'active' : ''}`}
                onClick={() => navigateToTab('admin')}
              >
                Login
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
                  <span className="hero-tag">Desa Pendem, Kec. Kembang, Jepara</span>
                  <h1>Peran Kader ASWAJA dalam Pemberdayaan Masyarakat Berbasis Keunggulan Lokal yang Berkelanjutan dan Berdampak</h1>
                  <p>
                    Portal resmi informasi kegiatan Kuliah Kerja Nyata (KKN) UNISNU Jepara Angkatan XXI.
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
                  <span className="stat-number">9 / 38</span>
                  <span className="stat-label">Wilayah RW & RT</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">13</span>
                  <span className="stat-label">Mahasiswa KKN</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">9</span>
                  <span className="stat-label">Program Utama</span>
                </div>
              </div>
            </section>

            {/* Home Features (Intro) */}
            <section className="section">
              <div className="container info-grid">
                <div className="info-img-wrapper">
                  <img src="/teaching.JPG" alt="KKN Mengajar" className="info-img" />
                </div>
                <div className="info-text-card">
                  <span className="section-label">Tentang KKN Pendem</span>
                  <h2 className="section-title" style={{ fontSize: '2rem', textAlign: 'left', marginBottom: '1.25rem' }}>
                    Sinergi & Pengabdian Masyarakat
                  </h2>
                  <p style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                    KKN merupakan wadah pengaplikasian ilmu perkuliahan secara nyata di lapangan. Di Desa Pendem, kami merancang berbagai program dengan pendekatan akademis dan kekeluargaan demi meningkatkan daya cipta lokal.
                  </p>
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
                  Desa Pendem terletak di lereng pegunungan Kecamatan Kembang, Kabupaten Jepara. Memiliki keunggulan utama di sektor pertanian jagung dan peternakan sapi rakyat.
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
                    </div>
                    <h3 className="dukuh-title">{dukuh.name}</h3>
                    <p className="dukuh-desc">{dukuh.desc}</p>
                  </div>
                ))}
              </div>

              {/* Highlight Pertanian Jagung & Peternakan Sapi */}
              <div className="profile-highlight">
                <div style={{ textItems: 'left', textAlign: 'left' }}>
                  <span className="section-label">Potensi Pertanian & Peternakan</span>
                  <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>
                    Sektor Pertanian & Peternakan Desa Pendem
                  </h2>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Desa Pendem memiliki bentang wilayah perbukitan subur yang menjadi sentra utama pertanian tanaman jagung dan peternakan sapi warga. Hasil panen jagung serta peternakan sapi ini menjadi pilar utama mata pencaharian dan perekonomian masyarakat lokal.
                  </p>
                  <p style={{ color: 'var(--text-muted)' }}>
                    Melalui KKN ini, kami berupaya mendampingi para petani jagung dan peternak sapi setempat dalam memperkuat manajemen kelompok tani/ternak, optimasi pengelolaan pakan & pemeliharaan, serta pemberdayaan ekonomi berbasis keunggulan lokal yang berkelanjutan.
                  </p>
                </div>
                <div className="info-img-wrapper" style={{ height: '350px' }}>
                  <img src="/hero-bg.png" alt="Pertanian Jagung & Peternakan Sapi Desa Pendem" className="info-img" style={{ height: '100%', objectFit: 'cover' }} />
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
              </div>

              {/* Gallery Filter Tabs */}
              <div className="filter-bar">
                <button 
                  className={`filter-btn ${galleryFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setGalleryFilter('all')}
                >
                  <Grid size={16} /> Semua Foto
                </button>
                <button 
                  className={`filter-btn ${galleryFilter === 'Pendidikan' ? 'active' : ''}`}
                  onClick={() => setGalleryFilter('Pendidikan')}
                >
                  Pendidikan
                </button>
                <button 
                  className={`filter-btn ${galleryFilter === 'Kesehatan' ? 'active' : ''}`}
                  onClick={() => setGalleryFilter('Kesehatan')}
                >
                  Kesehatan
                </button>
                <button 
                  className={`filter-btn ${galleryFilter === 'Lingkungan' ? 'active' : ''}`}
                  onClick={() => setGalleryFilter('Lingkungan')}
                >
                  Lingkungan
                </button>
                <button 
                  className={`filter-btn ${galleryFilter === 'Ekonomi' ? 'active' : ''}`}
                  onClick={() => setGalleryFilter('Ekonomi')}
                >
                  Ekonomi/UMKM
                </button>
                <button 
                  className={`filter-btn ${galleryFilter === 'Profil Desa' ? 'active' : ''}`}
                  onClick={() => setGalleryFilter('Profil Desa')}
                >
                  Profil Desa
                </button>
              </div>

              {filteredGaleri.length > 0 ? (
                <div className="gallery-grid">
                  {filteredGaleri.map((g, idx) => (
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
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                  Belum ada foto galeri untuk kategori ini.
                </div>
              )}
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
                    <div className="team-avatar-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      {member.photo ? (
                        <img 
                          src={member.photo} 
                          alt={member.name} 
                          style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '50%', border: '4px solid var(--border)' }}
                        />
                      ) : (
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
                      )}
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
        {activeTab === 'admin' && (
          <div className="section animate-fade-in">
            <div className="container">
              <div className="section-header">
                <span className="section-label">Panel Kontrol</span>
                <h2 className="section-title">Portal Admin Website</h2>
                <p className="section-desc">
                  Kelola branding logo utama, informasi program kerja, galeri kegiatan proker, data tim mahasiswa, dan tindak lanjut aspirasi warga.
                </p>
              </div>

              {!isAdminLoggedIn ? (
                /* Login Form */
                <div className="admin-login-container" style={{ maxWidth: '420px', margin: '0 auto', padding: '2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-base)', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ marginBottom: '1rem', textAlign: 'center', fontSize: '1.25rem', fontWeight: '600' }}>Login Admin KKN</h3>
                  {loginError && (
                    <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#b91c1c', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem' }}>
                      {loginError}
                    </div>
                  )}
                  <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="form-group" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <label className="form-label">Username</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="admin"
                        value={loginForm.username}
                        onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <label className="form-label">Kata Sandi</label>
                      <input
                        type="password"
                        className="form-input"
                        placeholder="••••••••"
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
                      Login Masuk
                    </button>
                  </form>
                </div>
              ) : (
                /* Admin Dashboard */
                <div className="admin-dashboard" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                  {/* Dashboard Sidebar - Emojis Removed */}
                  <aside className="admin-sidebar" style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button className={`admin-menu-btn ${adminTab === 'stats' ? 'active' : ''}`} onClick={() => setAdminTab('stats')}>
                      Ringkasan
                    </button>
                    <button className={`admin-menu-btn ${adminTab === 'proker' ? 'active' : ''}`} onClick={() => setAdminTab('proker')}>
                      Kelola Proker
                    </button>
                    <button className={`admin-menu-btn ${adminTab === 'feedback' ? 'active' : ''}`} onClick={() => setAdminTab('feedback')}>
                      Aspirasi Warga ({listAspirasi.filter(a => a.status === 'unread').length})
                    </button>
                    <button className={`admin-menu-btn ${adminTab === 'gallery' ? 'active' : ''}`} onClick={() => setAdminTab('gallery')}>
                      Kelola Galeri
                    </button>
                    <button className={`admin-menu-btn ${adminTab === 'team' ? 'active' : ''}`} onClick={() => setAdminTab('team')}>
                      Kelola Anggota
                    </button>
                    <button className={`admin-menu-btn ${adminTab === 'settings' ? 'active' : ''}`} onClick={() => setAdminTab('settings')}>
                      Pengaturan Web
                    </button>
                    <button className="admin-menu-btn logout" onClick={handleAdminLogout} style={{ marginTop: '1rem', color: '#b91c1c' }}>
                      Keluar (Logout)
                    </button>
                  </aside>

                  {/* Dashboard Content */}
                  <section className="admin-content" style={{ flex: '3 1 600px', backgroundColor: 'var(--bg-base)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '2rem' }}>
                    
                    {adminTab === 'stats' && (
                      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Ringkasan Data Website</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem' }}>
                          <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                            <span style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{listProgram.length}</span>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Program Kerja</p>
                          </div>
                          <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                            <span style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{listAspirasi.length}</span>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Aspirasi Warga</p>
                          </div>
                          <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                            <span style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{listGaleri.length}</span>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Foto Galeri</p>
                          </div>
                          <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                            <span style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{listTim.length}</span>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Jumlah Anggota</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {adminTab === 'proker' && (
                      <div className="animate-fade-in" style={{ textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Management Program Kerja</h3>
                        
                        {/* New Proker Form */}
                        <form onSubmit={handleAddProker} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', marginBottom: '2rem' }}>
                          <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Tambah Program Kerja Baru</span>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label className="form-label">Judul Proker</label>
                              <input type="text" className="form-input" placeholder="Contoh: Digitalisasi Usaha Jamu" value={newProker.title} onChange={(e) => setNewProker({ ...newProker, title: e.target.value })} required />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label className="form-label">Kategori</label>
                              <select className="form-input" value={newProker.category} onChange={(e) => setNewProker({ ...newProker, category: e.target.value })}>
                                <option value="pendidikan">Pendidikan</option>
                                <option value="kesehatan">Kesehatan</option>
                                <option value="lingkungan">Lingkungan</option>
                                <option value="ekonomi">Ekonomi/UMKM</option>
                              </select>
                            </div>
                          </div>
                          <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Keterangan Program</label>
                            <textarea className="form-input" rows="2" placeholder="Deskripsikan proker secara singkat..." value={newProker.desc} onChange={(e) => setNewProker({ ...newProker, desc: e.target.value })} required />
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label className="form-label">Sasaran Program</label>
                              <input type="text" className="form-input" placeholder="Contoh: Pelaku UMKM RT 02" value={newProker.target} onChange={(e) => setNewProker({ ...newProker, target: e.target.value })} required />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label className="form-label">Status Pelaksanaan</label>
                              <select className="form-input" value={newProker.status} onChange={(e) => setNewProker({ ...newProker, status: e.target.value })}>
                                <option value="ongoing">Berjalan</option>
                                <option value="completed">Selesai</option>
                              </select>
                            </div>
                          </div>
                          <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>Tambah Proker</button>
                        </form>

                        {/* List Prokers */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                          <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Daftar Program Terdaftar</span>
                          {listProgram.map((p) => (
                            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                              <div>
                                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{p.title}</span>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.categoryLabel} &bull; {p.target}</p>
                              </div>
                              <button onClick={() => handleDeleteProker(p.id)} style={{ color: '#b91c1c', border: 'none', background: 'none', cursor: 'pointer', padding: '0.5rem' }}>Hapus</button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {adminTab === 'feedback' && (
                      <div className="animate-fade-in" style={{ textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Daftar Aspirasi Warga</h3>
                        {listAspirasi.map((a) => (
                          <div key={a.id} style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', position: 'relative' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                              <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{a.name} <span style={{ fontWeight: 'normal', color: 'var(--text-muted)', fontSize: '0.8rem' }}>({a.email})</span></span>
                              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{a.date}</span>
                            </div>
                            <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>{a.message}</p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              {a.status === 'unread' && (
                                <button className="btn btn-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }} onClick={() => handleMarkAspirasiRead(a.id)}>Mandatkan Dibaca</button>
                              )}
                              <button style={{ border: '1px solid var(--border)', backgroundColor: 'transparent', padding: '0.35rem 0.75rem', fontSize: '0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', color: '#b91c1c' }} onClick={() => handleDeleteAspirasi(a.id)}>Hapus Aspirasi</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {adminTab === 'gallery' && (
                      <div className="animate-fade-in" style={{ textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Upload Dokumentasi Galeri</h3>
                        
                        {galleryMsg.text && (
                          <div style={{
                            padding: '0.75rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            marginBottom: '1rem',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            backgroundColor: galleryMsg.type === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                            color: galleryMsg.type === 'error' ? '#b91c1c' : '#047857',
                            border: galleryMsg.type === 'error' ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(16, 185, 129, 0.2)'
                          }}>
                            {galleryMsg.text}
                          </div>
                        )}

                        <form onSubmit={handleAddGallery} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', marginBottom: '2rem' }}>
                          <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Unggah Foto Kegiatan Baru</span>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label className="form-label">Judul Foto</label>
                              <input type="text" className="form-input" placeholder="Contoh: Diskusi Bersama Ibu PKK" value={newGallery.title} onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })} required />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label className="form-label">Label Kategori</label>
                              <select className="form-input" value={newGallery.tag} onChange={(e) => setNewGallery({ ...newGallery, tag: e.target.value })}>
                                <option value="Pendidikan">Pendidikan</option>
                                <option value="Kesehatan">Kesehatan</option>
                                <option value="Lingkungan">Lingkungan</option>
                                <option value="Ekonomi">Ekonomi/UMKM</option>
                                <option value="Profil Desa">Profil Desa</option>
                              </select>
                            </div>
                          </div>
                          
                          <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Pilih Berkas Foto Dari HP / Perangkat</label>
                            <input 
                              type="file" 
                              accept="image/*" 
                              onChange={(e) => handleFileChange(e, (base64) => setNewGallery({ ...newGallery, path: base64 }))} 
                              style={{ padding: '0.25rem 0' }} 
                            />
                            {newGallery.path && (
                              <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <img src={newGallery.path} alt="Preview" style={{ height: '80px', borderRadius: '4px', border: '1px solid var(--border)' }} />
                                <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: '600' }}>✓ Foto siap diunggah</span>
                              </div>
                            )}
                          </div>
                          
                          <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>Upload & Simpan Foto</button>
                        </form>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.85rem' }}>
                          {listGaleri.map((g, idx) => (
                            editingGalleryIdx === idx ? (
                              <div key={idx} style={{ gridColumn: '1 / -1', padding: '1rem', border: '2px solid var(--primary)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-base)', marginBottom: '0.5rem' }}>
                                <h4 style={{ fontSize: '0.95rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>Edit Foto Galeri #{idx + 1}</h4>
                                <form onSubmit={(e) => handleSaveEditGallery(e, idx)} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                      <label className="form-label">Judul Foto</label>
                                      <input 
                                        type="text" 
                                        className="form-input" 
                                        value={editGalleryForm.title} 
                                        onChange={(e) => setEditGalleryForm({ ...editGalleryForm, title: e.target.value })} 
                                        required 
                                      />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                      <label className="form-label">Label Kategori</label>
                                      <select 
                                        className="form-input" 
                                        value={editGalleryForm.tag} 
                                        onChange={(e) => setEditGalleryForm({ ...editGalleryForm, tag: e.target.value })}
                                      >
                                        <option value="Pendidikan">Pendidikan</option>
                                        <option value="Kesehatan">Kesehatan</option>
                                        <option value="Lingkungan">Lingkungan</option>
                                        <option value="Ekonomi">Ekonomi/UMKM</option>
                                        <option value="Profil Desa">Profil Desa</option>
                                      </select>
                                    </div>
                                  </div>
                                  
                                  <div className="form-group" style={{ marginBottom: 0 }}>
                                    <label className="form-label">Ganti Berkas Foto (Opsional)</label>
                                    <input 
                                      type="file" 
                                      accept="image/*" 
                                      onChange={(e) => handleFileChange(e, (base64) => setEditGalleryForm({ ...editGalleryForm, path: base64 }))} 
                                      style={{ padding: '0.25rem 0' }} 
                                    />
                                    {editGalleryForm.path && (
                                      <img src={editGalleryForm.path} alt="Preview" style={{ height: '70px', marginTop: '0.5rem', borderRadius: '4px', border: '1px solid var(--border)' }} />
                                    )}
                                  </div>

                                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button type="submit" className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>Simpan Perubahan</button>
                                    <button type="button" onClick={handleCancelEditGallery} className="btn" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', border: '1px solid var(--border)', backgroundColor: 'transparent' }}>Batal</button>
                                  </div>
                                </form>
                              </div>
                            ) : (
                              <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: 'var(--bg-base)' }}>
                                <img src={g.path} alt={g.title} style={{ width: '100%', height: '90px', objectFit: 'cover' }} />
                                <div style={{ padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                  <span style={{ fontSize: '0.75rem', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={g.title}>{g.title}</span>
                                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                    <button onClick={() => handleStartEditGallery(idx)} style={{ color: 'var(--primary)', border: 'none', background: 'none', cursor: 'pointer', padding: 0, fontSize: '0.75rem', fontWeight: '600' }}>Edit</button>
                                    <button onClick={() => handleDeleteGallery(idx)} style={{ color: '#b91c1c', border: 'none', background: 'none', cursor: 'pointer', padding: 0, fontSize: '0.75rem', fontWeight: '600' }}>Hapus</button>
                                  </div>
                                </div>
                              </div>
                            )
                          ))}
                        </div>
                      </div>
                    )}

                    {adminTab === 'team' && (
                      <div className="animate-fade-in" style={{ textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Manajemen Nama & Foto Anggota KKN</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                          Kelola dan lengkapi Nama Lengkap serta Foto Profil untuk 13 anggota KKN Desa Pendem di bawah ini:
                        </p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {listTim.map((member) => (
                            <div key={member.nim} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', justifyContent: 'space-between', flexWrap: 'wrap', backgroundColor: 'var(--bg-base)' }}>
                              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: '1 1 320px' }}>
                                <div style={{ width: '52px', height: '52px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0, border: '2px solid var(--border)' }}>
                                  {member.photo ? (
                                    <img src={member.photo} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                  ) : (
                                    <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{member.name.charAt(0)}</span>
                                  )}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flexGrow: 1 }}>
                                  <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>Nama Lengkap Anggota:</label>
                                  <input 
                                    type="text" 
                                    className="form-input" 
                                    value={member.name} 
                                    onChange={(e) => handleUpdateMemberName(member.nim, e.target.value)}
                                    placeholder="Masukkan Nama Lengkap"
                                    style={{ fontSize: '0.9rem', padding: '0.4rem 0.75rem', fontWeight: '600' }}
                                  />
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{member.role} &bull; {member.dept}</span>
                                </div>
                              </div>
                              
                              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <label style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0.4rem 0.85rem', fontSize: '0.8rem', backgroundColor: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontWeight: '600' }}>
                                  Ganti Foto
                                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleFileChange(e, (base64) => handleUpdateMemberPhoto(member.nim, base64))} />
                                </label>
                                {member.photo && (
                                  <button style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', border: '1px solid var(--border)', backgroundColor: 'transparent', color: '#b91c1c', cursor: 'pointer', borderRadius: 'var(--radius-sm)', fontWeight: '600' }} onClick={() => handleUpdateMemberPhoto(member.nim, '')}>Hapus Foto</button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {adminTab === 'settings' && (
                      <div className="animate-fade-in" style={{ textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Pengaturan Branding Website</h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                          <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Logo Website Kustom</span>
                          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            <div style={{ height: '70px', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
                              <img src={customLogo} alt="Logo" style={{ maxHeight: '100%', maxWidth: '140px', objectFit: 'contain' }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              <label style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem 1rem', fontSize: '0.8rem', backgroundColor: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontWeight: '500' }}>
                                Upload Logo Baru (Base64)
                                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleFileChange(e, (base64) => setCustomLogo(base64))} />
                              </label>
                              <button style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', border: '1px solid var(--border)', backgroundColor: 'transparent', color: '#b91c1c', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }} onClick={handleResetLogo}>Reset ke Logo Bawaan</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  </section>
                </div>
              )}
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
                  <p className="contact-card-value">kknpendem26@gmail.com</p>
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
              <span className="footer-logo-sub">UNISNU JEPARA ANGKATAN XXI</span>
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
                  Dikelola oleh Tim KKN Pendem XXI UNISNU Jepara.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>Sistem Informasi Desa Pendem - Kec. Kembang - Kabupaten Jepara</span>
          <span>Dibuat oleh Tim KKN UNISNU XXI</span>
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
