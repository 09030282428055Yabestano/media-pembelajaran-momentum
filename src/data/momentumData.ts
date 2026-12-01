import { ChapterId, ChapterProgress, LearningStep, LearningStyle } from '../types/learning';

export interface EssayQuestion {
  id: string;
  question: string;
  contextHint: string;
  rubricKeywords: string[];
  referenceAnswer: string;
}

export interface SubMaterial {
  id: string;
  title: string;
  summary: string;
  formula: string;
  formulaNote: string;
  workedExample: {
    problem: string;
    steps: string[];
    answer: string;
  };
  adaptiveTips: Record<LearningStyle, string>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface VideoLesson {
  title: string;
  duration: string;
  channelName: string;
  youtubeEmbedUrl: string;
  youtubeWatchUrl: string;
  keyPoints: { time: string; point: string }[];
  checkpointQuestion: string;
  checkpointAnswer: string;
}

export interface ChapterContent {
  id: ChapterId;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tujuanPembelajaran: string;
  kktpTarget: number;
  subMaterials: SubMaterial[];
  video: VideoLesson;
  pretestQuestions: EssayQuestion[];
  posttestQuestions: EssayQuestion[];
  quizQuestions: QuizQuestion[];
  simulationPreset: {
    label: string;
    m1: number;
    v1: number;
    m2: number;
    v2: number;
    restitution: number;
    guidance: string;
  };
}

export const LEARNING_STEPS: { id: LearningStep; number: string; label: string; shortLabel: string }[] = [
  { id: 'pretest', number: '01', label: 'Pretest Esai (AI)', shortLabel: 'Pretest' },
  { id: 'modul', number: '02', label: 'Modul Adaptif', shortLabel: 'Modul' },
  { id: 'video', number: '03', label: 'Video Pembelajaran', shortLabel: 'Video' },
  { id: 'simulasi', number: '04', label: 'Simulasi PhET', shortLabel: 'Simulasi' },
  { id: 'kuis', number: '05', label: 'Game & Kuis', shortLabel: 'Game/Kuis' },
  { id: 'posttest', number: '06', label: 'Posttest Esai (AI)', shortLabel: 'Posttest' },
];

export const CAPAIAN_PEMBELAJARAN = {
  fase: 'Fase F (SMA Kelas XI / Fisika Dasar Perguruan Tinggi)',
  judul: 'Capaian Pembelajaran Momentum, Impuls, dan Tumbukan',
  deskripsi:
    'Peserta didik mampu menerapkan konsep dan prinsip momentum linear, impuls, hukum kekekalan momentum, serta analisis berbagai jenis tumbukan melalui penyelidikan ilmiah, simulasi interaktif PhET, pemodelan matematis, dan evaluasi pemecahan masalah kontekstual dalam teknologi keselamatan transportasi, olahraga, dan propulsi roket.',
  kktpRubric: [
    {
      interval: '86 - 100',
      predikat: 'Sangat Baik (Mahir)',
      kriteria: 'Mampu menurunkan, menganalisis, dan mengevaluasi kasus tumbukan kompleks serta merancang solusi kontekstual secara tepat.',
    },
    {
      interval: '75 - 85',
      predikat: 'Baik (Tuntas KKTP)',
      kriteria: 'Mampu menerapkan rumus momentum, impuls, dan kekekalan momentum pada soal konseptual dan kuantitatif dengan benar.',
    },
    {
      interval: '65 - 74',
      predikat: 'Cukup (Perlu Pengayaan)',
      kriteria: 'Memahami konsep dasar momentum dan impuls, namun masih memerlukan latihan dalam menentukan arah vektor dan koefisien restitusi.',
    },
    {
      interval: '< 65',
      predikat: 'Perlu Bimbingan',
      kriteria: 'Belum menguasai hubungan gaya, waktu sentuh, dan perubahan momentum; disarankan mengulang modul adaptif dan simulasi PhET.',
    },
  ],
};

export interface ConceptNode {
  id: string;
  label: string;
  formula?: string;
  chapterId?: ChapterId;
  description: string;
  x: number;
  y: number;
}

export const CONCEPT_MAP_NODES: ConceptNode[] = [
  {
    id: 'gaya',
    label: 'Gaya & Waktu Sentuh',
    formula: 'F, Δt',
    chapterId: 'bab1',
    description: 'Interaksi gaya rata-rata yang bekerja selama selang waktu kontak tertentu.',
    x: 150,
    y: 65,
  },
  {
    id: 'impuls',
    label: 'Impuls (I)',
    formula: 'I = F · Δt',
    chapterId: 'bab1',
    description: 'Besaran vektor yang menyatakan hasil kali gaya dengan selang waktu kerjanya (luas kurva F-t).',
    x: 150,
    y: 185,
  },
  {
    id: 'momentum',
    label: 'Momentum Linear (p)',
    formula: 'p = m · v',
    chapterId: 'bab1',
    description: 'Ukuran kesulitan menghentikan benda yang bergerak; hasil kali massa dan kecepatan.',
    x: 450,
    y: 65,
  },
  {
    id: 'teorema',
    label: 'Teorema Impuls-Momentum',
    formula: 'I = Δp = m(v₂ - v₁)',
    chapterId: 'bab1',
    description: 'Impuls yang bekerja pada benda sama dengan perubahan momentum yang dialami benda tersebut.',
    x: 450,
    y: 185,
  },
  {
    id: 'kekekalan',
    label: 'Hukum Kekekalan Momentum',
    formula: 'Σp_awal = Σp_akhir',
    chapterId: 'bab2',
    description: 'Pada sistem terisolasi (ΣF_luar = 0), momentum total sebelum dan sesudah interaksi adalah konstan.',
    x: 450,
    y: 305,
  },
  {
    id: 'lenting_sempurna',
    label: 'Lenting Sempurna (e = 1)',
    formula: 'Ek_awal = Ek_akhir',
    chapterId: 'bab3',
    description: 'Energi kinetik sistem kekal dan kedua benda memantul penuh tanpa kehilangan energi mekanik.',
    x: 165,
    y: 420,
  },
  {
    id: 'lenting_sebagian',
    label: 'Lenting Sebagian (0 < e < 1)',
    formula: '0 < e < 1',
    chapterId: 'bab3',
    description: 'Sebagian energi kinetik berubah menjadi panas atau bunyi; umum terjadi pada bola memantul.',
    x: 450,
    y: 420,
  },
  {
    id: 'tidak_lenting',
    label: 'Tidak Lenting (e = 0)',
    formula: "v₁' = v₂' = v'",
    chapterId: 'bab3',
    description: 'Kedua benda menyatu dan bergerak bersama setelah bertumbukan.',
    x: 735,
    y: 420,
  },
  {
    id: 'aplikasi',
    label: 'Aplikasi Teknologi',
    formula: 'Roket, Airbag, Olahraga',
    chapterId: 'bab4',
    description: 'Penerapan prinsip impuls untuk memperpanjang Δt (keselamatan) serta aksi-reaksi momentum roket.',
    x: 750,
    y: 185,
  },
];

export const CONCEPT_MAP_EDGES: { from: string; to: string; label: string }[] = [
  { from: 'gaya', to: 'impuls', label: 'menghasilkan' },
  { from: 'impuls', to: 'teorema', label: 'setara dengan' },
  { from: 'momentum', to: 'teorema', label: 'perubahan Δp' },
  { from: 'teorema', to: 'kekekalan', label: 'jika ΣF_luar = 0' },
  { from: 'teorema', to: 'aplikasi', label: 'rekayasa Δt' },
  { from: 'kekekalan', to: 'lenting_sempurna', label: 'e = 1' },
  { from: 'kekekalan', to: 'lenting_sebagian', label: '0 < e < 1' },
  { from: 'kekekalan', to: 'tidak_lenting', label: 'e = 0' },
];

export interface LearningStyleQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    style: LearningStyle;
  }[];
}

