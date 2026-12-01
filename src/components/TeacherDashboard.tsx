import React, { useState } from 'react';
import { Eye, MessageSquarePlus, Search, Send, Users } from 'lucide-react';
import { CHAPTERS_DATA } from '../data/momentumData';
import { ChapterId, StudentRecord } from '../types/learning';

interface TeacherDashboardProps {
  teacherName: string;
  students: StudentRecord[];
  discussionCount: number;
  meetingCount: number;
  onSendFeedback: (payload: {
    studentId: string;
    chapterId: ChapterId | 'umum';
    message: string;
  }) => Promise<void>;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  teacherName,
  students,
  discussionCount,
  meetingCount,
  onSendFeedback,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  const [feedbackChapter, setFeedbackChapter] = useState<ChapterId | 'umum'>('bab1');
  const [feedbackText, setFeedbackText] = useState('');
  const [sending, setSending] = useState(false);

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.identifier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.className.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedStudent =
    students.find((s) => s.id === selectedStudentId) || filteredStudents[0] || students[0];

  const getStudentAveragePost = (stu: StudentRecord): number | null => {
    const scores = (['bab1', 'bab2', 'bab3', 'bab4'] as ChapterId[])
      .map((id) => stu.chapters[id].posttestScore)
      .filter((v): v is number => v !== null);
    if (!scores.length) return null;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  };

