export type UserRole = 'student' | 'teacher';

export type LearningStyle = 'Visual' | 'Auditori' | 'Kinestetik' | 'Logis';

export type ChapterId = 'bab1' | 'bab2' | 'bab3' | 'bab4';

export type LearningStep = 'pretest' | 'modul' | 'video' | 'simulasi' | 'kuis' | 'posttest';

export interface UserSession {
  id: string;
  name: string;
  identifier: string; // NIM/NIS for student, NIP/NIDN for teacher
  institutionOrClass: string;
  role: UserRole;
}

export interface EssayEvaluation {
  questionId: string;
  prompt: string;
  answer: string;
  score: number;
  masteryLevel: string;
  feedback: string;
  strengths: string[];
  improvements: string[];
  keyConceptCheck: string;
  evaluatedAt: string;
}

export interface ChapterProgress {
  pretestSubmitted: boolean;
  pretestScore: number | null;
  pretestEvaluations: EssayEvaluation[];
  modulCompleted: boolean;
  videoCompleted: boolean;
  simulasiCompleted: boolean;
  quizScore: number | null;
  gameScore: number | null;
  posttestSubmitted: boolean;
  posttestScore: number | null;
  posttestEvaluations: EssayEvaluation[];
}

export interface LearningProfile {
  completed: boolean;
  dominantStyle: LearningStyle;
  scores: Record<LearningStyle, number>;
  interestTopic: string;
  completedAt: string;
}

export interface TeacherFeedbackItem {
  id: string;
  teacherName: string;
  chapterId: ChapterId | 'umum';
  message: string;
  createdAt: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  identifier: string;
  className: string;
  learningProfile: LearningProfile;
  chapters: Record<ChapterId, ChapterProgress>;
  teacherFeedbacks: TeacherFeedbackItem[];
  lastActiveAt: string;
}

export interface DiscussionReply {
  id: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  createdAt: string;
}

export interface DiscussionThread {
  id: string;
  chapterId: ChapterId | 'umum';
  title: string;
  content: string;
  authorName: string;
  authorRole: UserRole;
  createdAt: string;
  replies: DiscussionReply[];
}

export interface ZoomSession {
  id: string;
  title: string;
  chapterLabel: string;
  hostName: string;
  dateLabel: string;
  timeLabel: string;
  meetingId: string;
  passcode: string;
  zoomUrl: string;
  status: 'Berlangsung' | 'Terjadwal' | 'Selesai';
}

export interface WorkspaceState {
  students: StudentRecord[];
  discussions: DiscussionThread[];
  meetings: ZoomSession[];
}
