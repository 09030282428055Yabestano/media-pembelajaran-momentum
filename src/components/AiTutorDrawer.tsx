import React, { useEffect, useState } from 'react';
import { Loader2, Send, Sparkles, X } from 'lucide-react';
import { LearningStyle } from '../types/learning';

interface AiTutorDrawerProps {
  open: boolean;
  onClose: () => void;
  studentName: string;
  learningStyle: LearningStyle;
  chapterTitle: string;
  initialPrompt?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export const AiTutorDrawer: React.FC<AiTutorDrawerProps> = ({
  open,
  onClose,
  studentName,
  learningStyle,
  chapterTitle,
  initialPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: `Halo ${studentName}! Saya Asisten Belajar AI LearnMomentum. Penjelasan saya telah disesuaikan dengan gaya belajar ${learningStyle} Anda pada materi ${chapterTitle}. Ada konsep, rumus, atau hasil simulasi PhET yang ingin kita bahas bersama?`,
    },
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialPrompt && open) {
      setInput(initialPrompt);
    }
  }, [initialPrompt, open]);

  if (!open) return null;

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-8),
          learningStyle,
          chapterTitle,
          studentName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal mendapatkan respons dari Asisten AI.');
      }
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Terjadi kesalahan koneksi.');
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'Jelaskan hubungan impuls dan perubahan momentum secara sederhana',
    'Mengapa tanda minus penting pada tumbukan memantul?',
    'Beri saya latihan soal singkat dan umpan balik',
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-[2px]">
      <div className="w-full max-w-md bg-white h-full shadow-xl border-l border-slate-200 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[#F8FAFF]">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Asisten Belajar AI LearnMomentum</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Mode Adaptif: {learningStyle} · {chapterTitle}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-200/70 text-slate-500 hover:text-slate-800 cursor-pointer"
            aria-label="Tutup Asisten AI"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-[#F4F8FF] border border-slate-200 text-slate-800'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 bg-[#F4F8FF] border border-slate-200 text-xs text-slate-600 inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span>Menyusun penjelasan adaptif...</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-800 px-3.5 py-2.5 text-xs">
              {errorMsg}
            </div>
          )}
        </div>

        {/* Quick prompts */}
        <div className="px-5 py-2 border-t border-slate-100 flex flex-wrap gap-1.5 bg-slate-50/70">
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              type="button"
              onClick={() => sendMessage(qp)}
              className="text-[11px] font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer text-left"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-4 border-t border-slate-200 flex items-center gap-2 bg-white"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pertanyaan fisika atau minta umpan balik..."
            className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white cursor-pointer disabled:cursor-not-allowed"
            aria-label="Kirim pesan"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
