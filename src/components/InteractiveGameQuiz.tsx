import React, { useState } from 'react';
import { Award, CheckCircle2, Gamepad2, HelpCircle, RotateCcw, Target, XCircle } from 'lucide-react';
import { QuizQuestion } from '../data/momentumData';

interface InteractiveGameQuizProps {
  chapterTitle: string;
  quizQuestions: QuizQuestion[];
  savedQuizScore: number | null;
  savedGameScore: number | null;
  onSaveQuizScore: (score: number) => void;
  onSaveGameScore: (score: number) => void;
}

interface GameLevel {
  level: number;
  title: string;
  m1: number;
  m2: number;
  restitution: number;
  targetV2: number;
  hint: string;
}

const GAME_LEVELS: GameLevel[] = [
  {
    level: 1,
    title: 'Misi 1: Tumbukan Lenting Massa Sama',
    m1: 2,
    m2: 2,
    restitution: 1.0,
    targetV2: 6,
    hint: 'Pada e = 1 dan m₁ = m₂, Benda 1 dan Benda 2 bertukar kecepatan secara penuh!',
  },
  {
    level: 2,
    title: 'Misi 2: Tumbukan Tidak Lenting (Menyatu)',
    m1: 3,
    m2: 3,
    restitution: 0.0,
    targetV2: 4,
    hint: "Pada e = 0, (m₁·v₁) = (m₁ + m₂)·v'. Agar v' = 4 m/s, berapa v₁ yang dibutuhkan?",
  },
  {
    level: 3,
    title: 'Misi 3: Lenting Sempurna Massa Berbeda',
    m1: 2,
    m2: 4,
    restitution: 1.0,
    targetV2: 4,
    hint: "Rumus cepat saat Benda 2 diam: v₂' = ((1 + e)·m₁ / (m₁ + m₂)) · v₁.",
  },
];