export const LEARNING_STYLE_QUESTIONS: LearningStyleQuestion[] = [
  {
    id: 'q1',
    question: 'Saat pertama kali mempelajari konsep fisika baru seperti Momentum, cara mana yang paling cepat membantu Anda paham?',
    options: [
      { label: 'Melihat diagram vektor panah kecepatan dan animasi tumbukan', style: 'Visual' },
      { label: 'Mendengarkan penjelasan lisan dosen/guru atau diskusi kelompok', style: 'Auditori' },
      { label: 'Langsung mencoba menggeser massa & kecepatan di simulasi PhET', style: 'Kinestetik' },
      { label: 'Membaca penurunan rumus matematis p = m·v secara bertahap', style: 'Logis' },
    ],
  },
  {
    id: 'q2',
    question: 'Ketika mengerjakan soal cerita tumbukan dua mobil, apa langkah pertama yang biasa Anda lakukan?',
    options: [
      { label: 'Menggambar sketsa arah gerak sebelum dan sesudah tumbukan', style: 'Visual' },
      { label: 'Membaca ulang soal dengan suara pelan atau membayangkan narasinya', style: 'Auditori' },
      { label: 'Memperagakan arah tabrakan menggunakan tangan atau benda di meja', style: 'Kinestetik' },
      { label: 'Mendata variabel diketahui (m1, v1, m2, v2) lalu menyusun persamaan', style: 'Logis' },
    ],
  },
  {
    id: 'q3',
    question: 'Media belajar digital mana yang paling Anda sukai dalam platform pembelajaran adaptif?',
    options: [
      { label: 'Infografis peta konsep dan grafik gaya terhadap waktu (F-t)', style: 'Visual' },
      { label: 'Video penjelasan berurutan dengan narasi suara yang jelas', style: 'Auditori' },
      { label: 'Game target tumbukan dan laboratorium virtual interaktif', style: 'Kinestetik' },
      { label: 'Contoh soal bertingkat dengan langkah aljabar dan verifikasi satuan', style: 'Logis' },
    ],
  },
  {
    id: 'q4',
    question: 'Saat mengingat rumus Hubungan Impuls dan Momentum (F · Δt = m · Δv), bagaimana Anda mengingatnya?',
    options: [
      { label: 'Mengingat bentuk visual luas daerah di bawah grafik F terhadap t', style: 'Visual' },
      { label: 'Mengucapkan polanya berulang: "gaya kali waktu sama dengan perubahan momentum"', style: 'Auditori' },
      { label: 'Mengingat sensasi menekuk lutut saat mendarat agar waktu sentuh lebih lama', style: 'Kinestetik' },
      { label: 'Menurunkan dari Hukum II Newton F = m · (Δv / Δt)', style: 'Logis' },
    ],
  },
  {
    id: 'q5',
    question: 'Jika hasil simulasi PhET menunjukkan arah benda memantul berlawanan, apa reaksi Anda?',
    options: [
      { label: 'Mengamati perubahan panjang dan arah panah vektor momentum', style: 'Visual' },
      { label: 'Berdiskusi atau bertanya ke asisten belajar mengenai mengapa itu terjadi', style: 'Auditori' },
      { label: 'Mengubah nilai elastisitas dan mengulang tumbukan berkali-kali', style: 'Kinestetik' },
      { label: 'Menghitung tanda positif/negatif kecepatannya untuk mengecek kekekalan', style: 'Logis' },
    ],
  },
  {
    id: 'q6',
    question: 'Dalam sesi kelas online atau belajar mandiri, suasana seperti apa yang paling efektif untuk Anda?',
    options: [
      { label: 'Slide terstruktur dengan warna kontras dan anotasi diagram yang rapi', style: 'Visual' },
      { label: 'Sesi tanya jawab interaktif via Zoom meeting dan forum diskusi', style: 'Auditori' },
      { label: 'Tantangan praktik langsung atau misi eksperimen singkat', style: 'Kinestetik' },
      { label: 'Studi kasus analitis lengkap dengan rubrik penilaian yang terukur', style: 'Logis' },
    ],
  },
];

export const INTEREST_TOPICS = [
  'Keselamatan Otomotif (Airbag & Zona Remuk)',
  'Olahraga & Permainan (Biliar, Sepak Bola, Tenis)',
  'Antariksa & Teknologi Roket (Propulsi)',
  'Rekayasa Robotika & Mekanika Industri',
];

