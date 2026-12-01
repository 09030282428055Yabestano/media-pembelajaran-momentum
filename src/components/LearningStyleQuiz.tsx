import React, { useState } from 'react';
import { CheckCircle2, Compass, ArrowRight, RotateCcw } from 'lucide-react';
import { INTEREST_TOPICS, LEARNING_STYLE_QUESTIONS } from '../data/momentumData';
import { LearningProfile, LearningStyle } from '../types/learning';

interface LearningStyleQuizProps {
  profile: LearningProfile;
  onSaveProfile: (nextProfile: LearningProfile) => void;
  onGoToChapter: () => void;
}

const STYLE_DESCRIPTIONS: Record<LearningStyle, { title: string; summary: string; strategy: string }> = {
  Visual: {
    title: 'Pembelajar Visual',
    summary: 'Anda paling cepat memahami konsep fisika melalui diagram vektor, grafik F-t, peta konsep, dan animasi lintasan benda.',
    strategy: 'LearnMomentum menonjolkan sketsa vektor, grafik interaktif, dan visualisasi PhET di tiap modul Bab 1–4 Anda.',
  },
  Auditori: {
    title: 'Pembelajar Auditori',
    summary: 'Anda menangkap makna fisika dengan optimal melalui penjelasan naratif, diskusi lisan, video pembelajaran, dan tanya jawab.',
    strategy: 'LearnMomentum menyediakan ringkasan lisan (fitur dengar audio), panduan langkah verbal, dan rekomendasi sesi diskusi & Zoom.',
  },
  Kinestetik: {
    title: 'Pembelajar Kinestetik',
    summary: 'Anda belajar paling efektif dengan memanipulasi variabel secara langsung, melakukan eksperimen simulasi, dan tantangan game.',
    strategy: 'LearnMomentum mengutamakan eksperimen langsung di Lab Virtual, PhET Collision Lab, dan misi Game Momentum Target.',
  },
  Logis: {
    title: 'Pembelajar Logis-Analitis',
    summary: 'Anda unggul dalam penurunan rumus matematis, analisis satuan, konsistensi tanda vektor (+/-), dan pemecahan soal bertingkat.',
    strategy: 'LearnMomentum menampilkan penurunan persamaan, pembuktian aljabar, serta verifikasi numerik di setiap sub-materi.',
  },
};

export const LearningStyleQuiz: React.FC<LearningStyleQuizProps> = ({
  profile,
  onSaveProfile,
  onGoToChapter,
}) => {
  const [answers, setAnswers] = useState<Record<string, LearningStyle>>({});
  const [interestTopic, setInterestTopic] = useState<string>(
    profile.interestTopic || INTEREST_TOPICS[0]
  );
  const [editing, setEditing] = useState<boolean>(!profile.completed);

  const allAnswered = Object.keys(answers).length === LEARNING_STYLE_QUESTIONS.length;

  const handleSelect = (qId: string, style: LearningStyle) => {
    setAnswers((prev) => ({ ...prev, [qId]: style }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;

    const scores: Record<LearningStyle, number> = {
      Visual: 0,
      Auditori: 0,
      Kinestetik: 0,
      Logis: 0,
    };

    Object.values(answers).forEach((st) => {
      scores[st] += 1;
    });

    const dominantStyle = (Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      'Visual') as LearningStyle;

    onSaveProfile({
      completed: true,
      dominantStyle,
      scores,
      interestTopic,
      completedAt: new Date().toISOString(),
    });
    setEditing(false);
  };

  const activeInfo = STYLE_DESCRIPTIONS[profile.dominantStyle || 'Visual'];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Kuisioner Gaya Belajar &amp; Peminatan</h2>
            <p className="text-sm text-slate-600 mt-1">
              Hasil kuisioner ini menyesuaikan pendekatan modul Bab 1–4 dan gaya penjelasan Asisten AI LearnMomentum Anda.
            </p>
          </div>
          {profile.completed && !editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer whitespace-nowrap self-start"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Isi Ulang Kuisioner
            </button>
          )}
        </div>

        {profile.completed && !editing ? (
          <div className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-sky-600 text-white p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-xs font-semibold text-blue-100">Profil Gaya Belajar Dominan Anda</div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">{activeInfo.title}</h3>
                  <p className="text-sm text-blue-50 leading-relaxed">{activeInfo.summary}</p>
                  <p className="text-xs text-blue-100 pt-2">
                    Peminatan Konteks: <strong className="text-white">{profile.interestTopic}</strong>
                  </p>
                </div>
                <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 min-w-[220px]">
                  <div className="text-xs font-semibold text-blue-100 mb-2.5">Sebaran Skor Gaya Belajar</div>
                  <div className="space-y-2">
                    {(['Visual', 'Auditori', 'Kinestetik', 'Logis'] as LearningStyle[]).map((st) => {
                      const val = profile.scores[st] || 0;
                      const pct = Math.round((val / LEARNING_STYLE_QUESTIONS.length) * 100);
                      return (
                        <div key={st} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>{st}</span>
                            <span className="font-mono tabular-nums">{val} / {LEARNING_STYLE_QUESTIONS.length}</span>
                          </div>
                          <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-white rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Strategi Adaptif Aktif</div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{activeInfo.strategy}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onGoToChapter}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Lanjut ke Ruang Belajar Bab 1</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              {LEARNING_STYLE_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="rounded-xl border border-slate-200 bg-[#FAFCFF] p-5">
                  <div className="text-sm font-bold text-slate-900 mb-3">
                    {idx + 1}. {q.question}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.style;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handleSelect(q.id, opt.style)}
                          className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${
                            selected
                              ? 'bg-blue-600 text-white border-blue-600 font-medium'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${selected ? 'text-white' : 'text-slate-300'}`}
                          />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Peminatan Konteks */}
            <div className="rounded-xl border border-slate-200 bg-[#FAFCFF] p-5">
              <label htmlFor="interest-select" className="block text-sm font-bold text-slate-900 mb-2">
                7. Konteks aplikasi fisika mana yang paling menarik minat Anda?
              </label>
              <p className="text-xs text-slate-500 mb-3">
                Pilihan ini menjadi referensi studi kasus yang diprioritaskan oleh Asisten Belajar AI Anda.
              </p>
              <select
                id="interest-select"
                value={interestTopic}
                onChange={(e) => setInterestTopic(e.target.value)}
                className="w-full sm:max-w-md px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {INTEREST_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="text-xs text-slate-500 font-mono tabular-nums">
                Terjawab: {Object.keys(answers).length} dari {LEARNING_STYLE_QUESTIONS.length} pertanyaan
              </div>
              <button
                type="submit"
                disabled={!allAnswered}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Simpan Profil Gaya Belajar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
