import React from 'react';
import { ArrowRight, Award, MessageSquareText, TrendingUp } from 'lucide-react';
import { CHAPTERS_DATA } from '../data/momentumData';
import { ChapterId, StudentRecord } from '../types/learning';

interface ResultsSummaryViewProps {
  student: StudentRecord;
  onOpenChapter: (chapterId: ChapterId) => void;
}

export const ResultsSummaryView: React.FC<ResultsSummaryViewProps> = ({
  student,
  onOpenChapter,
}) => {
  const chapterIds: ChapterId[] = ['bab1', 'bab2', 'bab3', 'bab4'];

  const rows = chapterIds.map((id) => {
    const ch = CHAPTERS_DATA[id];
    const prog = student.chapters[id];
    const pre = prog.pretestScore;
    const post = prog.posttestScore;
    const quiz = prog.quizScore;
    const game = prog.gameScore;

    const availableScores = [post, quiz, game].filter((v): v is number => v !== null);
    const combinedScore =
      availableScores.length > 0
        ? Math.round(availableScores.reduce((a, b) => a + b, 0) / availableScores.length)
        : pre;

    const delta = pre !== null && post !== null ? post - pre : null;
    const status =
      combinedScore === null
        ? 'Belum Mulai'
        : combinedScore >= ch.kktpTarget
        ? 'Tuntas KKTP'
        : 'Perlu Penguatan';

    return {
      id,
      number: ch.number,
      title: ch.shortTitle,
      pre,
      post,
      quiz,
      game,
      combinedScore,
      delta,
      status,
      target: ch.kktpTarget,
    };
  });

  const validPre = rows.map((r) => r.pre).filter((v): v is number => v !== null);
  const validPost = rows.map((r) => r.post).filter((v): v is number => v !== null);
  const validCombined = rows.map((r) => r.combinedScore).filter((v): v is number => v !== null);

  const avgPre = validPre.length ? Math.round(validPre.reduce((a, b) => a + b, 0) / validPre.length) : null;
  const avgPost = validPost.length ? Math.round(validPost.reduce((a, b) => a + b, 0) / validPost.length) : null;
  const avgCombined = validCombined.length
    ? Math.round(validCombined.reduce((a, b) => a + b, 0) / validCombined.length)
    : null;

  return (
    <div className="space-y-6">
      {/* Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Nilai Gabungan Keseluruhan</div>
          <div className="text-3xl font-extrabold text-blue-600 font-mono tabular-nums mt-1.5">
            {avgCombined !== null ? avgCombined : '—'}
            <span className="text-sm font-normal text-slate-400"> / 100</span>
          </div>
          <div className="text-xs text-slate-500 mt-1">Gabungan Pretest, Kuis, Game &amp; Posttest</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Rata-rata Pretest (Esai AI)</div>
          <div className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums mt-1.5">
            {avgPre !== null ? avgPre : '—'}
          </div>
          <div className="text-xs text-slate-500 mt-1">Pengetahuan awal Bab 1–4</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Rata-rata Posttest (Esai AI)</div>
          <div className="text-3xl font-extrabold text-sky-600 font-mono tabular-nums mt-1.5">
            {avgPost !== null ? avgPost : '—'}
          </div>
          <div className="text-xs text-slate-500 mt-1">Penguasaan akhir Bab 1–4</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-medium text-slate-500">Gaya Belajar &amp; KKTP</div>
          <div className="text-xl font-bold text-slate-900 mt-1.5">
            {student.learningProfile.completed ? student.learningProfile.dominantStyle : 'Belum Diisi'}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Tuntas: {rows.filter((r) => r.status === 'Tuntas KKTP').length} dari 4 Bab
          </div>
        </div>
      </div>

      {/* Grafik Perbandingan Pretest vs Posttest Bab 1-4 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span>Grafik Perkembangan Hasil Belajar Bab 1 – Bab 4</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan skor Pretest, Kuis/Game, dan Posttest terhadap batas tuntas KKTP (75).
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-300 inline-block" /> Pretest
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-600 inline-block" /> Posttest
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-sky-400 inline-block" /> Kuis
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-2">
          {rows.map((r) => (
            <div key={r.id} className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-4 flex flex-col justify-between">
              <div className="h-36 flex items-end justify-center gap-3 pb-2 border-b border-slate-200 relative">
                {/* KKTP 75 guideline */}
                <div
                  className="absolute left-0 right-0 border-t border-dashed border-blue-300 pointer-events-none"
                  style={{ bottom: '75%' }}
                  title="KKTP 75"
                />
                <div className="flex flex-col items-center gap-1 w-7">
                  <span className="text-[10px] font-mono text-slate-500 tabular-nums">{r.pre ?? 0}</span>
                  <div
                    className="w-full bg-slate-300 rounded-t-md transition-all"
                    style={{ height: `${Math.max(4, r.pre ?? 0)}%` }}
                  />
                </div>
                <div className="flex flex-col items-center gap-1 w-7">
                  <span className="text-[10px] font-mono text-sky-700 tabular-nums">{r.quiz ?? 0}</span>
                  <div
                    className="w-full bg-sky-400 rounded-t-md transition-all"
                    style={{ height: `${Math.max(4, r.quiz ?? 0)}%` }}
                  />
                </div>
                <div className="flex flex-col items-center gap-1 w-7">
                  <span className="text-[10px] font-mono font-bold text-blue-700 tabular-nums">{r.post ?? 0}</span>
                  <div
                    className="w-full bg-blue-600 rounded-t-md transition-all"
                    style={{ height: `${Math.max(4, r.post ?? 0)}%` }}
                  />
                </div>
              </div>
              <div className="pt-3 text-center">
                <div className="text-xs font-bold text-slate-900">{r.number}</div>
                <div className="text-[11px] text-slate-500 truncate">{r.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabel Rekap Semua Bab */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" />
              <span>Rekap Nilai Tes &amp; Hasil Belajar Semua Materi</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Rincian nilai Pretest, Kuis, Game Interaktif, Posttest, Peningkatan (Δ), dan Status KKTP.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFF] border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-5">Materi Bab</th>
                <th className="py-3.5 px-4 text-right">Pretest AI</th>
                <th className="py-3.5 px-4 text-right">Kuis</th>
                <th className="py-3.5 px-4 text-right">Game</th>
                <th className="py-3.5 px-4 text-right">Posttest AI</th>
                <th className="py-3.5 px-4 text-right">Peningkatan</th>
                <th className="py-3.5 px-4">Status KKTP</th>
                <th className="py-3.5 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-5">
                    <div className="font-semibold text-slate-900">{r.number}: {r.title}</div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                    {r.pre !== null ? r.pre : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                    {r.quiz !== null ? r.quiz : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                    {r.game !== null ? r.game : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-blue-700">
                    {r.post !== null ? r.post : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    {r.delta !== null ? (
                      <span className={r.delta >= 0 ? 'text-emerald-700 font-semibold' : 'text-amber-700'}>
                        {r.delta >= 0 ? `+${r.delta}` : r.delta}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold">
                    <span
                      className={
                        r.status === 'Tuntas KKTP'
                          ? 'text-emerald-700'
                          : r.status === 'Perlu Penguatan'
                          ? 'text-amber-700'
                          : 'text-slate-400'
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(r.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      <span>Buka</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Umpan Balik Dosen / Guru */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 mb-3">
          <MessageSquareText className="w-5 h-5 text-blue-600" />
          <span>Umpan Balik dari Dosen / Guru</span>
        </div>
        {student.teacherFeedbacks && student.teacherFeedbacks.length > 0 ? (
          <div className="space-y-3">
            {student.teacherFeedbacks.map((fb) => (
              <div key={fb.id} className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                  <span className="font-bold text-slate-900">{fb.teacherName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-blue-600 font-semibold">
                    {fb.chapterId === 'umum' ? 'Umpan Balik Umum' : CHAPTERS_DATA[fb.chapterId].number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{new Date(fb.createdAt).toLocaleDateString('id-ID')}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{fb.message}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Belum ada catatan umpan balik tertulis dari Dosen/Guru. Selesaikan Pretest dan Posttest agar dosen dapat meninjau perkembangan Anda.
          </p>
        )}
      </div>
    </div>
  );
};
