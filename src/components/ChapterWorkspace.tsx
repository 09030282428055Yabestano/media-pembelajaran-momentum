import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Loader2,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS_DATA, LEARNING_STEPS } from '../data/momentumData';
import {
  ChapterId,
  ChapterProgress,
  EssayEvaluation,
  LearningProfile,
  LearningStep,
} from '../types/learning';
import { InteractiveGameQuiz } from './InteractiveGameQuiz';
import { PhETAndSandbox } from './PhETAndSandbox';

interface ChapterWorkspaceProps {
  chapterId: ChapterId;
  activeStep: LearningStep;
  learningProfile: LearningProfile;
  chapterProgress: ChapterProgress;
  onChangeChapter: (id: ChapterId) => void;
  onChangeStep: (step: LearningStep) => void;
  onUpdateProgress: (chapterId: ChapterId, patch: Partial<ChapterProgress>) => void;
  onOpenAiTutor: (prefillPrompt?: string) => void;
}

export const ChapterWorkspace: React.FC<ChapterWorkspaceProps> = ({
  chapterId,
  activeStep,
  learningProfile,
  chapterProgress,
  onChangeChapter,
  onChangeStep,
  onUpdateProgress,
  onOpenAiTutor,
}) => {
  const chapter = CHAPTERS_DATA[chapterId];
  const stepIndex = LEARNING_STEPS.findIndex((s) => s.id === activeStep);

  // Essay input states for Pretest and Posttest
  const [preAnswers, setPreAnswers] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    chapterProgress.pretestEvaluations.forEach((ev) => {
      initial[ev.questionId] = ev.answer;
    });
    return initial;
  });

  const [postAnswers, setPostAnswers] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    chapterProgress.posttestEvaluations.forEach((ev) => {
      initial[ev.questionId] = ev.answer;
    });
    return initial;
  });

  const [isGrading, setIsGrading] = useState<boolean>(false);
  const [gradeError, setGradeError] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [showCheckpointAnswer, setShowCheckpointAnswer] = useState<boolean>(false);

  const chapterOrder: ChapterId[] = ['bab1', 'bab2', 'bab3', 'bab4'];
  const currentChapIdx = chapterOrder.indexOf(chapterId);

  const handlePrev = () => {
    if (stepIndex > 0) {
      onChangeStep(LEARNING_STEPS[stepIndex - 1].id);
    } else if (currentChapIdx > 0) {
      onChangeChapter(chapterOrder[currentChapIdx - 1]);
      onChangeStep('posttest');
    }
  };

  const handleNext = () => {
    if (stepIndex < LEARNING_STEPS.length - 1) {
      onChangeStep(LEARNING_STEPS[stepIndex + 1].id);
    } else if (currentChapIdx < chapterOrder.length - 1) {
      onChangeChapter(chapterOrder[currentChapIdx + 1]);
      onChangeStep('pretest');
    }
  };

  const canGoPrev = stepIndex > 0 || currentChapIdx > 0;
  const canGoNext = stepIndex < LEARNING_STEPS.length - 1 || currentChapIdx < chapterOrder.length - 1;

  const handleSpeak = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.98;
    utterance.onend = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const submitEssayTest = async (testType: 'pretest' | 'posttest') => {
    const questions = testType === 'pretest' ? chapter.pretestQuestions : chapter.posttestQuestions;
    const answerMap = testType === 'pretest' ? preAnswers : postAnswers;

    const missing = questions.some((q) => !(answerMap[q.id] || '').trim());
    if (missing) {
      setGradeError('Silakan lengkapi seluruh jawaban esai terlebih dahulu sebelum dinilai AI.');
      return;
    }

    setGradeError(null);
    setIsGrading(true);

    try {
      const evaluations: EssayEvaluation[] = [];
      for (const q of questions) {
        const studentAnswer = (answerMap[q.id] || '').trim();
        const res = await fetch('/api/ai/grade-essay', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chapterTitle: `${chapter.number}: ${chapter.title}`,
            testType,
            question: q.question,
            referenceAnswer: q.referenceAnswer,
            rubricKeywords: q.rubricKeywords,
            studentAnswer,
            learningStyle: learningProfile.dominantStyle,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Gagal menilai jawaban esai dengan AI.');
        }

        evaluations.push({
          questionId: q.id,
          prompt: q.question,
          answer: studentAnswer,
          score: data.score,
          masteryLevel: data.masteryLevel,
          feedback: data.feedback,
          strengths: data.strengths || [],
          improvements: data.improvements || [],
          keyConceptCheck: data.keyConceptCheck || '',
          evaluatedAt: new Date().toISOString(),
        });
      }

      const avgScore = Math.round(
        evaluations.reduce((sum, ev) => sum + ev.score, 0) / evaluations.length
      );

      if (testType === 'pretest') {
        onUpdateProgress(chapterId, {
          pretestSubmitted: true,
          pretestScore: avgScore,
          pretestEvaluations: evaluations,
        });
      } else {
        onUpdateProgress(chapterId, {
          posttestSubmitted: true,
          posttestScore: avgScore,
          posttestEvaluations: evaluations,
        });
      }
    } catch (err: unknown) {
      setGradeError(err instanceof Error ? err.message : 'Terjadi kesalahan saat menilai jawaban.');
    } finally {
      setIsGrading(false);
    }
  };

  const renderEssayStep = (testType: 'pretest' | 'posttest') => {
    const questions = testType === 'pretest' ? chapter.pretestQuestions : chapter.posttestQuestions;
    const answerMap = testType === 'pretest' ? preAnswers : postAnswers;
    const setAnswerMap = testType === 'pretest' ? setPreAnswers : setPostAnswers;
    const evaluations =
      testType === 'pretest'
        ? chapterProgress.pretestEvaluations
        : chapterProgress.posttestEvaluations;
    const savedScore =
      testType === 'pretest' ? chapterProgress.pretestScore : chapterProgress.posttestScore;

    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-sky-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-blue-100 mb-1">
              {testType === 'pretest' ? 'Evaluasi Diagnostik Awal (Esai AI)' : 'Evaluasi Penguasaan Akhir (Esai AI)'}
            </div>
            <h3 className="text-xl font-bold">
              {testType === 'pretest' ? `Pretest ${chapter.number}` : `Posttest ${chapter.number}`}: {chapter.shortTitle}
            </h3>
            <p className="text-xs sm:text-sm text-blue-50 mt-1">
              Jawablah dengan uraian kalimat Anda sendiri. Asisten AI akan menilai ketepatan konsep, arah vektor, dan memberi umpan balik personal.
            </p>
          </div>
          {savedScore !== null && (
            <div className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3 text-center shrink-0">
              <div className="text-xs text-blue-100">Skor {testType === 'pretest' ? 'Pretest' : 'Posttest'}</div>
              <div className="text-3xl font-extrabold font-mono tabular-nums">{savedScore}</div>
            </div>
          )}
        </div>

        {gradeError && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 text-sm">
            {gradeError}
          </div>
        )}

        <div className="space-y-5">
          {questions.map((q, idx) => {
            const evalResult = evaluations.find((ev) => ev.questionId === q.id);
            return (
              <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div>
                  <div className="text-xs font-semibold text-blue-600 mb-1">
                    Soal Esai {idx + 1} dari {questions.length}
                  </div>
                  <h4 className="text-base font-bold text-slate-900 leading-snug">{q.question}</h4>
                  <p className="text-xs text-slate-500 mt-1.5">Petunjuk fokus: {q.contextHint}</p>
                </div>

                <textarea
                  rows={4}
                  value={answerMap[q.id] ?? ''}
                  onChange={(e) =>
                    setAnswerMap((prev) => ({
                      ...prev,
                      [q.id]: e.target.value,
                    }))
                  }
                  placeholder="Tuliskan penjelasan dan langkah pemikiran fisika Anda di sini..."
                  className="w-full rounded-xl border border-slate-200 bg-[#FAFCFF] focus:bg-white p-4 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />

                {evalResult && (
                  <div className="rounded-xl bg-[#F4F8FF] border border-blue-200 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-800">
                        <Sparkles className="w-4 h-4 text-blue-600" />
                        <span>Penilaian &amp; Umpan Balik Asisten AI</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono font-bold tabular-nums">
                        <span className="text-slate-600">{evalResult.masteryLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-blue-700 text-sm">Skor {evalResult.score}/100</span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">{evalResult.feedback}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {evalResult.strengths.length > 0 && (
                        <div className="bg-white rounded-lg border border-slate-200/80 p-3">
                          <div className="font-bold text-emerald-700 mb-1">Kekuatan Jawaban</div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-600">
                            {evalResult.strengths.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {evalResult.improvements.length > 0 && (
                        <div className="bg-white rounded-lg border border-slate-200/80 p-3">
                          <div className="font-bold text-amber-700 mb-1">Saran Penguatan</div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-600">
                            {evalResult.improvements.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              onOpenAiTutor(
                `Tolong bantu saya memahami konsep pada ${testType === 'pretest' ? 'Pretest' : 'Posttest'} ${chapter.number} (${chapter.title}) sesuai gaya belajar ${learningProfile.dominantStyle} saya.`
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Tanya Asisten AI Tentang Soal Ini</span>
          </button>

          <button
            type="button"
            disabled={isGrading}
            onClick={() => submitEssayTest(testType)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {isGrading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>AI Sedang Menilai Esai...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Kirim &amp; Nilai dengan Asisten AI</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Chapter Selector & Top Next/Back Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Chapter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start">
            {chapterOrder.map((cId) => {
              const ch = CHAPTERS_DATA[cId];
              const active = cId === chapterId;
              return (
                <button
                  key={cId}
                  type="button"
                  onClick={() => onChangeChapter(cId)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ch.number}: {ch.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Persistent Top Back / Next Buttons */}
          <div className="flex items-center gap-2 self-end lg:self-auto">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-700 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya (Back)</span>
            </button>
            <button
              type="button"
              disabled={!canGoNext}
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-xs font-semibold text-white cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span>Selanjutnya (Next)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Navigation Bar inside Chapter */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
          {LEARNING_STEPS.map((step) => {
            const isActive = step.id === activeStep;
            const isDone =
              (step.id === 'pretest' && chapterProgress.pretestSubmitted) ||
              (step.id === 'modul' && chapterProgress.modulCompleted) ||
              (step.id === 'video' && chapterProgress.videoCompleted) ||
              (step.id === 'simulasi' && chapterProgress.simulasiCompleted) ||
              (step.id === 'kuis' && (chapterProgress.quizScore !== null || chapterProgress.gameScore !== null)) ||
              (step.id === 'posttest' && chapterProgress.posttestSubmitted);

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onChangeStep(step.id)}
                className={`px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : isDone
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900 hover:border-emerald-300'
                    : 'bg-[#F8FAFF] border-slate-200 text-slate-700 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono opacity-80 mb-0.5">
                  <span>{step.number}</span>
                  {isDone && !isActive && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </div>
                <div className="text-xs font-semibold truncate">{step.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content Body */}
      {activeStep === 'pretest' && renderEssayStep('pretest')}

      {activeStep === 'modul' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-blue-600 mb-1">
                {chapter.number} · Modul Adaptif Gaya Belajar {learningProfile.dominantStyle}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{chapter.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{chapter.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateProgress(chapterId, { modulCompleted: !chapterProgress.modulCompleted })
              }
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                chapterProgress.modulCompleted
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {chapterProgress.modulCompleted ? 'Modul Selesai Dipelajari' : 'Tandai Modul Selesai'}
            </button>
          </div>

          <div className="space-y-5">
            {chapter.subMaterials.map((sub) => (
              <div key={sub.id} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-5 h-5 text-blue-600 shrink-0" />
                    <h4 className="text-lg font-bold text-slate-900">{sub.title}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        sub.id,
                        `${sub.title}. ${sub.summary} Tips belajar: ${sub.adaptiveTips[learningProfile.dominantStyle]}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    {speakingId === sub.id ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-blue-600" />
                        <span>Hentikan Audio</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                        <span>Dengar Narasi</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{sub.summary}</p>

                {/* Formula Block */}
                <div className="rounded-xl bg-[#F4F8FF] border border-blue-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="font-mono text-base sm:text-lg font-bold text-blue-700">
                    {sub.formula}
                  </div>
                  <div className="text-xs text-slate-600">{sub.formulaNote}</div>
                </div>

                {/* Adaptive Tip specifically tailored to student's learning style */}
                <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-4">
                  <div className="text-xs font-bold text-sky-800 mb-1">
                    Penyesuaian Gaya Belajar {learningProfile.dominantStyle}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {sub.adaptiveTips[learningProfile.dominantStyle]}
                  </p>
                </div>

                {/* Worked Example */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
                  <div className="text-xs font-bold text-slate-900">Contoh Soal &amp; Penyelesaian</div>
                  <p className="text-sm font-medium text-slate-800">{sub.workedExample.problem}</p>
                  <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-600 font-mono">
                    {sub.workedExample.steps.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ol>
                  <div className="text-xs sm:text-sm font-bold text-blue-700 pt-1">
                    Jawaban Akhir: {sub.workedExample.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeStep === 'video' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-blue-600 mb-1">
                {chapter.number} · {chapter.video.channelName} · Durasi {chapter.video.duration}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{chapter.video.title}</h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateProgress(chapterId, { videoCompleted: !chapterProgress.videoCompleted })
              }
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap self-start ${
                chapterProgress.videoCompleted
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {chapterProgress.videoCompleted ? 'Video Selesai Ditonton' : 'Tandai Video Selesai'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-3">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                <iframe
                  src={chapter.video.youtubeEmbedUrl}
                  title={chapter.video.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Jika pemutar video dibatasi jaringan sekolah/kampus, buka langsung di YouTube.</span>
                <a
                  href={chapter.video.youtubeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                >
                  <span>Buka Video</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-xl bg-[#F8FAFF] border border-slate-200 p-4 space-y-3">
                <div className="text-xs font-bold text-slate-900">Poin Penting Video</div>
                <div className="space-y-2.5">
                  {chapter.video.keyPoints.map((kp) => (
                    <div key={kp.time} className="flex items-start gap-2.5 text-xs">
                      <span className="font-mono font-semibold text-blue-600 shrink-0 tabular-nums">
                        {kp.time}
                      </span>
                      <span className="text-slate-700 leading-relaxed">{kp.point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4 space-y-2.5">
                <div className="text-xs font-bold text-blue-800">Checkpoint Pemahaman Video</div>
                <p className="text-xs text-slate-800 leading-relaxed">{chapter.video.checkpointQuestion}</p>
                <button
                  type="button"
                  onClick={() => setShowCheckpointAnswer(!showCheckpointAnswer)}
                  className="text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                >
                  {showCheckpointAnswer ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Singkat →'}
                </button>
                {showCheckpointAnswer && (
                  <p className="text-xs text-slate-700 bg-white rounded-lg p-3 border border-blue-100 leading-relaxed">
                    {chapter.video.checkpointAnswer}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeStep === 'simulasi' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold">
            <FlaskConical className="w-4 h-4" />
            <span>{chapter.number} · Eksperimen Interaktif PhET &amp; Lab Virtual</span>
          </div>
          <PhETAndSandbox
            preset={chapter.simulationPreset}
            isCompleted={chapterProgress.simulasiCompleted}
            onMarkCompleted={() =>
              onUpdateProgress(chapterId, { simulasiCompleted: !chapterProgress.simulasiCompleted })
            }
          />
        </div>
      )}

      {activeStep === 'kuis' && (
        <InteractiveGameQuiz
          chapterTitle={chapter.number}
          quizQuestions={chapter.quizQuestions}
          savedQuizScore={chapterProgress.quizScore}
          savedGameScore={chapterProgress.gameScore}
          onSaveQuizScore={(score) => onUpdateProgress(chapterId, { quizScore: score })}
          onSaveGameScore={(score) => onUpdateProgress(chapterId, { gameScore: score })}
        />
      )}

      {activeStep === 'posttest' && renderEssayStep('posttest')}

      {/* Persistent Bottom Back / Next Navigation Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={handlePrev}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-sm font-semibold text-slate-700 cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Halaman Sebelumnya (Back)</span>
        </button>

        <div className="text-xs text-slate-500 font-medium">
          {chapter.number} · Langkah {stepIndex + 1} dari {LEARNING_STEPS.length} ({LEARNING_STEPS[stepIndex].shortLabel})
        </div>

        <button
          type="button"
          disabled={!canGoNext}
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-sm font-semibold text-white cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Halaman Selanjutnya (Next)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
