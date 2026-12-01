import React, { useState } from 'react';
import { MessageSquare, Plus, Send } from 'lucide-react';
import { CHAPTERS_DATA } from '../data/momentumData';
import { ChapterId, DiscussionThread, UserSession } from '../types/learning';

interface DiscussionClassViewProps {
  session: UserSession;
  discussions: DiscussionThread[];
  onCreateThread: (payload: {
    chapterId: ChapterId | 'umum';
    title: string;
    content: string;
  }) => Promise<void>;
  onAddReply: (threadId: string, content: string) => Promise<void>;
}

export const DiscussionClassView: React.FC<DiscussionClassViewProps> = ({
  session,
  discussions,
  onCreateThread,
  onAddReply,
}) => {
  const [filter, setFilter] = useState<'all' | ChapterId | 'umum'>('all');
  const [showNewForm, setShowNewForm] = useState<boolean>(false);
  const [newChapter, setNewChapter] = useState<ChapterId | 'umum'>('bab1');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newContent, setNewContent] = useState<string>('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<boolean>(false);

  const filtered =
    filter === 'all' ? discussions : discussions.filter((d) => d.chapterId === filter);

  const handleSubmitThread = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    setSubmitting(true);
    try {
      await onCreateThread({
        chapterId: newChapter,
        title: newTitle,
        content: newContent,
      });
      setNewTitle('');
      setNewContent('');
      setShowNewForm(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReplySubmit = async (threadId: string) => {
    const text = (replyDrafts[threadId] || '').trim();
    if (!text) return;
    await onAddReply(threadId, text);
    setReplyDrafts((prev) => ({ ...prev, [threadId]: '' }));
  };

  const chapterLabel = (id: ChapterId | 'umum') =>
    id === 'umum' ? 'Diskusi Umum' : CHAPTERS_DATA[id].number;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Kelas Diskusi Interaktif</h2>
            <p className="text-sm text-slate-600 mt-1">
              Ruang tanya jawab antara siswa/mahasiswa dan dosen/guru mengenai konsep Momentum, Impuls, Simulasi PhET, dan pembahasan soal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowNewForm(!showNewForm)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap self-start"
          >
            <Plus className="w-4 h-4" />
            <span>{showNewForm ? 'Tutup Form' : 'Buat Topik Diskusi'}</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
          {(['all', 'umum', 'bab1', 'bab2', 'bab3', 'bab4'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'all' ? 'Semua Topik' : tab === 'umum' ? 'Umum' : CHAPTERS_DATA[tab].number}
            </button>
          ))}
        </div>

        {showNewForm && (
          <form onSubmit={handleSubmitThread} className="mt-5 rounded-xl bg-[#F8FAFF] border border-blue-200 p-5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori Bab</label>
                <select
                  value={newChapter}
                  onChange={(e) => setNewChapter(e.target.value as ChapterId | 'umum')}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                >
                  <option value="umum">Umum</option>
                  <option value="bab1">Bab 1: Momentum &amp; Impuls</option>
                  <option value="bab2">Bab 2: Kekekalan Momentum</option>
                  <option value="bab3">Bab 3: Jenis Tumbukan</option>
                  <option value="bab4">Bab 4: Aplikasi Teknologi</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Pertanyaan / Topik</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Perbedaan tumbukan lenting sebagian dengan tidak lenting"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Uraian Diskusi</label>
              <textarea
                rows={3}
                required
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Tuliskan pertanyaan, temuan simulasi PhET, atau pendapat Anda..."
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                {submitting ? 'Memposting...' : 'Kirim ke Kelas Diskusi'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Discussion Threads */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            Belum ada topik diskusi pada kategori ini. Jadilah yang pertama memulai diskusi!
          </div>
        ) : (
          filtered.map((thread) => (
            <div key={thread.id} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                  <span className="font-bold text-slate-900">{thread.authorName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-blue-700 font-semibold">
                    {thread.authorRole === 'teacher' ? 'Dosen / Guru' : 'Siswa / Mahasiswa'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{chapterLabel(thread.chapterId)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{new Date(thread.createdAt).toLocaleDateString('id-ID')}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{thread.title}</h3>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{thread.content}</p>
              </div>

              {/* Replies */}
              {thread.replies.length > 0 && (
                <div className="space-y-2.5 pl-4 border-l border-slate-200">
                  {thread.replies.map((rep) => (
                    <div key={rep.id} className="rounded-xl bg-[#F8FAFF] border border-slate-200/70 p-3.5">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                        <span className="font-bold text-slate-900">{rep.authorName}</span>
                        <span aria-hidden="true">·</span>
                        <span className={rep.authorRole === 'teacher' ? 'text-blue-700 font-semibold' : ''}>
                          {rep.authorRole === 'teacher' ? 'Dosen / Guru' : 'Siswa / Mahasiswa'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{rep.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Reply */}
              <div className="flex items-center gap-2 pt-1">
                <MessageSquare className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={replyDrafts[thread.id] ?? ''}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({ ...prev, [thread.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleReplySubmit(thread.id);
                    }
                  }}
                  placeholder={`Balas sebagai ${session.name}...`}
                  className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => handleReplySubmit(thread.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Balas</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
