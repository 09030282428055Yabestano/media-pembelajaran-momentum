import React, { useState } from 'react';
import { Calendar, Check, Copy, ExternalLink, Plus, Trash2, Video } from 'lucide-react';
import { UserSession, ZoomSession } from '../types/learning';

interface OnlineZoomClassViewProps {
  session: UserSession;
  meetings: ZoomSession[];
  onCreateMeeting: (payload: Omit<ZoomSession, 'id'>) => Promise<void>;
  onDeleteMeeting: (id: string) => Promise<void>;
}

export const OnlineZoomClassView: React.FC<OnlineZoomClassViewProps> = ({
  session,
  meetings,
  onCreateMeeting,
  onDeleteMeeting,
}) => {
  const isTeacher = session.role === 'teacher';
  const [showForm, setShowForm] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [chapterLabel, setChapterLabel] = useState('Bab 1 - Bab 4');
  const [dateLabel, setDateLabel] = useState('Selasa, 2 Desember 2026');
  const [timeLabel, setTimeLabel] = useState('09:00 - 10:30 WIB');
  const [meetingId, setMeetingId] = useState('845 2290 1104');
  const [passcode, setPasscode] = useState('MOMENTUM');
  const [zoomUrl, setZoomUrl] = useState('https://zoom.us/j/84522901104');
  const [status, setStatus] = useState<ZoomSession['status']>('Berlangsung');

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !zoomUrl.trim()) return;
    await onCreateMeeting({
      title: title.trim(),
      chapterLabel: chapterLabel.trim(),
      hostName: session.name,
      dateLabel: dateLabel.trim(),
      timeLabel: timeLabel.trim(),
      meetingId: meetingId.trim(),
      passcode: passcode.trim(),
      zoomUrl: zoomUrl.trim(),
      status,
    });
    setTitle('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Kelas Online Terhubung Zoom Meeting</h2>
            <p className="text-sm text-slate-600 mt-1">
              Ikuti kelas tatap muka virtual langsung bersama dosen/guru untuk bedah konsep Momentum, simulasi PhET, dan umpan balik esai.
            </p>
          </div>
          {isTeacher && (
            <button
              type="button"
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap self-start"
            >
              <Plus className="w-4 h-4" />
              <span>{showForm ? 'Tutup Form' : 'Jadwalkan Zoom Meeting'}</span>
            </button>
          )}
        </div>

        {isTeacher && showForm && (
          <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-[#F8FAFF] border border-blue-200 p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Sesi Kelas Online</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Pembahasan Tumbukan Lenting Sempurna"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Materi Bab</label>
                <input
                  type="text"
                  value={chapterLabel}
                  onChange={(e) => setChapterLabel(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal</label>
                <input
                  type="text"
                  value={dateLabel}
                  onChange={(e) => setDateLabel(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Waktu</label>
                <input
                  type="text"
                  value={timeLabel}
                  onChange={(e) => setTimeLabel(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status Sesi</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ZoomSession['status'])}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                >
                  <option value="Berlangsung">Berlangsung</option>
                  <option value="Terjadwal">Terjadwal</option>
                  <option value="Selesai">Selesai</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tautan Zoom Meeting</label>
                <input
                  type="url"
                  required
                  value={zoomUrl}
                  onChange={(e) => setZoomUrl(e.target.value)}
                  placeholder="https://zoom.us/j/..."
                  className="w-full px-3.5 py-2 text-sm font-mono rounded-xl border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Meeting ID</label>
                <input
                  type="text"
                  value={meetingId}
                  onChange={(e) => setMeetingId(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-mono rounded-xl border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Passcode</label>
                <input
                  type="text"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-mono rounded-xl border border-slate-200 bg-white"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                Simpan Jadwal Zoom Meeting
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Meeting Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {meetings.map((m) => (
          <div key={m.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="font-bold text-blue-600">{m.chapterLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      m.status === 'Berlangsung'
                        ? 'font-bold text-emerald-700'
                        : m.status === 'Terjadwal'
                        ? 'font-semibold text-blue-700'
                        : 'text-slate-400'
                    }
                  >
                    {m.status}
                  </span>
                </div>
                {isTeacher && (
                  <button
                    type="button"
                    onClick={() => onDeleteMeeting(m.id)}
                    className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Hapus jadwal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-900 leading-snug">{m.title}</h3>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>
                    {m.dateLabel} · {m.timeLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-blue-600" />
                  <span>Pengampu: {m.hostName}</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-3.5 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-slate-500">Meeting ID</div>
                  <div className="font-mono font-bold text-slate-900 mt-0.5 tabular-nums">{m.meetingId}</div>
                </div>
                <div>
                  <div className="text-slate-500">Passcode</div>
                  <div className="font-mono font-bold text-slate-900 mt-0.5">{m.passcode}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={m.zoomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Video className="w-4 h-4" />
                <span>Gabung Zoom Meeting</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(m.id, `Zoom ID: ${m.meetingId} | Passcode: ${m.passcode} | Link: ${m.zoomUrl}`)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                {copiedId === m.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === m.id ? 'Tersalin' : 'Salin Info'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
