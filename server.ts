import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import type {
  ChapterId,
  DiscussionThread,
  LearningStyle,
  StudentRecord,
  TeacherFeedbackItem,
  WorkspaceState,
  ZoomSession,
} from './src/types/learning.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '.data');
const STORE_PATH = path.join(DATA_DIR, 'learnmomentum-store.json');

function createInitialStore(): WorkspaceState {
  const sampleStudents: StudentRecord[] = [
    {
      id: 'stu-andi',
      name: 'Andi Pratama',
      identifier: '09030282428055',
      className: 'Fisika Dasar XI-A',
      learningProfile: {
        completed: true,
        dominantStyle: 'Visual',
        scores: { Visual: 3, Auditori: 1, Kinestetik: 1, Logis: 1 },
        interestTopic: 'Keselamatan Otomotif (Airbag & Zona Remuk)',
        completedAt: '2026-11-28T09:15:00.000Z',
      },
      chapters: {
        bab1: {
          pretestSubmitted: true,
          pretestScore: 68,
          pretestEvaluations: [
            {
              questionId: 'bab1-pre-1',
              prompt: 'Mengapa truk bermuatan penuh sulit dihentikan dibanding sepeda motor pada laju sama?',
              answer: 'Karena truk massanya lebih besar jadi momentum p = m.v lebih besar dan butuh gaya rem lebih besar.',
              score: 72,
              masteryLevel: 'Cukup',
              feedback: 'Pemahaman dasar mengenai hubungan massa dan momentum sudah tepat. Tambahkan penjelasan mengenai impuls.',
              strengths: ['Mengidentifikasi massa dan persamaan p = m·v dengan benar'],
              improvements: ['Kaitkan dengan besarnya impuls (I = Δp) yang dibutuhkan untuk menghentikan gerak'],
              keyConceptCheck: 'Tepat pada massa & momentum',
              evaluatedAt: '2026-11-28T09:30:00.000Z',
            },
            {
              questionId: 'bab1-pre-2',
              prompt: 'Mengapa menekuk lutut saat mendarat memperkecil cedera?',
              answer: 'Supaya tidak kaku dan waktu sentuhnya lebih lama.',
              score: 64,
              masteryLevel: 'Perlu Bimbingan',
              feedback: 'Intuisi waktu sentuh sudah benar, lengkapi dengan hubungan terbalik antara waktu kontak (Δt) dan gaya rata-rata (F).',
              strengths: ['Menyadari peran perpanjangan waktu kontak'],
              improvements: ['Tuliskan rumus F = Δp / Δt untuk menjelaskan mengapa gaya mengecil'],
              keyConceptCheck: 'Perlu penguatan teorema impuls',
              evaluatedAt: '2026-11-28T09:31:00.000Z',
            },
          ],
          modulCompleted: true,
          videoCompleted: true,
          simulasiCompleted: true,
          quizScore: 100,
          gameScore: 90,
          posttestSubmitted: true,
          posttestScore: 88,
          posttestEvaluations: [
            {
              questionId: 'bab1-post-1',
              prompt: 'Perhitungan impuls dan gaya rata-rata bola kasti berbalik arah.',
              answer: 'Arah kanan (+20 m/s) dan kiri (-30 m/s). Δp = 0,2 × (-30 - 20) = -10 kg·m/s. Maka I = -10 N·s ke kiri, F = -10 / 0,01 = -1000 N (arah kiri).',
              score: 92,
              masteryLevel: 'Sangat Baik',
              feedback: 'Sangat baik! Konsistensi tanda vektor (+ dan -) serta perhitungan impuls dan gaya rata-rata sepenuhnya benar.',
              strengths: ['Konvensi tanda arah vektor akurat', 'Langkah aljabar dan satuan lengkap'],
              improvements: ['Pertahankan ketelitian penulisan satuan pada setiap langkah'],
              keyConceptCheck: 'Tuntas KKTP (Sangat Baik)',
              evaluatedAt: '2026-11-29T10:00:00.000Z',
            },
            {
              questionId: 'bab1-post-2',
              prompt: 'Perbandingan mobil menabrak karung jerami vs tembok beton.',
              answer: 'Perubahan momentum dan impuls sama karena sama-sama berhenti dari laju sama. Jerami memperpanjang waktu kontak Δt sehingga gaya rata-rata F jauh lebih kecil.',
              score: 84,
              masteryLevel: 'Baik',
              feedback: 'Analisis komparatif sangat jelas dan akurat membedakan besaran yang konstan (Δp, I) dan yang berubah (Δt, F).',
              strengths: ['Membedakan impuls tetap dan variasi waktu kontak dengan tepat'],
              improvements: ['Bisa tambahkan ilustrasi grafik F-t luas sama tinggi berbeda'],
              keyConceptCheck: 'Tuntas KKTP (Baik)',
              evaluatedAt: '2026-11-29T10:02:00.000Z',
            },
          ],
        },
        bab2: {
          pretestSubmitted: true,
          pretestScore: 65,
          pretestEvaluations: [],
          modulCompleted: true,
          videoCompleted: true,
          simulasiCompleted: false,
          quizScore: 67,
          gameScore: null,
          posttestSubmitted: false,
          posttestScore: null,
          posttestEvaluations: [],
        },
        bab3: {
          pretestSubmitted: false,
          pretestScore: null,
          pretestEvaluations: [],
          modulCompleted: false,
          videoCompleted: false,
          simulasiCompleted: false,
          quizScore: null,
          gameScore: null,
          posttestSubmitted: false,
          posttestScore: null,
          posttestEvaluations: [],
        },
        bab4: {
          pretestSubmitted: false,
          pretestScore: null,
          pretestEvaluations: [],
          modulCompleted: false,
          videoCompleted: false,
          simulasiCompleted: false,
          quizScore: null,
          gameScore: null,
          posttestSubmitted: false,
          posttestScore: null,
          posttestEvaluations: [],
        },
      },
      teacherFeedbacks: [
        {
          id: 'fb-1',
          teacherName: 'Dr. Siti Rahmawati, M.Pd.',
          chapterId: 'bab1',
          message: 'Peningkatan dari Pretest (68) ke Posttest (88) di Bab 1 sangat bagus! Teruskan ke Simulasi PhET di Bab 2 untuk memantapkan konsep kekekalan momentum.',
          createdAt: '2026-11-29T14:20:00.000Z',
        },
      ],
      lastActiveAt: '2026-11-29T14:20:00.000Z',
    },
    {
      id: 'stu-nadia',
      name: 'Nadia Kusuma',
      identifier: '09030282428019',
      className: 'Fisika Dasar XI-A',
      learningProfile: {
        completed: true,
        dominantStyle: 'Kinestetik',
        scores: { Visual: 1, Auditori: 1, Kinestetik: 3, Logis: 1 },
        interestTopic: 'Antariksa & Teknologi Roket (Propulsi)',
        completedAt: '2026-11-27T11:00:00.000Z',
      },
      chapters: {
        bab1: {
          pretestSubmitted: true,
          pretestScore: 70,
          pretestEvaluations: [],
          modulCompleted: true,
          videoCompleted: true,
          simulasiCompleted: true,
          quizScore: 100,
          gameScore: 100,
          posttestSubmitted: true,
          posttestScore: 91,
          posttestEvaluations: [],
        },
        bab2: {
          pretestSubmitted: true,
          pretestScore: 72,
          pretestEvaluations: [],
          modulCompleted: true,
          videoCompleted: true,
          simulasiCompleted: true,
          quizScore: 100,
          gameScore: 85,
          posttestSubmitted: true,
          posttestScore: 86,
          posttestEvaluations: [],
        },
        bab3: {
          pretestSubmitted: true,
          pretestScore: 60,
          pretestEvaluations: [],
          modulCompleted: true,
          videoCompleted: false,
          simulasiCompleted: false,
          quizScore: null,
          gameScore: null,
          posttestSubmitted: false,
          posttestScore: null,
          posttestEvaluations: [],
        },
        bab4: {
          pretestSubmitted: false,
          pretestScore: null,
          pretestEvaluations: [],
          modulCompleted: false,
          videoCompleted: false,
          simulasiCompleted: false,
          quizScore: null,
          gameScore: null,
          posttestSubmitted: false,
          posttestScore: null,
          posttestEvaluations: [],
        },
      },
      teacherFeedbacks: [],
      lastActiveAt: '2026-11-30T08:40:00.000Z',
    },
  ];

  const sampleDiscussions: DiscussionThread[] = [
    {
      id: 'disc-1',
      chapterId: 'bab1',
      title: 'Mengapa tanda minus (-) wajib dipakai saat bola memantul balik?',
      content: 'Halo teman-teman dan Ibu Siti, saya masih sering tertukar ketika menghitung Δv untuk bola yang memantul ke kiri. Apakah selalu v2 bertanda negatif?',
      authorName: 'Andi Pratama',
      authorRole: 'student',
      createdAt: '2026-11-29T08:15:00.000Z',
      replies: [
        {
          id: 'rep-1',
          authorName: 'Dr. Siti Rahmawati, M.Pd.',
          authorRole: 'teacher',
          content: 'Pertanyaan bagus, Andi! Kuncinya adalah menentukan sumbu acuan di awal. Jika arah gerak awal ke kanan kita tetapkan positif (+), maka gerak berbalik ke kiri wajib bernilai negatif (-). Akibatnya Δv = (-v2) - (+v1) menghasilkan selisih besar yang mencerminkan perubahan arah gerak.',
          createdAt: '2026-11-29T08:45:00.000Z',
        },
      ],
    },
    {
      id: 'disc-2',
      chapterId: 'bab3',
      title: 'Hasil eksplorasi Simulasi PhET Collision Lab untuk e = 0.5',
      content: 'Saya baru mencoba di simulasi PhET dengan e = 0.5 dan massa sama. Momentum totalnya tetap sama persis sebelum dan sesudah, tapi energi kinetiknya berkurang hampir separuh!',
      authorName: 'Nadia Kusuma',
      authorRole: 'student',
      createdAt: '2026-11-30T09:10:00.000Z',
      replies: [
        {
          id: 'rep-2',
          authorName: 'Dr. Siti Rahmawati, M.Pd.',
          authorRole: 'teacher',
          content: 'Pengamatan yang sangat tepat, Nadia! Energi kinetik yang berkurang itu di dunia nyata berubah menjadi energi bunyi benturan, panas, dan deformasi permukaan benda.',
          createdAt: '2026-11-30T09:30:00.000Z',
        },
      ],
    },
  ];

  const sampleMeetings: ZoomSession[] = [
    {
      id: 'zoom-1',
      title: 'Bedah Konsep Hukum Kekekalan Momentum & Simulasi PhET Bab 2-3',
      chapterLabel: 'Bab 2 & Bab 3',
      hostName: 'Dr. Siti Rahmawati, M.Pd.',
      dateLabel: 'Senin, 1 Desember 2026',
      timeLabel: '10:00 - 11:30 WIB',
      meetingId: '842 9104 3318',
      passcode: 'MOMENTUM26',
      zoomUrl: 'https://zoom.us/j/84291043318',
      status: 'Berlangsung',
    },
    {
      id: 'zoom-2',
      title: 'Klinik Esai & Aplikasi Fisika Roket + Keselamatan Airbag',
      chapterLabel: 'Bab 4',
      hostName: 'Dr. Siti Rahmawati, M.Pd.',
      dateLabel: 'Kamis, 4 Desember 2026',
      timeLabel: '13:30 - 15:00 WIB',
      meetingId: '891 5520 7741',
      passcode: 'IMPULS26',
      zoomUrl: 'https://zoom.us/j/89155207741',
      status: 'Terjadwal',
    },
  ];

  return {
    students: sampleStudents,
    discussions: sampleDiscussions,
    meetings: sampleMeetings,
  };
}

