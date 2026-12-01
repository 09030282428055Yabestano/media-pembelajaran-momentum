import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, GraduationCap, Layers, Play, Sparkles, Users } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { UserRole, UserSession } from '../types/learning';

interface AuthLandingProps {
  onLogin: (session: UserSession) => void;
}

export const AuthLanding: React.FC<AuthLandingProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('Andi Pratama');
  const [identifier, setIdentifier] = useState('09030282428055');
  const [institutionOrClass, setInstitutionOrClass] = useState('Fisika Dasar XI-A');
  const [activePreviewCard, setActivePreviewCard] = useState<number>(0);

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === 'student') {
      setName('Andi Pratama');
      setIdentifier('09030282428055');
      setInstitutionOrClass('Fisika Dasar XI-A');
    } else {
      setName('Dr. Siti Rahmawati, M.Pd.');
      setIdentifier('198405122010122003');
      setInstitutionOrClass('Pendidikan Fisika');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const cleanId = identifier.trim() || `${role}-${Date.now()}`;
    onLogin({
      id: role === 'student' && cleanId === '09030282428055' ? 'stu-andi' : role === 'student' && cleanId === '09030282428019' ? 'stu-nadia' : `${role}-${cleanId.replace(/\s+/g, '-').toLowerCase()}`,
      name: name.trim(),
      identifier: cleanId,
      institutionOrClass: institutionOrClass.trim() || (role === 'student' ? 'Fisika Dasar XI-A' : 'Pendidikan Fisika'),
      role,
    });
  };

  const scrollToLogin = (presetRole?: UserRole) => {
    if (presetRole) handleRoleSwitch(presetRole);
    const el = document.getElementById('portal-masuk');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const featureCards = [
    {
      num: '01',
      title: 'Ragam Gaya Belajar',
      desc: 'Pemetaan profil Visual, Auditori, Kinestetik, dan Logis melalui kuisioner peminatan untuk menyesuaikan penyajian materi momentum.',
      accentBg: 'bg-blue-50 text-blue-600',
      icon: Compass,
      detail: 'Materi Bab 1–4 otomatis menampilkan analogi visual, narasi audio, panduan eksperimen, atau penurunan aljabar sesuai gaya belajar Anda.',
    },
    {
      num: '02',
      title: 'Ruang Belajar & Lab PhET',
      desc: 'Alur terarah dari Pretest Esai AI, Modul Adaptif, Video, Simulasi PhET Collision Lab, Game Interaktif, hingga Posttest dengan tombol Next/Back.',
      accentBg: 'bg-sky-50 text-sky-600',
      icon: Layers,
      detail: 'Siswa dapat bolak-balik antar halaman materi dengan mudah sambil melihat capaian KKTP dan peta konsep interaktif.',
    },
    {
      num: '03',
      title: 'Asisten AI & Kolaborasi Kelas',
      desc: 'Penilaian esai otomatis berbasis AI dengan umpan balik konstruktif, Kelas Diskusi, Kelas Online Zoom Meeting, dan Dasbor Dosen/Guru.',
      accentBg: 'bg-indigo-50 text-indigo-600',
      icon: Users,
      detail: 'Dosen dan guru memantau perkembangan Pretest ke Posttest seluruh mahasiswa serta memberi umpan balik langsung.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-white to-[#EFF6FF] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a href="#beranda" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg">
            <BrandLogo size="md" />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#beranda" className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
              Beranda
            </a>
            <a href="#ekosistem" className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
              Ekosistem
            </a>
            <a href="#kurikulum-ringkas" className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
              Kurikulum
            </a>
            <a href="#portal-masuk" className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
              Portal Masuk
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToLogin('student')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
            >
              Mulai Belajar
            </button>
          </div>
        </div>
      </header>

      {/* Hero Split + Portal Masuk */}
      <main>
        <section id="beranda" className="max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Hero Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-blue-600 tracking-wide mb-3">
                Explore, Understand, and Apply Momentum
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.14] mb-5">
                Pembelajaran Fisika Adaptif untuk{' '}
                <span className="text-blue-600">Momentum &amp; Impuls</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
                LearnMomentum memadukan profil gaya belajar individu, ruang belajar bertahap Bab 1–4, simulasi PhET Collision Lab, penilaian esai berbasis AI, kelas diskusi, dan kelas online terintegrasi Zoom untuk siswa, mahasiswa, dosen, dan guru.
              </p>

              {/* Clean metadata strip with typographic separators (zero pills) */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-500 mb-8">
                <span className="font-medium text-slate-700">4 Bab Terstruktur</span>
                <span aria-hidden="true">·</span>
                <span>Pretest &amp; Posttest Esai AI</span>
                <span aria-hidden="true">·</span>
                <span>Simulasi PhET &amp; Lab Virtual</span>
                <span aria-hidden="true">·</span>
                <span>Dasbor Siswa &amp; Dosen</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToLogin('student')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <GraduationCap className="w-4 h-4" />
                  Masuk sebagai Siswa / Mahasiswa
                </button>
                <button
                  type="button"
                  onClick={() => scrollToLogin('teacher')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  Masuk sebagai Dosen / Guru
                </button>
              </div>
            </div>

            {/* Right Login Portal Card */}
            <div id="portal-masuk" className="lg:col-span-5 flex">
              <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">Masuk ke LearnMomentum</h2>
                      <p className="text-xs text-slate-500 mt-1">Pilih peran akun untuk melanjutkan sesi pembelajaran</p>
                    </div>
                  </div>

                  {/* Role Switcher */}
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl mb-6">
                    <button
                      type="button"
                      onClick={() => handleRoleSwitch('student')}
                      className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        role === 'student'
                          ? 'bg-white text-blue-700 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Siswa / Mahasiswa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleSwitch('teacher')}
                      className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        role === 'teacher'
                          ? 'bg-white text-blue-700 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Dosen / Guru
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="login-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {role === 'student' ? 'Nama Lengkap Siswa / Mahasiswa' : 'Nama Lengkap & Gelar Dosen / Guru'}
                      </label>
                      <input
                        id="login-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={role === 'student' ? 'Contoh: Andi Pratama' : 'Contoh: Dr. Siti Rahmawati, M.Pd.'}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="login-id" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {role === 'student' ? 'NIS / NIM' : 'NIP / NIDN'}
                        </label>
                        <input
                          id="login-id"
                          type="text"
                          required
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm font-mono rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label htmlFor="login-class" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {role === 'student' ? 'Kelas / Rombel' : 'Mata Kuliah / Mapel'}
                        </label>
                        <input
                          id="login-class"
                          type="text"
                          required
                          value={institutionOrClass}
                          onChange={(e) => setInstitutionOrClass(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>{role === 'student' ? 'Masuk ke Dasbor Siswa' : 'Masuk ke Dasbor Dosen'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                {/* Quick sample account selector */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 mb-2">Akun contoh siap pakai:</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setRole('student');
                        setName('Andi Pratama');
                        setIdentifier('09030282428055');
                        setInstitutionOrClass('Fisika Dasar XI-A');
                      }}
                      className="text-xs font-medium text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Siswa: Andi Pratama
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRole('student');
                        setName('Nadia Kusuma');
                        setIdentifier('09030282428019');
                        setInstitutionOrClass('Fisika Dasar XI-A');
                      }}
                      className="text-xs font-medium text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Siswa: Nadia Kusuma
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleSwitch('teacher')}
                      className="text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Dosen: Dr. Siti Rahmawati
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Numbered Ecosystem Cards inspired by Adaptive In Diversity */}
        <section id="ekosistem" className="max-w-7xl mx-auto px-6 py-12">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Ekosistem Belajar Adaptif</h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Dirancang agar setiap siswa belajar sesuai gaya kognitifnya sekaligus terhubung dengan bimbingan dosen.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featureCards.map((card, index) => {
              const Icon = card.icon;
              const isExpanded = activePreviewCard === index;
              return (
                <div
                  key={card.num}
                  className={`relative bg-white rounded-2xl border p-7 transition-colors ${
                    isExpanded ? 'border-blue-300 shadow-sm' : 'border-slate-200 hover:border-blue-200'
                  }`}
                >
                  <span className="absolute top-6 right-7 text-3xl font-extrabold text-slate-100 select-none tabular-nums">
                    {card.num}
                  </span>
                  <div className={`w-11 h-11 rounded-xl ${card.accentBg} flex items-center justify-center mb-5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{card.desc}</p>
                  {isExpanded && (
                    <p className="text-xs text-blue-800 bg-blue-50/70 rounded-xl p-3 mb-4 leading-relaxed">
                      {card.detail}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setActivePreviewCard(index)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Fokus aktif' : 'Pelajari konsepnya'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Kurikulum Ringkas Bab 1-4 */}
        <section id="kurikulum-ringkas" className="max-w-7xl mx-auto px-6 py-12 pb-20">
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Struktur Ruang Belajar Bab 1 – 4</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Setiap bab dilengkapi tombol Sebelumnya &amp; Selanjutnya, Pretest &amp; Posttest Esai AI, Video, Simulasi PhET, serta Game Kuis.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToLogin('student')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap self-start"
              >
                <Play className="w-3.5 h-3.5" />
                Coba Bab 1 Sekarang
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { bab: 'Bab 1', judul: 'Konsep Momentum & Impuls', rumus: 'p = m·v  |  I = F·Δt = Δp' },
                { bab: 'Bab 2', judul: 'Hukum Kekekalan Momentum', rumus: "m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'" },
                { bab: 'Bab 3', judul: 'Jenis-Jenis Tumbukan', rumus: "e = -(v₁' - v₂') / (v₁ - v₂)" },
                { bab: 'Bab 4', judul: 'Aplikasi Roket & Keselamatan', rumus: 'F = v_gas·(Δm/Δt)' },
              ].map((item) => (
                <div key={item.bab} className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-4">
                  <div className="text-xs font-semibold text-blue-600 mb-1">{item.bab}</div>
                  <div className="text-sm font-bold text-slate-900 mb-2">{item.judul}</div>
                  <div className="text-xs font-mono text-slate-600 bg-white border border-slate-200/70 rounded-lg px-2.5 py-1.5">
                    {item.rumus}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>LearnMomentum — Ekosistem Pembelajaran Fisika Adaptif</span>
          </div>
          <div>Momentum · Impuls · Tumbukan · Simulasi PhET · Penilaian Esai AI</div>
        </div>
      </footer>
    </div>
  );
};