export const InteractiveGameQuiz: React.FC<InteractiveGameQuizProps> = ({
  chapterTitle,
  quizQuestions,
  savedQuizScore,
  savedGameScore,
  onSaveQuizScore,
  onSaveGameScore,
}) => {
  const [mode, setMode] = useState<'quiz' | 'game'>('quiz');

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Game state
  const [levelIdx, setLevelIdx] = useState<number>(0);
  const [launchV1, setLaunchV1] = useState<number>(6);
  const [gameResult, setGameResult] = useState<{
    launched: boolean;
    actualV2: number;
    success: boolean;
    pointsEarned: number;
  } | null>(null);
  const [totalGamePoints, setTotalGamePoints] = useState<number>(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  const handleSelectOption = (qId: string, idx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const handleSubmitQuiz = () => {
    const correctCount = quizQuestions.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
    const score = Math.round((correctCount / quizQuestions.length) * 100);
    setQuizSubmitted(true);
    onSaveQuizScore(score);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  const currentLevel = GAME_LEVELS[levelIdx];

  const handleLaunchGame = () => {
    const { m1, m2, restitution, targetV2, level } = currentLevel;
    // v2' = ((1 + e) * m1 / (m1 + m2)) * v1
    const actualV2 = ((1 + restitution) * m1 / (m1 + m2)) * launchV1;
    const diff = Math.abs(actualV2 - targetV2);
    const success = diff < 0.25;
    const points = success ? 100 : diff < 1.0 ? 60 : 25;

    setGameResult({
      launched: true,
      actualV2,
      success,
      pointsEarned: points,
    });

    if (success && !completedLevels.includes(level)) {
      const nextCompleted = [...completedLevels, level];
      setCompletedLevels(nextCompleted);
      const nextTotal = Math.round(((nextCompleted.length) / GAME_LEVELS.length) * 100);
      setTotalGamePoints(nextTotal);
      onSaveGameScore(nextTotal);
    } else if (!savedGameScore && totalGamePoints === 0) {
      onSaveGameScore(points);
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start">
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'quiz' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Kuis Interaktif ({chapterTitle})</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('game')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'game' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Game Misi Target Momentum</span>
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-600 font-mono tabular-nums">
          <span>Skor Kuis: {savedQuizScore !== null ? `${savedQuizScore}/100` : 'Belum'}</span>
          <span aria-hidden="true">·</span>
          <span>Skor Game: {savedGameScore !== null ? `${savedGameScore}/100` : 'Belum'}</span>
        </div>
      </div>

      {mode === 'quiz' ? (
        <div className="space-y-4">
          {quizQuestions.map((q, qIdx) => {
            const picked = selectedAnswers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="text-sm font-bold text-slate-900">
                  {qIdx + 1}. {q.question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    let cls = 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-blue-300';
                    if (quizSubmitted) {
                      if (oIdx === q.correctIndex) {
                        cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                      } else if (isPicked && oIdx !== q.correctIndex) {
                        cls = 'bg-rose-50 border-rose-300 text-rose-800';
                      }
                    } else if (isPicked) {
                      cls = 'bg-blue-600 border-blue-600 text-white font-semibold';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, oIdx)}
                        className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-2.5 ${cls}`}
                      >
                        <span className="font-mono text-xs opacity-75">{String.fromCharCode(65 + oIdx)}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <div
                    className={`rounded-xl p-3 text-xs leading-relaxed flex items-start gap-2 ${
                      isCorrect ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                    )}
                    <div>
                      <strong>{isCorrect ? 'Benar!' : 'Pembahasan:'}</strong> {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {quizSubmitted ? (
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                  <Award className="w-5 h-5" />
                  <span className="font-mono tabular-nums">
                    Nilai Kuis Anda: {savedQuizScore ?? 0} / 100
                  </span>
                </div>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Ulangi Kuis
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                onClick={handleSubmitQuiz}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Periksa Jawaban &amp; Simpan Skor
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Game Interaktif: Misi Target Momentum */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-slate-900">{currentLevel.title}</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Atur kecepatan peluncuran Benda 1 (v₁) agar setelah menumbuk Benda 2 (diam), kecepatan Benda 2 tepat mencapai target!
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {GAME_LEVELS.map((lvl, idx) => (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => {
                    setLevelIdx(idx);
                    setGameResult(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    idx === levelIdx
                      ? 'bg-blue-600 text-white'
                      : completedLevels.includes(lvl.level)
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Misi {lvl.level}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Arena */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              <div className="bg-white rounded-xl border border-slate-200 p-3.5">
                <div className="text-xs text-slate-500">Benda 1 (Peluncur)</div>
                <div className="text-sm font-mono font-bold text-blue-700 mt-1">
                  m₁ = {currentLevel.m1} kg · v₁ = {launchV1} m/s
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-3.5">
                <div className="text-xs text-slate-500">Benda 2 (Diam Awal) &amp; Jenis</div>
                <div className="text-sm font-mono font-bold text-sky-700 mt-1">
                  m₂ = {currentLevel.m2} kg · e = {currentLevel.restitution.toFixed(1)}
                </div>
              </div>
              <div className="bg-blue-600 text-white rounded-xl p-3.5">
                <div className="text-xs text-blue-100 flex items-center gap-1">
                  <Target className="w-3.5 h-3.5" />
                  <span>Target Kecepatan Benda 2 (v₂')</span>
                </div>
                <div className="text-lg font-mono font-extrabold mt-0.5 tabular-nums">
                  {currentLevel.targetV2.toFixed(1)} m/s
                </div>
              </div>
            </div>

            {/* Interactive Track Diagram */}
            <div className="relative h-24 rounded-xl bg-white border border-slate-200 flex items-center px-6 overflow-hidden mb-5">
              <div className="absolute left-6 right-6 bottom-5 h-1.5 bg-slate-200 rounded-full" />
              <div
                className="relative z-10 flex items-center gap-2 transition-transform duration-500"
                style={{ transform: gameResult?.launched ? 'translateX(120px)' : 'translateX(0px)' }}
              >
                <div className="w-11 h-11 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm">
                  m₁
                </div>
              </div>

              <div
                className="relative z-10 ml-24 flex items-center gap-2 transition-transform duration-500"
                style={{
                  transform: gameResult?.launched
                    ? `translateX(${Math.min(220, Math.max(40, gameResult.actualV2 * 24))}px)`
                    : 'translateX(0px)',
                }}
              >
                <div className="w-12 h-12 rounded-full bg-sky-500 text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm">
                  m₂
                </div>
              </div>

              <div className="ml-auto relative z-10 px-3 py-1.5 rounded-lg border-2 border-dashed border-blue-400 bg-blue-50 text-[11px] font-mono font-bold text-blue-700">
                TARGET v₂' = {currentLevel.targetV2} m/s
              </div>
            </div>

            {/* Control Slider */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Atur Kecepatan Awal Peluncuran (v₁)</span>
                <span className="font-mono text-blue-700 tabular-nums">{launchV1.toFixed(1)} m/s</span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={0.5}
                value={launchV1}
                onChange={(e) => {
                  setLaunchV1(Number(e.target.value));
                  setGameResult(null);
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <p className="text-xs text-slate-500">Petunjuk: {currentLevel.hint}</p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleLaunchGame}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Luncurkan Tumbukan!
                </button>
                {gameResult && (
                  <div
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                      gameResult.success
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {gameResult.success ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>
                          Tepat Sasaran! Hasil v₂' = {gameResult.actualV2.toFixed(2)} m/s.
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-amber-600" />
                        <span>
                          Hasil v₂' = {gameResult.actualV2.toFixed(2)} m/s (Target: {currentLevel.targetV2.toFixed(1)} m/s). Coba sesuaikan v₁ lagi!
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