  const allPostScores = students
    .map(getStudentAveragePost)
    .filter((v): v is number => v !== null);
  const classAvgPost = allPostScores.length
    ? Math.round(allPostScores.reduce((a, b) => a + b, 0) / allPostScores.length)
    : null;
  const tuntasCount = allPostScores.filter((v) => v >= 75).length;

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !feedbackText.trim()) return;
    setSending(true);
    try {
      await onSendFeedback({
        studentId: selectedStudent.id,
        chapterId: feedbackChapter,
        message: feedbackText.trim(),
      });
      setFeedbackText('');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="text-xs font-semibold text-blue-600 mb-1">Dasbor Pemantauan Dosen / Guru</div>
        <h2 className="text-2xl font-bold text-slate-900">Selamat Datang, {teacherName}</h2>
        <p className="text-sm text-slate-600 mt-1">
          Pantau profil gaya belajar siswa/mahasiswa, hasil penilaian esai AI (Pretest &amp; Posttest Bab 1–4), ketercapaian KKTP, dan kirim umpan balik personal.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Total Siswa / Mahasiswa</div>
          <div className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums mt-1.5">
            {students.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">Terdaftar di ekosistem LearnMomentum</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Rata-rata Posttest Kelas</div>
          <div className="text-3xl font-extrabold text-blue-600 font-mono tabular-nums mt-1.5">
            {classAvgPost !== null ? classAvgPost : '—'}
          </div>
          <div className="text-xs text-slate-500 mt-1">Target ketuntasan KKTP ≥ 75</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Peserta Tuntas KKTP</div>
          <div className="text-3xl font-extrabold text-emerald-700 font-mono tabular-nums mt-1.5">
            {tuntasCount}
            <span className="text-sm font-normal text-slate-400"> / {students.length}</span>
          </div>
          <div className="text-xs text-slate-500 mt-1">Berdasarkan rata-rata Posttest AI</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Aktivitas Kelas</div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums mt-1.5">
            {discussionCount} Diskusi · {meetingCount} Zoom
          </div>
          <div className="text-xs text-slate-500 mt-1">Forum &amp; kelas sinkron aktif</div>
        </div>
      </div>

      {/* Main Split: Student List Table + Selected Student Essay & Feedback Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Rekap Kemajuan Siswa / Mahasiswa</span>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama atau NIM..."
                className="pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFF] border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Nama &amp; NIM/NIS</th>
                  <th className="py-3 px-3">Gaya Belajar</th>
                  <th className="py-3 px-3 text-right">Bab 1</th>
                  <th className="py-3 px-3 text-right">Bab 2</th>
                  <th className="py-3 px-3 text-right">Bab 3</th>
                  <th className="py-3 px-3 text-right">Bab 4</th>
                  <th className="py-3 px-4 text-right">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredStudents.map((stu) => {
                  const isSelected = selectedStudent?.id === stu.id;
                  return (
                    <tr
                      key={stu.id}
                      onClick={() => setSelectedStudentId(stu.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{stu.name}</div>
                        <div className="text-slate-500 font-mono">
                          {stu.identifier} · {stu.className}
                        </div>
                      </td>
                      <td className="py-3 px-3 font-medium text-blue-700">
                        {stu.learningProfile.completed ? stu.learningProfile.dominantStyle : 'Belum isi'}
                      </td>
                      {(['bab1', 'bab2', 'bab3', 'bab4'] as ChapterId[]).map((cid) => {
                        const c = stu.chapters[cid];
                        const score = c.posttestScore ?? c.quizScore ?? c.pretestScore;
                        return (
                          <td key={cid} className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                            {score !== null ? score : '—'}
                          </td>
                        );
                      })}
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedStudentId(stu.id)}
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Tinjau</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Inspector & Feedback Form */}
        {selectedStudent && (
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
            <div>
              <div className="text-xs font-semibold text-blue-600">Detail Peserta Didik</div>
              <h3 className="text-lg font-bold text-slate-900">{selectedStudent.name}</h3>
              <div className="text-xs text-slate-500 mt-0.5">
                {selectedStudent.identifier} · {selectedStudent.className} · Gaya Belajar:{' '}
                <strong className="text-slate-800">
                  {selectedStudent.learningProfile.completed
                    ? selectedStudent.learningProfile.dominantStyle
                    : 'Belum Mengisi'}
                </strong>
              </div>
              {selectedStudent.learningProfile.interestTopic && (
                <div className="text-xs text-slate-500 mt-0.5">
                  Peminatan: {selectedStudent.learningProfile.interestTopic}
                </div>
              )}
            </div>

            {/* Chapter breakdown */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-800">Ringkasan Nilai Bab 1–4</div>
              <div className="grid grid-cols-2 gap-2.5">
                {(['bab1', 'bab2', 'bab3', 'bab4'] as ChapterId[]).map((cid) => {
                  const prog = selectedStudent.chapters[cid];
                  return (
                    <div key={cid} className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-3 text-xs">
                      <div className="font-bold text-slate-900 mb-1">{CHAPTERS_DATA[cid].number}</div>
                      <div className="flex justify-between text-slate-600 font-mono tabular-nums">
                        <span>Pretest:</span>
                        <span>{prog.pretestScore ?? '—'}</span>
                      </div>
                      <div className="flex justify-between text-slate-600 font-mono tabular-nums">
                        <span>Kuis/Game:</span>
                        <span>
                          {prog.quizScore ?? '—'} / {prog.gameScore ?? '—'}
                        </span>
                      </div>
                      <div className="flex justify-between text-blue-700 font-bold font-mono tabular-nums">
                        <span>Posttest:</span>
                        <span>{prog.posttestScore ?? '—'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Latest AI-graded Essay preview */}
            {selectedStudent.chapters.bab1.posttestEvaluations[0] && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5 text-xs">
                <div className="font-bold text-slate-900">Contoh Jawaban Esai &amp; Evaluasi AI (Bab 1)</div>
                <p className="text-slate-600 italic">
                  "{selectedStudent.chapters.bab1.posttestEvaluations[0].answer}"
                </p>
                <div className="text-blue-700 font-semibold">
                  Skor AI: {selectedStudent.chapters.bab1.posttestEvaluations[0].score}/100 ·{' '}
                  {selectedStudent.chapters.bab1.posttestEvaluations[0].masteryLevel}
                </div>
              </div>
            )}

            {/* Send Lecturer Feedback */}
            <form onSubmit={handleFeedbackSubmit} className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <MessageSquarePlus className="w-4 h-4 text-blue-600" />
                <span>Kirim Umpan Balik Dosen / Guru</span>
              </div>
              <select
                value={feedbackChapter}
                onChange={(e) => setFeedbackChapter(e.target.value as ChapterId | 'umum')}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
              >
                <option value="umum">Umpan Balik Umum</option>
                <option value="bab1">Bab 1: Momentum &amp; Impuls</option>
                <option value="bab2">Bab 2: Kekekalan Momentum</option>
                <option value="bab3">Bab 3: Jenis Tumbukan</option>
                <option value="bab4">Bab 4: Aplikasi Teknologi</option>
              </select>
              <textarea
                rows={3}
                required
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder={`Tulis catatan umpan balik untuk ${selectedStudent.name}...`}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                type="submit"
                disabled={sending || !feedbackText.trim()}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sending ? 'Mengirim...' : 'Kirim Umpan Balik'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
