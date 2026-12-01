import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Sparkles,
  Video,
} from 'lucide-react';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { AuthLanding } from './components/AuthLanding';
import { BrandLogo } from './components/BrandLogo';
import { ChapterWorkspace } from './components/ChapterWorkspace';
import { CurriculumView } from './components/CurriculumView';
import { DiscussionClassView } from './components/DiscussionClassView';
import { LearningStyleQuiz } from './components/LearningStyleQuiz';
import { OnlineZoomClassView } from './components/OnlineZoomClassView';
import { ResultsSummaryView } from './components/ResultsSummaryView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { CHAPTERS_DATA, createEmptyChapterProgress } from './data/momentumData';
import {
  ChapterId,
  ChapterProgress,
  LearningProfile,
  LearningStep,
  StudentRecord,
  UserSession,
  WorkspaceState,
  ZoomSession,
} from './types/learning';

type ActiveTab =
  | 'dashboard'
  | 'curriculum'
  | 'learning-style'
  | 'study-room'
  | 'results'
  | 'discussions'
  | 'zoom';

const SESSION_STORAGE_KEY = 'learnmomentum_session_v1';

export default function App() {
  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as UserSession) : null;
    } catch {
      return null;
    }
  });

  const [workspace, setWorkspace] = useState<WorkspaceState>({
    students: [],
    discussions: [],
    meetings: [],
  });
  const [loadingState, setLoadingState] = useState<boolean>(true);

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [activeChapter, setActiveChapter] = useState<ChapterId>('bab1');
  const [activeStep, setActiveStep] = useState<LearningStep>('pretest');

  const [aiDrawerOpen, setAiDrawerOpen] = useState<boolean>(false);
  const [aiPrefillPrompt, setAiPrefillPrompt] = useState<string | undefined>(undefined);

  const fetchWorkspace = async () => {
    try {
      const res = await fetch('/api/state');
      if (res.ok) {
        const data = (await res.json()) as WorkspaceState;
        setWorkspace(data);
      }
    } catch (err) {
      console.error('Gagal memuat workspace state:', err);
    } finally {
      setLoadingState(false);
    }
  };

  useEffect(() => {
    fetchWorkspace();
  }, []);

  const syncStudentToServer = async (record: StudentRecord) => {
    setWorkspace((prev) => {
      const exists = prev.students.some((s) => s.id === record.id);
      const nextStudents = exists
        ? prev.students.map((s) => (s.id === record.id ? record : s))
        : [record, ...prev.students];
      return { ...prev, students: nextStudents };
    });

    try {
      await fetch('/api/students/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error('Gagal sinkronisasi data siswa:', err);
    }
  };

  const handleLogin = async (nextSession: UserSession) => {
    setSession(nextSession);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextSession));
    setActiveTab('dashboard');

    if (nextSession.role === 'student') {
      const existing = workspace.students.find(
        (s) => s.id === nextSession.id || s.identifier === nextSession.identifier
      );
      if (!existing) {
        const newStudent: StudentRecord = {
          id: nextSession.id,
          name: nextSession.name,
          identifier: nextSession.identifier,
          className: nextSession.institutionOrClass,
          learningProfile: {
            completed: false,
            dominantStyle: 'Visual',
            scores: { Visual: 0, Auditori: 0, Kinestetik: 0, Logis: 0 },
            interestTopic: 'Keselamatan Otomotif (Airbag & Zona Remuk)',
            completedAt: '',
          },
          chapters: createEmptyChapterProgress(),
          teacherFeedbacks: [],
          lastActiveAt: new Date().toISOString(),
        };
        await syncStudentToServer(newStudent);
      }
    }
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setActiveTab('dashboard');
  };

  if (!session) {
    return <AuthLanding onLogin={handleLogin} />;
  }

  // Active student record (for student role)
  const currentStudent: StudentRecord =
    workspace.students.find(
      (s) => s.id === session.id || (session.identifier && s.identifier === session.identifier)
    ) || {
      id: session.id,
      name: session.name,
      identifier: session.identifier,
      className: session.institutionOrClass,
      learningProfile: {
        completed: false,
        dominantStyle: 'Visual',
        scores: { Visual: 0, Auditori: 0, Kinestetik: 0, Logis: 0 },
        interestTopic: 'Keselamatan Otomotif (Airbag & Zona Remuk)',
        completedAt: '',
      },
      chapters: createEmptyChapterProgress(),
      teacherFeedbacks: [],
      lastActiveAt: new Date().toISOString(),
    };

  const handleSaveLearningProfile = async (nextProfile: LearningProfile) => {
    const updated: StudentRecord = {
      ...currentStudent,
      learningProfile: nextProfile,
      lastActiveAt: new Date().toISOString(),
    };
    await syncStudentToServer(updated);
  };

  const handleUpdateChapterProgress = async (
    chapterId: ChapterId,
    patch: Partial<ChapterProgress>
  ) => {
    const updated: StudentRecord = {
      ...currentStudent,
      chapters: {
        ...currentStudent.chapters,
        [chapterId]: {
          ...currentStudent.chapters[chapterId],
          ...patch,
        },
      },
      lastActiveAt: new Date().toISOString(),
    };
    await syncStudentToServer(updated);
  };

  const handleCreateDiscussion = async (payload: {
    chapterId: ChapterId | 'umum';
    title: string;
    content: string;
  }) => {
    const res = await fetch('/api/discussions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        authorName: session.name,
        authorRole: session.role,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setWorkspace((prev) => ({
        ...prev,
        discussions: [data.thread, ...prev.discussions],
      }));
    }
  };

  const handleAddReply = async (threadId: string, content: string) => {
    const res = await fetch(`/api/discussions/${threadId}/replies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        authorName: session.name,
        authorRole: session.role,
        content,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setWorkspace((prev) => ({
        ...prev,
        discussions: prev.discussions.map((d) => (d.id === threadId ? data.thread : d)),
      }));
    }
  };

  const handleCreateMeeting = async (payload: Omit<ZoomSession, 'id'>) => {
    const res = await fetch('/api/meetings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      setWorkspace((prev) => ({
        ...prev,
        meetings: [data.meeting, ...prev.meetings],
      }));
    }
  };

  const handleDeleteMeeting = async (id: string) => {
    const res = await fetch(`/api/meetings/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setWorkspace((prev) => ({
        ...prev,
        meetings: prev.meetings.filter((m) => m.id !== id),
      }));
    }
  };

  const handleSendTeacherFeedback = async (payload: {
    studentId: string;
    chapterId: ChapterId | 'umum';
    message: string;
  }) => {
    const res = await fetch('/api/students/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        teacherName: session.name,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setWorkspace((prev) => ({
        ...prev,
        students: prev.students.map((s) => (s.id === data.student.id ? data.student : s)),
      }));
    }
  };

  const openChapter = (chapId: ChapterId, step: LearningStep = 'pretest') => {
    setActiveChapter(chapId);
    setActiveStep(step);
    setActiveTab('study-room');
  };

  const openAiTutor = (prefillPrompt?: string) => {
    setAiPrefillPrompt(prefillPrompt);
    setAiDrawerOpen(true);
  };

  const studentNav: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Dasbor', icon: LayoutDashboard },
    { id: 'curriculum', label: 'CP, TP, KKTP & Peta Konsep', icon: Compass },
    { id: 'learning-style', label: 'Gaya Belajar', icon: Sparkles },
    { id: 'study-room', label: 'Ruang Belajar', icon: BookOpen },
    { id: 'results', label: 'Hasil Belajar', icon: Award },
    { id: 'discussions', label: 'Kelas Diskusi', icon: MessageSquare },
    { id: 'zoom', label: 'Kelas Zoom', icon: Video },
  ];

  const teacherNav: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Dasbor Dosen', icon: LayoutDashboard },
    { id: 'curriculum', label: 'CP, TP, KKTP & Peta Konsep', icon: Compass },
    { id: 'study-room', label: 'Pratinjau Bab 1–4', icon: BookOpen },
    { id: 'discussions', label: 'Kelas Diskusi', icon: MessageSquare },
    { id: 'zoom', label: 'Kelas Zoom', icon: Video },
  ];

  const navItems = session.role === 'teacher' ? teacherNav : studentNav;
  const activeZoom =
    workspace.meetings.find((m) => m.status === 'Berlangsung') || workspace.meetings[0];

  const computeChapterCompletion = (chapId: ChapterId) => {
    const p = currentStudent.chapters[chapId];
    let done = 0;
    if (p.pretestSubmitted) done += 1;
    if (p.modulCompleted) done += 1;
    if (p.videoCompleted) done += 1;
    if (p.simulasiCompleted) done += 1;
    if (p.quizScore !== null || p.gameScore !== null) done += 1;
    if (p.posttestSubmitted) done += 1;
    return Math.round((done / 6) * 100);
  };

  return (
    <div className="min-h-screen bg-[#F4F8FF] text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="cursor-pointer focus:outline-none"
          >
            <BrandLogo size="sm" />
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-800">{session.name}</span>
            <span aria-hidden="true">·</span>
            <span>{session.role === 'teacher' ? 'Dosen / Guru' : 'Siswa / Mahasiswa'}</span>
            <span aria-hidden="true">·</span>
            <span>{session.institutionOrClass}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openAiTutor()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Asisten AI</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Workspace Navigation Bar */}
        <div className="border-t border-slate-100 bg-[#FAFBFD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {loadingState ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
            Memuat ekosistem LearnMomentum...
          </div>
        ) : (
          <>
            {/* DASHBOARD */}
            {activeTab === 'dashboard' && session.role === 'teacher' && (
              <TeacherDashboard
                teacherName={session.name}
                students={workspace.students}
                discussionCount={workspace.discussions.length}
                meetingCount={workspace.meetings.length}
                onSendFeedback={handleSendTeacherFeedback}
              />
            )}

            {activeTab === 'dashboard' && session.role === 'student' && (
              <div className="space-y-6">
                {/* Student Welcome Hero */}
                <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <div className="text-xs font-semibold text-blue-100">
                      Dasbor Belajar Adaptif · {currentStudent.className}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold">
                      Selamat Datang, {currentStudent.name}
                    </h1>
                    <p className="text-sm text-blue-50 leading-relaxed">
                      {currentStudent.learningProfile.completed
                        ? `Profil belajar Anda: ${currentStudent.learningProfile.dominantStyle} dengan peminatan "${currentStudent.learningProfile.interestTopic}". Seluruh modul Bab 1–4 dan Asisten AI telah disesuaikan untuk Anda.`
                        : 'Lengkapi Kuisioner Gaya Belajar & Peminatan terlebih dahulu agar materi modul, simulasi, dan Asisten AI beradaptasi optimal dengan cara belajar Anda.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {!currentStudent.learningProfile.completed && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('learning-style')}
                        className="px-5 py-3 rounded-xl bg-white text-blue-700 hover:bg-blue-50 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Isi Kuisioner Gaya Belajar
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openChapter('bab1', 'pretest')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/25 hover:bg-slate-900/35 border border-white/30 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Mulai Ruang Belajar Bab 1</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Chapter Cards Grid (Bab 1 - 4) */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900">Ruang Belajar Bab 1 – Bab 4</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('curriculum')}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      Lihat CP, TP, KKTP &amp; Peta Konsep →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(['bab1', 'bab2', 'bab3', 'bab4'] as ChapterId[]).map((cid) => {
                      const chap = CHAPTERS_DATA[cid];
                      const prog = currentStudent.chapters[cid];
                      const pct = computeChapterCompletion(cid);
                      return (
                        <div
                          key={cid}
                          className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-blue-600">{chap.number}</span>
                              <span className="font-mono font-semibold text-slate-500 tabular-nums">
                                {pct}% Selesai
                              </span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 leading-snug">
                              {chap.title}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-2">{chap.subtitle}</p>

                            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-600 rounded-full transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>

                            <div className="pt-1 flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-slate-500 font-mono tabular-nums">
                              <span>Pre: {prog.pretestScore ?? '—'}</span>
                              <span aria-hidden="true">·</span>
                              <span>Kuis: {prog.quizScore ?? '—'}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-blue-700 font-semibold">
                                Post: {prog.posttestScore ?? '—'}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => openChapter(cid, 'pretest')}
                            className="w-full py-2.5 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <span>Buka {chap.number}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Zoom Class + Umpan Balik Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-blue-600 mb-1">
                        Kelas Online Zoom Meeting
                      </div>
                      {activeZoom ? (
                        <>
                          <h3 className="text-lg font-bold text-slate-900">{activeZoom.title}</h3>
                          <p className="text-xs text-slate-500 mt-1">
                            {activeZoom.dateLabel} · {activeZoom.timeLabel} · {activeZoom.hostName}
                          </p>
                          <div className="mt-3 text-xs font-mono text-slate-700 bg-[#F8FAFF] border border-slate-200/80 rounded-xl p-3">
                            Meeting ID: <strong>{activeZoom.meetingId}</strong> · Passcode:{' '}
                            <strong>{activeZoom.passcode}</strong>
                          </div>
                        </>
                      ) : (
                        <p className="text-sm text-slate-500">Belum ada jadwal Zoom aktif.</p>
                      )}
                    </div>
                    {activeZoom && (
                      <div className="flex items-center gap-3">
                        <a
                          href={activeZoom.zoomUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Gabung Zoom</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setActiveTab('zoom')}
                          className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Semua Jadwal →
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-blue-600 mb-1">
                        Umpan Balik &amp; Rekap Hasil Belajar
                      </div>
                      {currentStudent.teacherFeedbacks && currentStudent.teacherFeedbacks.length > 0 ? (
                        <div className="space-y-2 mt-2">
                          <div className="text-xs font-bold text-slate-900">
                            {currentStudent.teacherFeedbacks[0].teacherName}
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed bg-[#F8FAFF] border border-slate-200/80 rounded-xl p-3.5">
                            {currentStudent.teacherFeedbacks[0].message}
                          </p>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                          Selesaikan Pretest dan Posttest Esai AI di Bab 1–4 untuk mendapatkan evaluasi otomatis AI sekaligus catatan umpan balik dari dosen/guru Anda.
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveTab('results')}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        Lihat Rekap Nilai Bab 1–4 →
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('discussions')}
                        className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        Buka Kelas Diskusi →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CURRICULUM & CONCEPT MAP */}
            {activeTab === 'curriculum' && (
              <CurriculumView onOpenChapter={(cid) => openChapter(cid, 'pretest')} />
            )}

            {/* LEARNING STYLE QUESTIONNAIRE */}
            {activeTab === 'learning-style' && (
              <LearningStyleQuiz
                profile={currentStudent.learningProfile}
                onSaveProfile={handleSaveLearningProfile}
                onGoToChapter={() => openChapter('bab1', 'pretest')}
              />
            )}

            {/* STUDY ROOM (CHAPTER 1-4) */}
            {activeTab === 'study-room' && (
              <ChapterWorkspace
                chapterId={activeChapter}
                activeStep={activeStep}
                learningProfile={currentStudent.learningProfile}
                chapterProgress={currentStudent.chapters[activeChapter]}
                onChangeChapter={(cid) => setActiveChapter(cid)}
                onChangeStep={(step) => setActiveStep(step)}
                onUpdateProgress={handleUpdateChapterProgress}
                onOpenAiTutor={openAiTutor}
              />
            )}

            {/* RESULTS SUMMARY */}
            {activeTab === 'results' && (
              <ResultsSummaryView
                student={currentStudent}
                onOpenChapter={(cid) => openChapter(cid, 'posttest')}
              />
            )}

            {/* DISCUSSIONS */}
            {activeTab === 'discussions' && (
              <DiscussionClassView
                session={session}
                discussions={workspace.discussions}
                onCreateThread={handleCreateDiscussion}
                onAddReply={handleAddReply}
              />
            )}

            {/* ONLINE ZOOM MEETINGS */}
            {activeTab === 'zoom' && (
              <OnlineZoomClassView
                session={session}
                meetings={workspace.meetings}
                onCreateMeeting={handleCreateMeeting}
                onDeleteMeeting={handleDeleteMeeting}
              />
            )}
          </>
        )}
      </main>

      {/* AI Study Assistant Drawer */}
      <AiTutorDrawer
        open={aiDrawerOpen}
        onClose={() => setAiDrawerOpen(false)}
        studentName={session.name}
        learningStyle={currentStudent.learningProfile.dominantStyle}
        chapterTitle={`${CHAPTERS_DATA[activeChapter].number}: ${CHAPTERS_DATA[activeChapter].title}`}
        initialPrompt={aiPrefillPrompt}
      />
    </div>
  );
}