export const CHAPTERS_DATA: Record<ChapterId, ChapterContent> = {
  bab1: {
    id: 'bab1',
    number: 'Bab 1',
    title: 'Konsep Momentum & Impuls',
    shortTitle: 'Momentum & Impuls',
    subtitle: 'Memahami ukuran gerak benda bermassa, gaya kontak sesaat, dan teorema impuls-momentum.',
    tujuanPembelajaran:
      'Mahasiswa/siswa mampu mendefinisikan momentum linear dan impuls sebagai besaran vektor, menghitung impuls dari grafik F-t, serta menerapkan teorema impuls-momentum untuk menyelesaikan persoalan kontekstual.',
    kktpTarget: 75,
    subMaterials: [
      {
        id: 'bab1-sub1',
        title: '1.1 Pengertian Momentum Linear (p)',
        summary:
          'Momentum linear adalah ukuran kesukaran untuk menghentikan gerak suatu benda. Benda yang bermassa besar atau bergerak sangat cepat memiliki momentum yang besar. Momentum merupakan besaran vektor yang arahnya selalu searah dengan vektor kecepatan.',
        formula: 'p = m · v',
        formulaNote: 'p = momentum (kg·m/s), m = massa benda (kg), v = kecepatan benda (m/s)',
        workedExample: {
          problem: 'Sebuah truk bermassa 2.000 kg melaju ke arah timur dengan kecepatan 15 m/s. Berapakah besar momentum truk tersebut?',
          steps: [
            'Diketahui: massa m = 2.000 kg, kecepatan v = +15 m/s (arah timur)',
            'Gunakan persamaan momentum: p = m · v',
            'p = 2.000 kg × 15 m/s = 30.000 kg·m/s',
          ],
          answer: '30.000 kg·m/s ke arah timur',
        },
        adaptiveTips: {
          Visual: 'Bayangkan panah vektor momentum: semakin panjang panah kecepatan atau semakin besar kotak massanya, semakin besar momentum totalnya.',
          Auditori: 'Ucapkan secara intuitif: "Truk berat yang melaju cepat jauh lebih sulit direm daripada sepeda kecil, itulah makna fisis momentum."',
          Kinestetik: 'Bandingkan sensasi menangkap bola tenis vs bola basket dengan kecepatan sama; massa lebih besar memberi dorongan lebih kuat di tangan.',
          Logis: 'Perhatikan analisis dimensi: [M][L][T]⁻¹ menghasilkan satuan kg·m/s, dan tanda (+/-) wajib dijaga karena momentum besaran vektor.',
        },
      },
      {
        id: 'bab1-sub2',
        title: '1.2 Konsep Impuls & Grafik Gaya-Waktu (F-t)',
        summary:
          'Impuls adalah hasil kali gaya rata-rata dengan selang waktu singkat selama gaya tersebut bekerja pada benda. Apabila gaya berubah terhadap waktu, besar impuls sama dengan luas daerah di bawah kurva grafik gaya (F) terhadap waktu (t).',
        formula: 'I = F · Δt  |  I = Luas Kurva (F-t)',
        formulaNote: 'I = impuls (N·s), F = gaya rata-rata (N), Δt = selang waktu kontak (s)',
        workedExample: {
          problem: 'Sebuah bola ditendang dengan gaya rata-rata 120 N selama selang waktu kontak 0,05 sekon. Hitunglah besar impuls yang bekerja pada bola!',
          steps: [
            'Diketahui: F = 120 N, Δt = 0,05 s',
            'Substitusi ke rumus impuls: I = F · Δt',
            'I = 120 N × 0,05 s = 6 N·s',
          ],
          answer: '6 N·s searah gaya tendangan',
        },
        adaptiveTips: {
          Visual: 'Fokus pada bentuk bangun datar di bawah grafik F-t (persegi panjang atau segitiga) untuk menghitung luasnya sebagai impuls.',
          Auditori: 'Dengarkan bunyi kontak singkat seperti pukulan raket atau tendangan bola: semakin lama kontak raket menyentuh bola, impuls makin besar.',
          Kinestetik: 'Saat memukul bola dengan ayunan lanjutan (follow-through), waktu sentuh Δt bertambah sehingga impuls dorongan lebih optimal.',
          Logis: 'Verifikasi kesetaraan satuan: 1 N·s = 1 (kg·m/s²)·s = 1 kg·m/s, identik dengan satuan momentum.',
        },
      },
      {
        id: 'bab1-sub3',
        title: '1.3 Teorema Impuls dan Perubahan Momentum',
        summary:
          'Dari Hukum II Newton (F = m·a = m·Δv/Δt), diperoleh bahwa impuls yang bekerja pada suatu benda sama dengan perubahan momentum benda tersebut. Prinsip ini menjelaskan mengapa memperpanjang waktu kontak Δt dapat memperkecil gaya benturan F.',
        formula: 'I = Δp = m(v₂ - v₁)',
        formulaNote: 'v₁ = kecepatan awal (m/s), v₂ = kecepatan akhir (m/s)',
        workedExample: {
          problem: 'Bola bermassa 0,4 kg bergerak ke kanan dengan laju 10 m/s, lalu dipukul hingga berbalik arah ke kiri dengan laju 15 m/s dalam waktu 0,02 s. Tentukan impuls dan gaya rata-rata pukulan!',
          steps: [
            'Tetapkan arah ke kanan (+): v₁ = +10 m/s, ke kiri (-): v₂ = -15 m/s',
            'Hitung perubahan momentum: Δp = m(v₂ - v₁) = 0,4 × (-15 - 10) = 0,4 × (-25) = -10 kg·m/s',
            'Impuls I = Δp = -10 N·s (arah ke kiri)',
            'Gaya rata-rata: F = I / Δt = -10 / 0,02 = -500 N',
          ],
          answer: 'Impuls = 10 N·s ke kiri, Gaya rata-rata = 500 N ke kiri',
        },
        adaptiveTips: {
          Visual: 'Gunakan warna berbeda untuk panah v₁ (ke kanan) dan v₂ (ke kiri) agar tidak salah memberi tanda minus.',
          Auditori: 'Ingat kalimat kunci: "Berbalik arah berarti selisih kecepatannya bukan dikurangi langsung, melainkan dijumlahkan besarnya karena arah berlawanan."',
          Kinestetik: 'Coba lompat kecil dan mendarat dengan lutut ditekuk vs lutut kaku; lutut ditekuk memperbesar Δt sehingga gaya F di kaki mengecil.',
          Logis: 'Kesalahan tersering ada pada tanda vektor v₂. Selalu definisikan sumbu acuan (+ ke kanan, - ke kiri) sebelum substitusi.',
        },
      },
    ],
    video: {
      title: 'Video Pembelajaran Bab 1: Momentum, Impuls, dan Makna Fisis Grafik F-t',
      duration: '08:42',
      channelName: 'LearnMomentum Studio Fisika',
      youtubeEmbedUrl: 'https://www.youtube.com/embed/XFhntPxow0U',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=XFhntPxow0U',
      keyPoints: [
        { time: '01:15', point: 'Perbedaan benda bermassa besar kecepatan kecil vs massa kecil kecepatan tinggi' },
        { time: '03:40', point: 'Penurunan teorema I = Δp langsung dari Hukum II Newton' },
        { time: '06:05', point: 'Mengapa memantul menghasilkan perubahan momentum lebih besar daripada berhenti' },
      ],
      checkpointQuestion: 'Jika dua benda bermassa sama mengalami gaya benturan yang sama besar, bagaimana cara memperkecil gaya yang dirasakan benda?',
      checkpointAnswer: 'Dengan memperpanjang selang waktu kontak (Δt) saat benturan terjadi, karena F = Δp / Δt berbanding terbalik dengan Δt.',
    },
    pretestQuestions: [
      {
        id: 'bab1-pre-1',
        question: 'Menurut pemahaman awal Anda, mengapa sebuah truk bermuatan penuh yang melaju pelan tetap jauh lebih sulit dihentikan dibandingkan sepeda motor yang melaju dengan kecepatan sama? Jelaskan kaitannya dengan besaran fisika!',
        contextHint: 'Hubungkan antara massa benda, kecepatan, dan kecenderungan mempertahankan gerak.',
        rubricKeywords: ['massa', 'kecepatan', 'momentum', 'p = m v', 'gaya', 'sulit dihentikan'],
        referenceAnswer: 'Karena truk memiliki massa yang jauh lebih besar sehingga momentumnya (p = m·v) jauh lebih besar. Untuk menghentikannya dibutuhkan perubahan momentum dan impuls yang lebih besar pula.',
      },
      {
        id: 'bab1-pre-2',
        question: 'Mengapa saat melompat dari tempat agak tinggi, kita secara refleks menekuk lutut saat mendarat? Jelaskan hubungannya dengan gaya dan waktu sentuh!',
        contextHint: 'Gunakan konsep waktu kontak saat kaki menyentuh lantai dan gaya benturan.',
        rubricKeywords: ['waktu', 'lama', 'gaya', 'kecil', 'impuls', 'teorema', 'delta t'],
        referenceAnswer: 'Menekuk lutut memperpanjang selang waktu kontak (Δt) saat berhenti. Karena impuls perubahan momentum tetap (I = F·Δt), memperbesar Δt membuat gaya rata-rata (F) pada lutut menjadi lebih kecil sehingga tidak cedera.',
      },
    ],
    posttestQuestions: [
      {
        id: 'bab1-post-1',
        question: 'Sebuah bola kasti bermassa 0,2 kg bergerak ke kanan dengan kecepatan 20 m/s, kemudian dipukul sehingga berbalik ke kiri dengan kecepatan 30 m/s dalam waktu kontak 0,01 sekon. Jelaskan langkah perhitungan impuls dan gaya rata-rata pemukul beserta makna tanda arah vektornya!',
        contextHint: 'Sertakan penetapan arah (+ dan -), Δp = m(v2 - v1), serta perhitungan F = I / Δt.',
        rubricKeywords: ['berlawanan', 'negatif', '-30', '50', '10', '1000', 'impuls', 'vektor'],
        referenceAnswer: 'Dengan arah kanan (+) dan kiri (-), v1 = +20 m/s dan v2 = -30 m/s. Perubahan momentum Δp = 0,2 × (-30 - 20) = -10 kg·m/s. Maka impuls I = -10 N·s (ke kiri) dan gaya rata-rata F = -10 / 0,01 = -1000 N (arah ke kiri).',
      },
      {
        id: 'bab1-post-2',
        question: 'Sebuah mobil menabrak tumpukan karung jerami vs menabrak tembok beton pada kecepatan awal yang sama. Analisislah perbandingan impuls, perubahan momentum, waktu kontak, dan gaya benturan di kedua kasus tersebut!',
        contextHint: 'Bandingkan Δp total keduanya hingga berhenti, lalu bandingkan Δt dan F.',
        rubricKeywords: ['impuls sama', 'perubahan momentum sama', 'waktu kontak', 'jerami lebih lama', 'gaya lebih kecil'],
        referenceAnswer: 'Pada kedua kasus mobil berhenti dari kecepatan yang sama sehingga perubahan momentum (Δp) dan impuls totalnya (I) sama besar. Namun karung jerami memperpanjang waktu kontak (Δt), sehingga gaya rata-rata benturan (F = I/Δt) menjadi jauh lebih kecil dibanding tembok beton.',
      },
    ],
    quizQuestions: [
      {
        id: 'b1q1',
        question: 'Sebuah benda bermassa 4 kg bergerak dengan kecepatan 6 m/s. Besar momentum benda tersebut adalah...',
        options: ['10 kg·m/s', '18 kg·m/s', '24 kg·m/s', '36 kg·m/s'],
        correctIndex: 2,
        explanation: 'p = m · v = 4 kg × 6 m/s = 24 kg·m/s.',
      },
      {
        id: 'b1q2',
        question: 'Besaran fisika yang nilainya sama dengan luas daerah di bawah kurva grafik gaya (F) terhadap waktu (t) adalah...',
        options: ['Daya mekanik', 'Impuls', 'Percepatan', 'Energi potensial'],
        correctIndex: 1,
        explanation: 'Karena I = ∫ F dt (atau F·Δt untuk gaya tetap), luas di bawah kurva grafik F-t menyatakan Impuls.',
      },
      {
        id: 'b1q3',
        question: 'Bola bermassa 0,5 kg dilempar ke dinding dengan kecepatan 8 m/s dan memantul kembali dengan kecepatan 6 m/s. Besar impuls yang diterima bola adalah...',
        options: ['1 N·s', '2 N·s', '7 N·s', '14 N·s'],
        correctIndex: 2,
        explanation: 'Karena berbalik arah: Δv = -6 - 8 = -14 m/s. |I| = m·|Δv| = 0,5 × 14 = 7 N·s.',
      },
    ],
    simulationPreset: {
      label: 'Eksperimen Bab 1: Impuls & Perubahan Momentum',
      m1: 2.0,
      v1: 4.0,
      m2: 4.0,
      v2: 0.0,
      restitution: 1.0,
      guidance: 'Amati bagaimana Benda 1 (2 kg) menumbuk Benda 2 (4 kg) yang diam. Perhatikan perubahan vektor momentum Δp₁ dan Δp₂ yang besarnya sama namun berlawanan arah!',
    },
  },

  bab2: {
    id: 'bab2',
    number: 'Bab 2',
    title: 'Hukum Kekekalan Momentum',
    shortTitle: 'Kekekalan Momentum',
    subtitle: 'Menganalisis sistem terisolasi, kesetaraan momentum sebelum dan sesudah interaksi, serta peristiwa tolak-menolak.',
    tujuanPembelajaran:
      'Mahasiswa/siswa mampu merumuskan dan menerapkan Hukum Kekekalan Momentum Linear pada sistem dua benda yang bertumbukan maupun berpisah dari keadaan diam (recoil/ledakan).',
    kktpTarget: 75,
    subMaterials: [
      {
        id: 'bab2-sub1',
        title: '2.1 Sistem Terisolasi dan Hukum III Newton',
        summary:
          'Ketika dua benda bertumbukan dalam sistem terisolasi (tidak ada gaya luar seperti gesekan), gaya aksi F₁₂ dan gaya reaksi F₂₁ bekerja dalam selang waktu kontak Δt yang sama persis. Akibatnya I₁ = -I₂ atau Δp₁ + Δp₂ = 0.',
        formula: 'Σp_sebelum = Σp_sesudah',
        formulaNote: 'Berlaku selama resultan gaya eksternal pada sistem sama dengan nol (ΣF_luar = 0)',
        workedExample: {
          problem: 'Mengapa gaya gesek lantai yang besar dapat membuat hukum kekekalan momentum tampak tidak berlaku jika diamati dalam waktu lama?',
          steps: [
            'Gaya gesek adalah gaya eksternal (luar) pada sistem dua benda.',
            'Gaya luar memberikan impuls tambahan I_luar = -f_gesek · Δt yang mengurangi momentum total sistem.',
            'Hukum kekekalan momentum tetap akurat tepat sesaat sebelum dan sesaat sesudah tumbukan (Δt sangat singkat).',
          ],
          answer: 'Karena gaya luar bekerja mengubah momentum total sistem jika Δt cukup lama.',
        },
        adaptiveTips: {
          Visual: 'Lihat dua bola di lintasan licin tanpa gesekan: panah momentum total di panel atas tetap konstan sebelum dan sesudah tabrakan.',
          Auditori: 'Prinsip utamanya: "Apa yang hilang oleh benda satu akan diterima sepenuhnya oleh benda dua."',
          Kinestetik: 'Uji di atas lantai licin atau simulasi PhET: dorong dua kursi beroda secara berlawanan, keduanya terdorong saling menjauh.',
          Logis: 'F₁₂ = -F₂₁ dikalikan Δt menghasilkan Δp₁ = -Δp₂, lalu dipindah ruas menjadi p₁ + p₂ = p₁\' + p₂\'.',
        },
      },
      {
        id: 'bab2-sub2',
        title: '2.2 Persamaan Umum Kekekalan Momentum',
        summary:
          'Untuk dua benda bermassa m₁ dan m₂ dengan kecepatan awal v₁ dan v₂ serta kecepatan akhir v₁\' dan v₂\', jumlah momentum linear total sebelum interaksi sama dengan sesudah interaksi.',
        formula: "m₁·v₁ + m₂·v₂ = m₁·v₁' + m₂·v₂'",
        formulaNote: 'Gunakan tanda (+) untuk arah kanan dan (-) untuk arah kiri secara konsisten',
        workedExample: {
          problem: 'Bola A (2 kg) bergerak ke kanan 5 m/s menumbuk bola B (3 kg) yang diam. Setelah tumbukan, bola B bergerak ke kanan 4 m/s. Tentukan kecepatan bola A sesudah tumbukan!',
          steps: [
            'Diketahui: m₁ = 2 kg, v₁ = +5 m/s, m₂ = 3 kg, v₂ = 0, v₂\' = +4 m/s',
            'm₁v₁ + m₂v₂ = m₁v₁\' + m₂v₂\'',
            '(2)(5) + (3)(0) = 2v₁\' + (3)(4) → 10 = 2v₁\' + 12',
            '2v₁\' = -2 → v₁\' = -1 m/s',
          ],
          answer: '1 m/s ke arah kiri (memantul berbalik arah)',
        },
        adaptiveTips: {
          Visual: 'Buat dua kolom visual: Kiri = Sebelum Tumbukan, Kanan = Sesudah Tumbukan, lalu samakan total panjang vektornya.',
          Auditori: 'Bacakan hasil v₁\' = -1 m/s sebagai: "negatif artinya bola A terpental kembali ke kiri."',
          Kinestetik: 'Atur m1=2, v1=5, m2=3, v2=0 di simulasi lab virtual kami untuk melihat langsung bola A memantul ke kiri!',
          Logis: 'Selalu cek hasil dengan menjumlahkan kembali m₁v₁\' + m₂v₂\' apakah hasilnya sama persis dengan m₁v₁ + m₂v₂.',
        },
      },
      {
        id: 'bab2-sub3',
        title: '2.3 Peristiwa Recoil / Ledakan (Momentum Awal Nol)',
        summary:
          'Pada peristiwa terpisahnya dua benda dari keadaan diam—seperti senapan yang menembakkan peluru, orang melompat dari perahu, atau pemisahan tahap roket—momentum awal total sama dengan nol, sehingga kedua benda bergerak saling berlawanan arah.',
        formula: "0 = m₁·v₁' + m₂·v₂'  ⇒  m₁·v₁' = -m₂·v₂'",
        formulaNote: 'Benda bermassa lebih kecil akan terpental dengan kecepatan jauh lebih besar',
        workedExample: {
          problem: 'Seorang anak bermassa 45 kg berdiri diam di atas papan luncur (5 kg), lalu melompat ke depan dengan kecepatan 2 m/s relatif terhadap tanah. Berapa kecepatan papan luncur terdorong ke belakang?',
          steps: [
            'Keadaan awal diam: Σp_awal = 0',
            'm_anak · v_anak\' + m_papan · v_papan\' = 0',
            '(45)(+2) + (5)(v_papan\') = 0 → 90 + 5 v_papan\' = 0',
            'v_papan\' = -18 m/s',
          ],
          answer: '18 m/s ke arah belakang',
        },
        adaptiveTips: {
          Visual: 'Bayangkan dua panah keluar dari titik tengah yang sama dengan luas (massa × panjang panah) sama besar namun berlawanan arah.',
          Auditori: 'Contoh nyata paling akrab: saat menembak atau melempar bola berat di atas skateboard, badan kita otomatis terdorong ke belakang.',
          Kinestetik: 'Saat melempar benda ke depan sambil berdiri di atas kursi beroda, tubuh langsung bergerak mundur.',
          Logis: 'Rasio kecepatan berbanding terbalik dengan rasio massa: |v₁\'/v₂\'| = m₂/m₁.',
        },
      },
    ],
    video: {
      title: 'Video Pembelajaran Bab 2: Hukum Kekekalan Momentum & Fenomena Recoil',
      duration: '09:18',
      channelName: 'LearnMomentum Studio Fisika',
      youtubeEmbedUrl: 'https://www.youtube.com/embed/Xe2-K6gA2uM',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=Xe2-K6gA2uM',
      keyPoints: [
        { time: '01:50', point: 'Syarat mutlak berlakunya Hukum Kekekalan Momentum (ΣF_luar = 0)' },
        { time: '04:25', point: 'Analisis tumbukan dua benda dengan tanda arah kecepatan (+ / -)' },
        { time: '07:10', point: 'Fenomena tolak belakang (recoil) pada perahu dan peluncuran peluru' },
      ],
      checkpointQuestion: 'Jika seseorang melompat ke depan dari atas perahu yang diam di air tenang, ke mana arah gerak perahu dan mengapa?',
      checkpointAnswer: 'Perahu bergerak ke belakang karena momentum awal sistem = 0, sehingga momentum perahu harus berlawanan arah dengan momentum pelompat agar totalnya tetap nol.',
    },
    pretestQuestions: [
      {
        id: 'bab2-pre-1',
        question: 'Jika seseorang berdiri di atas perahu yang diam di permukaan danau tenang lalu melompat ke dermaga di depan, apa yang terjadi pada perahu? Jelaskan alasan fisikanya!',
        contextHint: 'Pertimbangkan kondisi awal sistem yang diam dan interaksi antara kaki dengan perahu.',
        rubricKeywords: ['belakang', 'mundur', 'kekekalan momentum', 'aksi reaksi', 'nol'],
        referenceAnswer: 'Perahu akan terdorong mundur ke belakang. Karena momentum awal sistem nol, agar momentum total tetap kekal maka momentum perahu berlawanan arah dengan gerak pelompat.',
      },
      {
        id: 'bab2-pre-2',
        question: 'Dalam kondisi seperti apa jumlah momentum total dua bola biliar yang bertumbukan bisa dianggap kekal?',
        contextHint: 'Fokus pada pengaruh gaya dari luar sistem seperti gesekan meja.',
        rubricKeywords: ['gaya luar', 'nol', 'terisolasi', 'gesekan', 'abaikan'],
        referenceAnswer: 'Momentum total kekal apabila sistem terisolasi atau resultan gaya eksternal (seperti gesekan) sama dengan nol atau dapat diabaikan selama waktu tumbukan yang sangat singkat.',
      },
    ],
    posttestQuestions: [
      {
        id: 'bab2-post-1',
        question: 'Sebuah senapan bermassa 4 kg menembakkan peluru bermassa 0,02 kg dengan kecepatan 400 m/s ke kanan. Hitung dan jelaskan kecepatan hentakan balik (recoil) senapan beserta makna tanda vektornya!',
        contextHint: 'Gunakan persamaan kekekalan momentum dari keadaan awal diam (Σp_awal = 0).',
        rubricKeywords: ['0', '8', '-2', '2 m/s', 'kiri', 'berlawanan', 'recoil'],
        referenceAnswer: 'Momentum awal = 0. Maka 0 = m_p·v_p\' + m_s·v_s\' → 0 = (0,02)(400) + (4)(v_s\') → 4 v_s\' = -8 → v_s\' = -2 m/s. Tanda negatif menunjukkan senapan menghentak 2 m/s ke kiri (berlawanan arah peluru).',
      },
      {
        id: 'bab2-post-2',
        question: 'Gerbong A (1.000 kg) melaju 6 m/s ke kanan menumbuk gerbong B (2.000 kg) yang diam. Jika setelah tumbukan gerbong B melaju 3 m/s ke kanan, berapakah kecepatan gerbong A sesudah tumbukan? Uraikan langkah penyelesaiannya!',
        contextHint: 'Terapkan m1·v1 + m2·v2 = m1·v1\' + m2·v2\'.',
        rubricKeywords: ['6000', '0', 'diam', 'berhenti', 'm1v1'],
        referenceAnswer: 'Σp_awal = (1000)(6) + (2000)(0) = 6000 kg·m/s. Σp_akhir = (1000)v_A\' + (2000)(3) = 1000 v_A\' + 6000. Disamakan: 6000 = 1000 v_A\' + 6000, maka v_A\' = 0 m/s (gerbong A berhenti diam).',
      },
    ],
    quizQuestions: [
      {
        id: 'b2q1',
        question: 'Syarat agar Hukum Kekekalan Momentum Linear berlaku pada suatu sistem adalah...',
        options: ['Kecepatan benda harus selalu sama', 'Resultan gaya eksternal pada sistem sama dengan nol', 'Energi kinetik selalu bertambah', 'Massa kedua benda harus identik'],
        correctIndex: 1,
        explanation: 'Hukum Kekekalan Momentum berlaku ketika sistem terisolasi, yaitu ΣF_eksternal = 0.',
      },
      {
        id: 'b2q2',
        question: 'Troli A (2 kg) bergerak 4 m/s ke kanan menumbuk Troli B (2 kg) yang diam. Jika setelah tumbukan Troli A diam, kecepatan Troli B adalah...',
        options: ['2 m/s ke kanan', '4 m/s ke kanan', '4 m/s ke kiri', '8 m/s ke kanan'],
        correctIndex: 1,
        explanation: 'p_awal = 2×4 + 0 = 8. Karena Troli A diam (p_A\'=0), maka 2×v_B\' = 8 → v_B\' = 4 m/s ke kanan.',
      },
      {
        id: 'b2q3',
        question: 'Pada peluncuran peluru dari meriam yang awalnya diam, jika massa meriam 100 kali massa peluru, perbandingan kelajuan recoil meriam dan kelajuan peluru adalah...',
        options: ['1 : 100', '100 : 1', '1 : 10', '1 : 1'],
        correctIndex: 0,
        explanation: 'm_m · v_m = m_p · v_p → v_m / v_p = m_p / m_m = 1 / 100.',
      },
    ],
    simulationPreset: {
      label: 'Eksperimen Bab 2: Kekekalan Momentum Massa Berbeda',
      m1: 1.5,
      v1: 5.0,
      m2: 3.0,
      v2: -1.0,
      restitution: 0.8,
      guidance: 'Bandingkan nilai Momentum Total sebelum dan sesudah tumbukan pada panel pembacaan. Meski kecepatan masing-masing berubah, Momentum Total selalu tetap konstan!',
    },
  },

  bab3: {
    id: 'bab3',
    number: 'Bab 3',
    title: 'Jenis-Jenis Tumbukan & Koefisien Restitusi',
    shortTitle: 'Jenis Tumbukan',
    subtitle: 'Membedakan tumbukan lenting sempurna, lenting sebagian, dan tidak lenting sama sekali melalui koefisien restitusi (e).',
    tujuanPembelajaran:
      'Mahasiswa/siswa mampu mengklasifikasikan tumbukan berdasarkan nilai koefisien restitusi (e) dan hukum kekekalan energi kinetik, serta menghitung kecepatan akhir benda pada tiap jenis tumbukan.',
    kktpTarget: 75,
    subMaterials: [
      {
        id: 'bab3-sub1',
        title: '3.1 Koefisien Restitusi (e) & Tumbukan Lenting Sempurna (e = 1)',
        summary:
          'Koefisien restitusi (e) adalah nilai negatif perbandingan kecepatan relatif sesudah tumbukan terhadap kecepatan relatif sebelum tumbukan (0 ≤ e ≤ 1). Pada tumbukan lenting sempurna (e = 1), baik momentum maupun energi kinetik sistem kekal sepenuhnya.',
        formula: "e = -(v₁' - v₂') / (v₁ - v₂) = 1",
        formulaNote: 'Pada lenting sempurna: Σp kekal DAN ΣEk kekal',
        workedExample: {
          problem: 'Bola A (1 kg, v₁ = +6 m/s) bertumbukan lenting sempurna (e = 1) dengan bola B (1 kg, v₂ = 0 m/s). Tentukan kecepatan masing-masing setelah tumbukan!',
          steps: [
            'Kekekalan momentum: (1)(6) + 0 = v₁\' + v₂\' → v₁\' + v₂\' = 6',
            'Koefisien restitusi e = 1: -(v₁\' - v₂\') / (6 - 0) = 1 → v₂\' - v₁\' = 6',
            'Eliminasi/jumlahkan kedua persamaan: 2v₂\' = 12 → v₂\' = 6 m/s',
            'Substitusi kembali: v₁\' = 0 m/s',
          ],
          answer: 'Bola A berhenti (0 m/s), Bola B bergerak 6 m/s ke kanan (bertukar kecepatan)',
        },
        adaptiveTips: {
          Visual: 'Ingat ayunan Newton (Newton’s Cradle) di logo LearnMomentum: bola pertama berhenti dan bola terakhir melesat dengan kelajuan sama!',
          Auditori: 'Lenting sempurna itu ideal: tidak ada energi yang hilang menjadi suara benturan atau panas.',
          Kinestetik: 'Setel slider Elastisitas e = 1.0 di Lab Virtual dan buat m1 = m2, saksikan pertukaran kecepatan sempurna.',
          Logis: 'Jika massa sama dan lenting sempurna, kedua benda selalu bertukar vektor kecepatan: v₁\' = v₂ dan v₂\' = v₁.',
        },
      },
      {
        id: 'bab3-sub2',
        title: '3.2 Tumbukan Lenting Sebagian (0 < e < 1)',
        summary:
          'Sebagian besar tumbukan di dunia nyata bersifat lenting sebagian. Momentum tetap kekal, namun sebagian energi kinetik berubah menjadi energi panas, bunyi, atau deformasi sehingga energi kinetik total berkurang.',
        formula: '0 < e < 1  |  e = √(h₂ / h₁)',
        formulaNote: 'Untuk bola jatuh bebas ke lantai: h₁ = tinggi awal, h₂ = tinggi pantulan berikutnya',
        workedExample: {
          problem: 'Sebuah bola dijatuhkan dari ketinggian 1,8 meter dan memantul kembali setinggi 0,8 meter. Berapa koefisien restitusi antara bola dan lantai?',
          steps: [
            'Gunakan persamaan pantulan lantai: e = √(h₂ / h₁)',
            'e = √(0,8 / 1,8) = √(4 / 9)',
            'e = 2 / 3 ≈ 0,67',
          ],
          answer: 'Koefisien restitusi e = 0,67 (lenting sebagian)',
        },
        adaptiveTips: {
          Visual: 'Lihat tinggi pantulan bola basket yang makin rendah di tiap pantulan: itu bukti langsung 0 < e < 1.',
          Auditori: 'Suara "dug" saat bola memantul menunjukkan ada energi kinetik yang berubah menjadi energi bunyi.',
          Kinestetik: 'Geser slider Elastisitas ke e = 0.5 pada Lab Virtual dan amati penurunan nilai Total Energi Kinetik (Ek) sesudah tumbukan.',
          Logis: 'Tinggi pantulan berikutnya selalu memenuhi barisan geometri: h₂ = e² · h₁ dan h₃ = e² · h₂.',
        },
      },
      {
        id: 'bab3-sub3',
        title: '3.3 Tumbukan Tidak Lenting Sama Sekali (e = 0)',
        summary:
          'Pada tumbukan tidak lenting sama sekali, kedua benda menempel atau menyatu sesudah bertumbukan dan bergerak bersama dengan satu kecepatan akhir yang sama (v₁\' = v₂\' = v\'). Kehilangan energi kinetik mencapai nilai maksimum.',
        formula: "m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v'",
        formulaNote: "e = 0 karena v₁' - v₂' = 0 (tidak ada kecepatan relatif pemisahan)",
        workedExample: {
          problem: 'Gerbong 1 (1000 kg) melaju 6 m/s ke kanan menumbuk dan menyatu dengan gerbong 2 (2000 kg) yang diam. Tentukan kecepatan bersama keduanya sesudah tumbukan!',
          steps: [
            'Karena menyatu, tumbukan tidak lenting sama sekali (e = 0)',
            'm₁v₁ + m₂v₂ = (m₁ + m₂)v\'',
            '(1000)(6) + (2000)(0) = (1000 + 2000) v\'',
            '6000 = 3000 v\' → v\' = 2 m/s ke kanan',
          ],
          answer: '2 m/s ke arah kanan (bergerak menyatu)',
        },
        adaptiveTips: {
          Visual: 'Dua balok plastisin atau dua gerbong kereta yang terkunci menjadi satu kesatuan blok bermassa (m₁ + m₂).',
          Auditori: 'Ciri soal tidak lenting sama sekali: kata kunci "menyatu", "bersarang", "bergabung", atau "bergerak bersama".',
          Kinestetik: 'Setel slider Elastisitas e = 0.0 di simulasi kami dan jalankan tumbukan untuk melihat kedua benda menempel.',
          Logis: 'Hitung ΔEk = Ek_awal - Ek_akhir untuk mengetahui berapa Joule energi yang hilang menjadi deformasi/panas.',
        },
      },
    ],
    video: {
      title: 'Video Pembelajaran Bab 3: Analisis 3 Jenis Tumbukan & Koefisien Restitusi',
      duration: '10:05',
      channelName: 'LearnMomentum Studio Fisika',
      youtubeEmbedUrl: 'https://www.youtube.com/embed/M2w6r2q9o4I',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=M2w6r2q9o4I',
      keyPoints: [
        { time: '01:20', point: 'Karakteristik kekekalan momentum vs kekekalan energi kinetik pada 3 tumbukan' },
        { time: '05:00', point: 'Cara menghitung koefisien restitusi dari kecepatan atau tinggi pantulan bola' },
        { time: '08:15', point: 'Studi kasus balistik dan penggabungan gerbong pada e = 0' },
      ],
      checkpointQuestion: 'Pada ketiga jenis tumbukan (e=1, 0<e<1, e=0), besaran fisika apa yang SELALU kekal asalkan tidak ada gaya eksternal?',
      checkpointAnswer: 'Momentum linear total sistem selalu kekal pada ketiga jenis tumbukan (sedangkan energi kinetik hanya kekal pada lenting sempurna).',
    },
    pretestQuestions: [
      {
        id: 'bab3-pre-1',
        question: 'Ketika Anda menjatuhkan bola bekel dan segumpal tanah liat (plastisin) ke lantai dari ketinggian sama, perilaku keduanya sangat berbeda. Jelaskan perbedaan kondisi tumbukan keduanya!',
        contextHint: 'Bandingkan kemampuan memantul dan apakah energi gerak tetap bertahan.',
        rubricKeywords: ['memantul', 'lenting', 'tidak lenting', 'menempel', 'energi'],
        referenceAnswer: 'Bola bekel memantul kembali (tumbukan lenting sebagian/mendekati sempurna) karena sifat elastisnya menjaga sebagian besar energi gerak, sedangkan tanah liat menempel/pipih di lantai (tidak lenting sama sekali) karena energinya habis berubah menjadi perubahan bentuk.',
      },
      {
        id: 'bab3-pre-2',
        question: 'Apakah energi kinetik total selalu tetap sama setelah dua benda bertumbukan? Berikan contoh nyata untuk mendukung jawaban Anda!',
        contextHint: 'Pikirkan apakah ada bunyi, panas, atau penyok saat tabrakan terjadi.',
        rubricKeywords: ['tidak selalu', 'lenting sempurna', 'berkurang', 'panas', 'bunyi', 'deformasi'],
        referenceAnswer: 'Tidak selalu. Energi kinetik hanya kekal pada tumbukan lenting sempurna. Pada tabrakan sehari-hari seperti kecelakaan mobil atau bola memantul, sebagian energi kinetik berkurang karena berubah menjadi panas, bunyi, dan deformasi.',
      },
    ],
    posttestQuestions: [
      {
        id: 'bab3-post-1',
        question: 'Bola A bermassa 2 kg bergerak ke kanan 8 m/s menumbuk bola B bermassa 2 kg yang diam. Jika tumbukan bersifat tidak lenting sama sekali (e = 0), tentukan kecepatan bersama setelah tumbukan dan berapa Joule energi kinetik yang hilang!',
        contextHint: 'Hitung v\' dengan (m1+m2)v\', lalu bandingkan Ek_awal dan Ek_akhir.',
        rubricKeywords: ['4 m/s', '64', '32', 'hilang', 'energi kinetik', 'menyatu'],
        referenceAnswer: 'Dengan (2)(8) + 0 = (2+2)v\', didapat v\' = 4 m/s. Ek_awal = 1/2(2)(8²) = 64 J. Ek_akhir = 1/2(4)(4²) = 32 J. Energi kinetik yang hilang adalah 64 - 32 = 32 Joule.',
      },
      {
        id: 'bab3-post-2',
        question: 'Sebuah bola dijatuhkan bebas dari ketinggian 4 meter dan pada pantulan pertama mencapai ketinggian 1 meter. Hitunglah koefisien restitusi e, jenis tumbukannya, dan perkiraan tinggi pantulan kedua!',
        contextHint: 'Gunakan e = √(h2/h1), lalu hitung h3 = e² · h2.',
        rubricKeywords: ['0,5', '1/2', 'lenting sebagian', '0,25', 'restitusi'],
        referenceAnswer: 'e = √(1/4) = 0,5. Karena 0 < e < 1 maka termasuk tumbukan lenting sebagian. Tinggi pantulan kedua h3 = e² · h2 = (0,5)² × 1 = 0,25 meter.',
      },
    ],
    quizQuestions: [
      {
        id: 'b3q1',
        question: 'Pada tumbukan tidak lenting sama sekali, nilai koefisien restitusi (e) adalah...',
        options: ['e = 1', '0 < e < 1', 'e = 0', 'e > 1'],
        correctIndex: 2,
        explanation: 'Pada tumbukan tidak lenting sama sekali kedua benda menyatu (v₁\' = v₂\'), sehingga e = 0.',
      },
      {
        id: 'b3q2',
        question: 'Bola dijatuhkan dari ketinggian 9 m dan memantul setinggi 4 m. Nilai koefisien restitusinya adalah...',
        options: ['4/9', '2/3', '3/2', '1/3'],
        correctIndex: 1,
        explanation: 'e = √(h₂/h₁) = √(4/9) = 2/3.',
      },
      {
        id: 'b3q3',
        question: 'Manakah pernyataan yang BENAR mengenai tumbukan lenting sempurna?',
        options: [
          'Hanya energi kinetik yang kekal',
          'Kedua benda selalu bergerak bersama setelah tumbukan',
          'Momentum total dan energi kinetik total sama-sama kekal',
          'Koefisien restitusi bernilai 0',
        ],
        correctIndex: 2,
        explanation: 'Pada tumbukan lenting sempurna (e = 1), Hukum Kekekalan Momentum dan Hukum Kekekalan Energi Kinetik berlaku bersama-sama.',
      },
    ],
    simulationPreset: {
      label: 'Eksperimen Bab 3: Bandingkan e=1, e=0.5, dan e=0',
      m1: 3.0,
      v1: 4.0,
      m2: 3.0,
      v2: -2.0,
      restitution: 0.0,
      guidance: 'Preset dimulai pada e = 0 (Tidak Lenting). Jalankan simulasi untuk melihat kedua benda menyatu, lalu ubah slider Elastisitas ke 0.5 dan 1.0 untuk membandingkan perubahan Energi Kinetik!',
    },
  },

  bab4: {
    id: 'bab4',
    number: 'Bab 4',
    title: 'Aplikasi Momentum & Impuls',
    shortTitle: 'Aplikasi Teknologi',
    subtitle: 'Penerapan prinsip momentum dan impuls pada propulsi roket, sistem keselamatan otomotif (airbag & crumple zone), dan olahraga.',
    tujuanPembelajaran:
      'Mahasiswa/siswa mampu mengevaluasi prinsip kerja teknologi keselamatan kendaraan, sistem propulsi roket berbasis perubahan massa, serta teknik olahraga menggunakan konsep impuls dan kekekalan momentum.',
    kktpTarget: 75,
    subMaterials: [
      {
        id: 'bab4-sub1',
        title: '4.1 Rekayasa Keselamatan Otomotif (Airbag, Sabuk, Zona Remuk)',
        summary:
          'Dalam kecelakaan mobil, perubahan momentum pengemudi dari kecepatan v ke nol adalah tetap. Kantung udara (airbag) dan zona remuk (crumple zone) dirancang secara teknik untuk memperbesar waktu benturan Δt sehingga gaya tumbukan F pada tubuh manusia turun drastis.',
        formula: 'F_rata-rata = Δp / Δt  (Δt ↑ ⇒ F ↓)',
        formulaNote: 'Memperpanjang Δt hingga 10 kali lipat dapat menurunkan gaya puncak benturan hingga 90%',
        workedExample: {
          problem: 'Pengemudi bermassa 70 kg melaju 20 m/s lalu berhenti saat tabrakan. Bandingkan gaya benturan jika berhenti dalam 0,02 s (tanpa airbag) vs 0,20 s (dengan airbag)!',
          steps: [
            'Perubahan momentum kedua kasus sama: |Δp| = 70 × 20 = 1.400 kg·m/s',
            'Tanpa airbag (Δt = 0,02 s): F = 1.400 / 0,02 = 70.000 N',
            'Dengan airbag (Δt = 0,20 s): F = 1.400 / 0,20 = 7.000 N',
          ],
          answer: 'Airbag menurunkan gaya benturan dari 70.000 N menjadi 7.000 N (10x lebih aman)',
        },
        adaptiveTips: {
          Visual: 'Bandingkan grafik F-t kurva tajam-tinggi (tanpa airbag) vs kurva landai-lebar (dengan airbag): luas di bawah kurva keduanya identik!',
          Auditori: 'Ingat prinsip utama keselamatan: bukan menghilangkan momentum secara instan, melainkan memperlambat proses berhentinya.',
          Kinestetik: 'Uji dengan menjatuhkan telur ke lantai keras vs ke spons busa; busa bertindak seperti airbag yang memperbesar Δt.',
          Logis: 'Rasio F₁/F₂ = Δt₂/Δt₁ saat Δp konstan.',
        },
      },
      {
        id: 'bab4-sub2',
        title: '4.2 Prinsip Kerja Propulsi Roket',
        summary:
          'Roket dapat melaju di ruang hampa udara tanpa perlu "mendorong udara" di belakangnya. Roket menyemburkan gas panas bermassa Δm dengan kecepatan buang tinggi v_gas ke belakang, sehingga berdasarkan kekekalan momentum roket menerima gaya dorong (thrust) ke depan.',
        formula: 'F_dorong = v_gas · (Δm / Δt)',
        formulaNote: 'v_gas = laju semburan gas relatif roket (m/s), Δm/Δt = laju pembakaran massa bahan bakar (kg/s)',
        workedExample: {
          problem: 'Sebuah roket menyemburkan gas pembakaran dengan laju massa 50 kg/s pada kecepatan buang 2.400 m/s. Hitunglah besar gaya dorong (thrust) roket tersebut!',
          steps: [
            'Diketahui: Δm/Δt = 50 kg/s, v_gas = 2.400 m/s',
            'F_dorong = v_gas · (Δm / Δt)',
            'F_dorong = 2.400 × 50 = 120.000 N',
          ],
          answer: 'Gaya dorong roket sebesar 120.000 N (120 kN)',
        },
        adaptiveTips: {
          Visual: 'Bayangkan molekul gas panas ditembakkan ke bawah sebagai ribuan peluru kecil; tiap peluru mendorong roket ke atas.',
          Auditori: 'Roket tetap bisa bermanuver di ruang hampa karena prinsipnya adalah kekekalan momentum internal antara badan roket dan gas buangnya.',
          Kinestetik: 'Tiup balon lalu lepaskan tanpa diikat: udara keluar ke satu arah dan balon melesat ke arah berlawanan.',
          Logis: 'Dari I = F·Δt = Δp_gas = Δm·v_gas, dibagi Δt langsung menghasilkan F = v_gas·(Δm/Δt).',
        },
      },
      {
        id: 'bab4-sub3',
        title: '4.3 Aplikasi pada Olahraga & Peralatan Pelindung',
        summary:
          'Dalam olahraga, dua strategi berlawanan digunakan: memaksimalkan impuls (mengayun raket tenis penuh / follow-through agar Δt besar dan bola melaju kencang) atau meminimalkan gaya benturan (sarung tinju empuk, matras senam, dan menarik tangan saat menangkap bola kasti).',
        formula: 'Strategi Δt↑: F↓ (Pelindung)  |  Strategi F·Δt↑: Δv↑ (Pukulan)',
        formulaNote: 'Pemilihan desain material bergantung apakah tujuannya perlindungan atau transfer kecepatan maksimum',
        workedExample: {
          problem: 'Mengapa petinju mengenakan sarung tinju berbusa tebal saat bertanding?',
          steps: [
            'Busa pada sarung tinju tertekan saat kontak sehingga memperbesar durasi sentuhan Δt.',
            'Untuk perubahan momentum pukulan yang sama, gaya puncak sesaat yang menghantam kepala berkurang sehingga mencegah cedera fatal instan.',
          ],
          answer: 'Untuk memperpanjang waktu kontak Δt dan menurunkan gaya benturan puncak.',
        },
        adaptiveTips: {
          Visual: 'Kelompokkan dua gambar: (1) Matras & Helm = memperkecil F, (2) Ayunan Golf/Tenis = memperbesar impuls total.',
          Auditori: 'Bedakan tujuannya: menangkap/melindungi ingin F kecil, sedangkan memukul/menendang ingin I = F·Δt besar.',
          Kinestetik: 'Praktikkan gerakan menangkap bola sambil menarik tangan mundur mengikuti arah bola untuk merasakan gaya yang lebih halus.',
          Logis: 'Perhatikan variabel konstan pada tiap kasus: jika Δp tetap maka Δt↑ membuat F↓; jika F tetap maka Δt↑ membuat Δp↑.',
        },
      },
    ],
    video: {
      title: 'Video Pembelajaran Bab 4: Fisika Roket, Airbag, dan Keselamatan Tabrakan',
      duration: '08:55',
      channelName: 'LearnMomentum Studio Fisika',
      youtubeEmbedUrl: 'https://www.youtube.com/embed/71b2hS6X9vM',
      youtubeWatchUrl: 'https://www.youtube.com/watch?v=71b2hS6X9vM',
      keyPoints: [
        { time: '01:10', point: 'Bagaimana crumple zone mobil dirancang menyerap energi dan memperpanjang Δt' },
        { time: '04:05', point: 'Mengapa roket dapat berakselerasi di ruang hampa udara' },
        { time: '06:50', point: 'Desain helm pengaman dan teknik follow-through di cabang olahraga' },
      ],
      checkpointQuestion: 'Mengapa roket tetap dapat memperoleh gaya dorong di luar angkasa yang hampa udara?',
      checkpointAnswer: 'Karena gaya dorong roket berasal dari kekekalan momentum antara badan roket dan gas buang yang disemburkan ke belakang, tidak memerlukan medium udara.',
    },
    pretestQuestions: [
      {
        id: 'bab4-pre-1',
        question: 'Banyak orang mengira roket bisa terbang ke atas karena gas panasnya mendorong udara di bawahnya. Menurut Anda, apakah roket masih bisa mempercepat lajunya di luar angkasa yang hampa udara? Jelaskan!',
        contextHint: 'Ingat interaksi antara roket dan gas yang disemburkannya sendiri.',
        rubricKeywords: ['bisa', 'hampa', 'kekekalan momentum', 'aksi reaksi', 'gas', 'mendorong'],
        referenceAnswer: 'Ya, roket tetap bisa berakselerasi di ruang hampa udara karena gaya dorong dihasilkan oleh hukum kekekalan momentum dan aksi-reaksi antara badan roket dan gas buang yang disemburkan, bukan mendorong udara sekitar.',
      },
      {
        id: 'bab4-pre-2',
        question: 'Mengapa bagian depan (kap mesin) mobil modern dirancang mudah penyok (crumple zone) saat terjadi tabrakan, bukan dibuat dari baja padat yang kaku total?',
        contextHint: 'Kaitkan kelenturan deformasi kap mesin dengan lama waktu tabrakan dan gaya ke penumpang.',
        rubricKeywords: ['waktu', 'lama', 'gaya', 'kecil', 'impuls', 'penumpang', 'aman'],
        referenceAnswer: 'Karena bagian yang mudah penyok memperpanjang durasi waktu tabrakan (Δt) dan menyerap energi, sehingga gaya benturan rata-rata yang diteruskan ke penumpang menjadi jauh lebih kecil.',
      },
    ],
    posttestQuestions: [
      {
        id: 'bab4-post-1',
        question: 'Seorang penumpang bermassa 60 kg berada di mobil yang melaju 25 m/s lalu berhenti akibat tabrakan. Jelaskan secara kuantitatif dan konseptual bagaimana airbag menyelamatkan penumpang jika waktu kontak meningkat dari 0,025 s menjadi 0,25 s!',
        contextHint: 'Hitung perubahan momentum Δp = m·Δv, lalu bandingkan F tanpa airbag dan F dengan airbag.',
        rubricKeywords: ['1500', '60000', '6000', 'waktu', 'impuls', 'gaya', 'lebih kecil'],
        referenceAnswer: 'Perubahan momentum |Δp| = 60 × 25 = 1.500 kg·m/s. Tanpa airbag (Δt = 0,025 s): F = 1.500 / 0,025 = 60.000 N. Dengan airbag (Δt = 0,25 s): F = 1.500 / 0,25 = 6.000 N. Airbag memperpanjang waktu henti 10× lipat sehingga gaya yang diterima tubuh berkurang menjadi sepersepuluhnya.',
      },
      {
        id: 'bab4-post-2',
        question: 'Sebuah roket uji menyemburkan gas dengan laju aliran massa 30 kg/s pada kelajuan buang 2.000 m/s. Hitung gaya dorong roket tersebut dan jelaskan hubungan prinsip kerjanya dengan Hukum Kekekalan Momentum!',
        contextHint: 'Gunakan F = v_gas · (Δm/Δt) dan uraikan arah momentum gas vs momentum roket.',
        rubricKeywords: ['60000', '60 kn', 'kekekalan momentum', 'berlawanan', 'gas', 'dorong'],
        referenceAnswer: 'Gaya dorong F = v_gas · (Δm/Δt) = 2.000 × 30 = 60.000 N. Prinsipnya mengikuti Hukum Kekekalan Momentum: gas memperoleh momentum ke belakang, sehingga roket memperoleh pertambahan momentum yang sama besar ke arah depan.',
      },
    ],
    quizQuestions: [
      {
        id: 'b4q1',
        question: 'Fungsi utama airbag dan sabuk pengaman pada mobil saat tabrakan berdasarkan konsep fisika adalah...',
        options: [
          'Mengurangi massa total kendaraan',
          'Memperbesar perubahan momentum pengemudi',
          'Memperpanjang selang waktu kontak (Δt) sehingga gaya benturan mengecil',
          'Menghilangkan seluruh energi potensial mobil',
        ],
        correctIndex: 2,
        explanation: 'Karena Δp tetap, airbag memperpanjang waktu henti Δt agar gaya rata-rata F = Δp/Δt turun drastis.',
      },
      {
        id: 'b4q2',
        question: 'Jika sebuah roket menyemburkan gas sebesar 40 kg/s dengan kelajuan 1.500 m/s, gaya dorong yang dihasilkan adalah...',
        options: ['37,5 N', '6.000 N', '60.000 N', '150.000 N'],
        correctIndex: 2,
        explanation: 'F_dorong = v_gas × (Δm/Δt) = 1.500 × 40 = 60.000 N.',
      },
      {
        id: 'b4q3',
        question: 'Pemain kasti yang menarik tangannya ke belakang saat menangkap bola cepat bertujuan untuk...',
        options: [
          'Mempercepat pantulan bola',
          'Memperbesar waktu kontak sehingga telapak tangan tidak terasa sakit',
          'Mengurangi massa bola secara sesaat',
          'Membuat tumbukan menjadi lenting sempurna',
        ],
        correctIndex: 1,
        explanation: 'Menarik tangan menambah waktu kontak Δt saat menghentikan bola sehingga gaya pada tangan berkurang.',
      },
    ],
    simulationPreset: {
      label: 'Eksperimen Bab 4: Simulasi Zona Remuk & Propulsi',
      m1: 1.0,
      v1: 6.0,
      m2: 5.0,
      v2: 0.0,
      restitution: 0.2,
      guidance: 'Simulasikan tabrakan massa ringan berkecepatan tinggi dengan massa besar pada elastisitas rendah (e = 0.2) seperti benturan dengan zona penyerap energi!',
    },
  },
};

export function createEmptyChapterProgress(): Record<ChapterId, ChapterProgress> {
  const empty = (): ChapterProgress => ({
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
  });

  return {
    bab1: empty(),
    bab2: empty(),
    bab3: empty(),
    bab4: empty(),
  };
}