function loadStore(): WorkspaceState {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as WorkspaceState;
      if (parsed && Array.isArray(parsed.students) && Array.isArray(parsed.discussions) && Array.isArray(parsed.meetings)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Gagal membaca store JSON, membuat ulang data awal:', err);
  }
  const initial = createInitialStore();
  saveStore(initial);
  return initial;
}

function saveStore(state: WorkspaceState): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.error('Gagal menyimpan store JSON:', err);
  }
}

let workspaceState: WorkspaceState = loadStore();

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi pada Secrets panel.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Get workspace state (students, discussions, zoom meetings)
  app.get('/api/state', (_req, res) => {
    res.json(workspaceState);
  });

  // Upsert student record (profile, learning style, chapter progress)
  app.post('/api/students/sync', (req, res) => {
    const incoming = req.body as StudentRecord;
    if (!incoming || !incoming.id || !incoming.name) {
      return res.status(400).json({ error: 'Data mahasiswa/siswa tidak valid.' });
    }

    const idx = workspaceState.students.findIndex(
      (s) => s.id === incoming.id || (s.identifier && incoming.identifier && s.identifier === incoming.identifier)
    );

    const updatedRecord: StudentRecord = {
      ...incoming,
      lastActiveAt: new Date().toISOString(),
    };

    if (idx >= 0) {
      // Preserve teacherFeedbacks from server if incoming has fewer
      const existingFeedbacks = workspaceState.students[idx].teacherFeedbacks || [];
      const mergedFeedbackIds = new Set(updatedRecord.teacherFeedbacks?.map((f) => f.id) || []);
      const combinedFeedbacks = [...(updatedRecord.teacherFeedbacks || [])];
      for (const fb of existingFeedbacks) {
        if (!mergedFeedbackIds.has(fb.id)) {
          combinedFeedbacks.push(fb);
        }
      }
      updatedRecord.teacherFeedbacks = combinedFeedbacks;
      workspaceState.students[idx] = updatedRecord;
    } else {
      workspaceState.students.unshift(updatedRecord);
    }

    saveStore(workspaceState);
    return res.json({ student: updatedRecord });
  });

  // Teacher adds formative feedback to a student
  app.post('/api/students/feedback', (req, res) => {
    const { studentId, teacherName, chapterId, message } = req.body as {
      studentId: string;
      teacherName: string;
      chapterId: ChapterId | 'umum';
      message: string;
    };

    if (!studentId || !message?.trim()) {
      return res.status(400).json({ error: 'Student ID dan pesan umpan balik wajib diisi.' });
    }

    const student = workspaceState.students.find((s) => s.id === studentId);
    if (!student) {
      return res.status(404).json({ error: 'Data siswa tidak ditemukan.' });
    }

    const item: TeacherFeedbackItem = {
      id: `fb-${Date.now()}`,
      teacherName: teacherName || 'Dosen / Guru',
      chapterId: chapterId || 'umum',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    student.teacherFeedbacks = [item, ...(student.teacherFeedbacks || [])];
    saveStore(workspaceState);
    return res.json({ student, feedback: item });
  });

  // Discussion Forum: create new thread
  app.post('/api/discussions', (req, res) => {
    const { chapterId, title, content, authorName, authorRole } = req.body as {
      chapterId: ChapterId | 'umum';
      title: string;
      content: string;
      authorName: string;
      authorRole: 'student' | 'teacher';
    };

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ error: 'Judul dan isi diskusi wajib diisi.' });
    }

    const thread: DiscussionThread = {
      id: `disc-${Date.now()}`,
      chapterId: chapterId || 'umum',
      title: title.trim(),
      content: content.trim(),
      authorName: authorName || 'Peserta',
      authorRole: authorRole || 'student',
      createdAt: new Date().toISOString(),
      replies: [],
    };

    workspaceState.discussions.unshift(thread);
    saveStore(workspaceState);
    return res.json({ thread });
  });

  // Discussion Forum: add reply
  app.post('/api/discussions/:id/replies', (req, res) => {
    const { id } = req.params;
    const { authorName, authorRole, content } = req.body as {
      authorName: string;
      authorRole: 'student' | 'teacher';
      content: string;
    };

    if (!content?.trim()) {
      return res.status(400).json({ error: 'Balasan tidak boleh kosong.' });
    }

    const thread = workspaceState.discussions.find((d) => d.id === id);
    if (!thread) {
      return res.status(404).json({ error: 'Topik diskusi tidak ditemukan.' });
    }

    const reply = {
      id: `rep-${Date.now()}`,
      authorName: authorName || 'Peserta',
      authorRole: authorRole || 'student',
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    thread.replies.push(reply);
    saveStore(workspaceState);
    return res.json({ thread });
  });

  // Zoom Meetings: create or update
  app.post('/api/meetings', (req, res) => {
    const body = req.body as Partial<ZoomSession>;
    if (!body.title?.trim() || !body.zoomUrl?.trim()) {
      return res.status(400).json({ error: 'Judul sesi dan tautan Zoom Meeting wajib diisi.' });
    }

    if (body.id) {
      const idx = workspaceState.meetings.findIndex((m) => m.id === body.id);
      if (idx >= 0) {
        workspaceState.meetings[idx] = {
          ...workspaceState.meetings[idx],
          ...body,
          title: body.title.trim(),
          zoomUrl: body.zoomUrl.trim(),
        } as ZoomSession;
        saveStore(workspaceState);
        return res.json({ meeting: workspaceState.meetings[idx] });
      }
    }

    const created: ZoomSession = {
      id: `zoom-${Date.now()}`,
      title: body.title.trim(),
      chapterLabel: body.chapterLabel?.trim() || 'Semua Bab',
      hostName: body.hostName?.trim() || 'Dosen / Guru',
      dateLabel: body.dateLabel?.trim() || 'Hari Ini',
      timeLabel: body.timeLabel?.trim() || '10:00 - 11:30 WIB',
      meetingId: body.meetingId?.trim() || '800 1234 5678',
      passcode: body.passcode?.trim() || 'FISIKA',
      zoomUrl: body.zoomUrl.trim(),
      status: body.status || 'Terjadwal',
    };

    workspaceState.meetings.unshift(created);
    saveStore(workspaceState);
    return res.json({ meeting: created });
  });

  app.delete('/api/meetings/:id', (req, res) => {
    const { id } = req.params;
    workspaceState.meetings = workspaceState.meetings.filter((m) => m.id !== id);
    saveStore(workspaceState);
    return res.json({ ok: true });
  });

  // Gemini AI Essay Grading Endpoint (Pretest & Posttest)
  app.post('/api/ai/grade-essay', async (req, res) => {
    try {
      const {
        chapterTitle,
        testType,
        question,
        referenceAnswer,
        rubricKeywords,
        studentAnswer,
        learningStyle,
      } = req.body as {
        chapterTitle: string;
        testType: 'pretest' | 'posttest';
        question: string;
        referenceAnswer: string;
        rubricKeywords: string[];
        studentAnswer: string;
        learningStyle?: LearningStyle;
      };

      if (!studentAnswer || !studentAnswer.trim()) {
        return res.status(400).json({ error: 'Jawaban esai tidak boleh kosong.' });
      }

      const ai = getGeminiClient();

      const prompt = `Anda adalah Asisten Penilai AI profesional untuk mata pelajaran/mata kuliah Fisika topik Momentum, Impuls, dan Tumbukan di platform LearnMomentum.
Evaluasi jawaban esai ${testType === 'pretest' ? 'Pretest (diagnostik awal)' : 'Posttest (evaluasi penguasaan akhir)'} siswa/mahasiswa secara objektif, adil, edukatif, dan dalam Bahasa Indonesia.

Materi: ${chapterTitle}
Gaya Belajar Siswa: ${learningStyle || 'Visual'}
Pertanyaan: ${question}
Kunci Referensi Konsep: ${referenceAnswer}
Kata Kunci Rubrik: ${(rubricKeywords || []).join(', ')}

Jawaban Siswa:
"""
${studentAnswer}
"""

Aturan penilaian:
- Skor 0 sampai 100 (integer).
- Untuk Pretest, apresiasi intuisi awal jika benar meski belum memakai istilah matematis lengkap; untuk Posttest, periksa ketepatan konsep, arah vektor (+/-), satuan, dan alur perhitungan.
- Jika jawaban asal-asalan atau melenceng jauh, beri skor rendah secara jujur dan arahkan dengan lembut.
- Sesuaikan umpan balik singkat dengan gaya belajar siswa (${learningStyle || 'Visual'}).`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: {
                type: Type.INTEGER,
                description: 'Skor numerik antara 0 hingga 100.',
              },
              masteryLevel: {
                type: Type.STRING,
                description: 'Predikat KKTP: Sangat Baik, Baik, Cukup, atau Perlu Bimbingan.',
              },
              feedback: {
                type: Type.STRING,
                description: 'Umpan balik konstruktif 2-4 kalimat dalam Bahasa Indonesia.',
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '1-2 poin kelebihan jawaban siswa.',
              },
              improvements: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '1-2 saran perbaikan spesifik.',
              },
              keyConceptCheck: {
                type: Type.STRING,
                description: 'Ringkasan singkat status penguasaan konsep (maks 6 kata).',
              },
            },
            required: ['score', 'masteryLevel', 'feedback', 'strengths', 'improvements', 'keyConceptCheck'],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText);
      const boundedScore = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));

      return res.json({
        score: boundedScore,
        masteryLevel: parsed.masteryLevel || (boundedScore >= 86 ? 'Sangat Baik' : boundedScore >= 75 ? 'Baik' : boundedScore >= 65 ? 'Cukup' : 'Perlu Bimbingan'),
        feedback: parsed.feedback || 'Evaluasi selesai diproses.',
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
        improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
        keyConceptCheck: parsed.keyConceptCheck || 'Konsep dievaluasi AI',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan saat menilai jawaban esai dengan AI.';
      console.error('Error /api/ai/grade-essay:', err);
      return res.status(500).json({ error: message });
    }
  });

  // Gemini AI Adaptive Study Assistant Endpoint
  app.post('/api/ai/tutor', async (req, res) => {
    try {
      const { message, history, learningStyle, chapterTitle, studentName } = req.body as {
        message: string;
        history?: { role: 'user' | 'assistant'; text: string }[];
        learningStyle?: LearningStyle;
        chapterTitle?: string;
        studentName?: string;
      };

      if (!message?.trim()) {
        return res.status(400).json({ error: 'Pesan pertanyaan wajib diisi.' });
      }

      const ai = getGeminiClient();

      const styleInstruction =
        learningStyle === 'Visual'
          ? 'Gunakan analogi visual, deskripsi arah panah vektor, dan ilustrasi grafik agar mudah dibayangkan.'
          : learningStyle === 'Auditori'
          ? 'Jelaskan secara naratif yang mengalir, dialogis, dengan penekanan kalimat kunci yang mudah diingat secara lisan.'
          : learningStyle === 'Kinestetik'
          ? 'Sertakan contoh eksperimen langsung yang bisa dicoba di simulasi PhET Collision Lab atau gerak tubuh sehari-hari.'
          : 'Gunakan penurunan rumus matematis yang terstruktur langkah demi langkah, lengkap dengan pengecekan satuan dan tanda vektor (+/-).';

      const conversationContext = (history || [])
        .slice(-6)
        .map((h) => `${h.role === 'user' ? 'Siswa' : 'Asisten AI'}: ${h.text}`)
        .join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `${conversationContext ? `Riwayat Percakapan:\n${conversationContext}\n\n` : ''}Pertanyaan Terbaru Siswa (${studentName || 'Siswa'}): ${message}`,
        config: {
          systemInstruction: `Anda adalah Asisten Belajar AI di platform fisika adaptif LearnMomentum.
Konteks topik saat ini: ${chapterTitle || 'Momentum, Impuls, dan Tumbukan (Bab 1-4)'}.
Gaya belajar dominan siswa: ${learningStyle || 'Visual'}.
Panduan adaptasi: ${styleInstruction}
Berikan jawaban yang jelas, ramah, akurat secara fisika, ringkas namun tuntas dalam Bahasa Indonesia, dan akhiri dengan 1 pertanyaan umpan balik singkat atau ajakan refleksi untuk mengecek pemahaman siswa.`,
        },
      });

      return res.json({
        reply: response.text || 'Maaf, saya belum dapat menyusun jawaban saat ini.',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Gagal menghubungi Asisten Belajar AI.';
      console.error('Error /api/ai/tutor:', err);
      return res.status(500).json({ error: message });
    }
  });

  // Vite middleware in dev / static files in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LearnMomentum server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
