import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play, RotateCcw, SkipForward, Sliders } from 'lucide-react';

interface PhETAndSandboxProps {
  preset?: {
    label: string;
    m1: number;
    v1: number;
    m2: number;
    v2: number;
    restitution: number;
    guidance: string;
  };
  onMarkCompleted?: () => void;
  isCompleted?: boolean;
}

export const PhETAndSandbox: React.FC<PhETAndSandboxProps> = ({
  preset,
  onMarkCompleted,
  isCompleted,
}) => {
  const [simMode, setSimMode] = useState<'phet' | 'sandbox'>('phet');
  const [phetLang, setPhetLang] = useState<'in' | 'en'>('in');

  // Sandbox physics parameters
  const [m1, setM1] = useState<number>(preset?.m1 ?? 2.0);
  const [v1Init, setV1Init] = useState<number>(preset?.v1 ?? 4.0);
  const [m2, setM2] = useState<number>(preset?.m2 ?? 4.0);
  const [v2Init, setV2Init] = useState<number>(preset?.v2 ?? 0.0);
  const [restitution, setRestitution] = useState<number>(preset?.restitution ?? 1.0);

  // Live simulation state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasCollided, setHasCollided] = useState<boolean>(false);
  const [telemetry, setTelemetry] = useState({
    v1: preset?.v1 ?? 4.0,
    v2: preset?.v2 ?? 0.0,
    p1: (preset?.m1 ?? 2.0) * (preset?.v1 ?? 4.0),
    p2: (preset?.m2 ?? 4.0) * (preset?.v2 ?? 0.0),
    pTotal: (preset?.m1 ?? 2.0) * (preset?.v1 ?? 4.0) + (preset?.m2 ?? 4.0) * (preset?.v2 ?? 0.0),
    ekTotal:
      0.5 * (preset?.m1 ?? 2.0) * Math.pow(preset?.v1 ?? 4.0, 2) +
      0.5 * (preset?.m2 ?? 4.0) * Math.pow(preset?.v2 ?? 0.0, 2),
    impulseOn2: 0,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef({
    x1: 160,
    x2: 460,
    v1: preset?.v1 ?? 4.0,
    v2: preset?.v2 ?? 0.0,
    collided: false,
    impulseOn2: 0,
  });

  const resetSim = (
    nextM1 = m1,
    nextV1 = v1Init,
    nextM2 = m2,
    nextV2 = v2Init
  ) => {
    setIsPlaying(false);
    setHasCollided(false);
    simRef.current = {
      x1: 160,
      x2: 470,
      v1: nextV1,
      v2: nextV2,
      collided: false,
      impulseOn2: 0,
    };
    const p1 = nextM1 * nextV1;
    const p2 = nextM2 * nextV2;
    const ek = 0.5 * nextM1 * nextV1 * nextV1 + 0.5 * nextM2 * nextV2 * nextV2;
    setTelemetry({
      v1: nextV1,
      v2: nextV2,
      p1,
      p2,
      pTotal: p1 + p2,
      ekTotal: ek,
      impulseOn2: 0,
    });
  };

  useEffect(() => {
    if (preset) {
      setM1(preset.m1);
      setV1Init(preset.v1);
      setM2(preset.m2);
      setV2Init(preset.v2);
      setRestitution(preset.restitution);
      resetSim(preset.m1, preset.v1, preset.m2, preset.v2);
    }
  }, [preset?.label]);

  const stepPhysics = (dt: number) => {
    const s = simRef.current;
    const r1 = 18 + Math.min(18, m1 * 2.5);
    const r2 = 18 + Math.min(18, m2 * 2.5);
    const pxPerMeter = 28;

    s.x1 += s.v1 * pxPerMeter * dt;
    s.x2 += s.v2 * pxPerMeter * dt;

    // Collision check between ball 1 and ball 2
    const dist = s.x2 - s.x1;
    if (dist <= r1 + r2 && s.v1 > s.v2) {
      const overlap = r1 + r2 - dist;
      s.x1 -= overlap / 2;
      s.x2 += overlap / 2;

      const u1 = s.v1;
      const u2 = s.v2;
      const v1After = (m1 * u1 + m2 * u2 - m2 * restitution * (u1 - u2)) / (m1 + m2);
      const v2After = (m1 * u1 + m2 * u2 + m1 * restitution * (u1 - u2)) / (m1 + m2);

      s.impulseOn2 = m2 * (v2After - u2);
      s.v1 = v1After;
      s.v2 = v2After;
      s.collided = true;
      setHasCollided(true);
    }

    // Wall bounds (elastic bounce off left/right track bumpers or clamp)
    if (s.x1 - r1 < 18) {
      s.x1 = 18 + r1;
      s.v1 = Math.abs(s.v1);
    }
    if (s.x2 + r2 > 682) {
      s.x2 = 682 - r2;
      s.v2 = -Math.abs(s.v2);
    }

    const p1 = m1 * s.v1;
    const p2 = m2 * s.v2;
    const ek = 0.5 * m1 * s.v1 * s.v1 + 0.5 * m2 * s.v2 * s.v2;
    setTelemetry({
      v1: s.v1,
      v2: s.v2,
      p1,
      p2,
      pTotal: p1 + p2,
      ekTotal: ek,
      impulseOn2: s.impulseOn2,
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlaying) {
        stepPhysics(dt);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Background grid
      ctx.fillStyle = '#F8FAFF';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 20; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Track baseline
      const trackY = 175;
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(16, trackY, w - 32, 6);
      ctx.fillStyle = '#64748B';
      ctx.fillRect(12, trackY - 35, 6, 42);
      ctx.fillRect(w - 18, trackY - 35, 6, 42);

      const s = simRef.current;
      const r1 = 18 + Math.min(18, m1 * 2.5);
      const r2 = 18 + Math.min(18, m2 * 2.5);

      const drawSphere = (x: number, r: number, color: string, label: string, v: number, m: number) => {
        const cy = trackY - r;
        ctx.beginPath();
        ctx.arc(x, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x, cy - 6);
        ctx.font = '11px IBM Plex Mono, monospace';
        ctx.fillText(`${m.toFixed(1)}kg`, x, cy + 8);

        // Velocity vector arrow
        if (Math.abs(v) > 0.05) {
          const arrowLen = Math.sign(v) * Math.min(85, Math.abs(v) * 11 + 16);
          const ay = cy - r - 18;
          ctx.beginPath();
          ctx.moveTo(x, ay);
          ctx.lineTo(x + arrowLen, ay);
          ctx.strokeStyle = color;
          ctx.lineWidth = 3;
          ctx.stroke();

          const dir = Math.sign(arrowLen);
          ctx.beginPath();
          ctx.moveTo(x + arrowLen, ay);
          ctx.lineTo(x + arrowLen - dir * 8, ay - 5);
          ctx.lineTo(x + arrowLen - dir * 8, ay + 5);
          ctx.closePath();
          ctx.fillStyle = color;
          ctx.fill();

          ctx.fillStyle = '#0F172A';
          ctx.font = '600 11px IBM Plex Mono, monospace';
          ctx.fillText(`v=${v.toFixed(2)} m/s`, x + arrowLen / 2, ay - 12);
        }
      };

      drawSphere(s.x1, r1, '#2563EB', 'm₁', s.v1, m1);
      drawSphere(s.x2, r2, '#0284C7', 'm₂', s.v2, m2);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, m1, m2, restitution]);

  const phetUrl =
    phetLang === 'in'
      ? 'https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_in.html'
      : 'https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_en.html';

  return (
    <div className="space-y-5">
      {/* Mode Selector + Completion Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start">
          <button
            type="button"
            onClick={() => setSimMode('phet')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              simMode === 'phet' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Simulasi Resmi PhET Collision Lab
          </button>
          <button
            type="button"
            onClick={() => setSimMode('sandbox')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              simMode === 'sandbox' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lab Virtual LearnMomentum (Cepat)
          </button>
        </div>

        <div className="flex items-center gap-3">
          {simMode === 'phet' && (
            <button
              type="button"
              onClick={() => setPhetLang(phetLang === 'in' ? 'en' : 'in')}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer whitespace-nowrap"
            >
              Bahasa PhET: {phetLang === 'in' ? 'Indonesia' : 'English'}
            </button>
          )}
          {onMarkCompleted && (
            <button
              type="button"
              onClick={onMarkCompleted}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isCompleted ? 'Eksperimen Simulasi Selesai' : 'Tandai Simulasi Selesai'}
            </button>
          )}
        </div>
      </div>

      {preset && (
        <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-4">
          <div className="text-xs font-bold text-blue-800 mb-1">{preset.label}</div>
          <p className="text-xs text-slate-700 leading-relaxed">{preset.guidance}</p>
        </div>
      )}

      {simMode === 'phet' ? (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFF]">
            <div className="text-xs text-slate-600">
              Sumber: <span className="font-semibold text-slate-900">PhET Interactive Simulations (University of Colorado Boulder)</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSimMode('sandbox')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                Buka Lab Virtual Alternatif →
              </button>
              <a
                href={phetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700"
              >
                <span>Buka Layar Penuh</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <div className="relative w-full aspect-[16/10] bg-slate-900">
            <iframe
              key={phetUrl}
              src={phetUrl}
              title="PhET Collision Lab Simulation"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      ) : (
        /* Two-Zone Educational Sandbox Layout (Stage Left, Controls Right) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage (65%) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Lintasan Tumbukan 1-Dimensi</h4>
                <p className="text-xs text-slate-500">
                  {hasCollided
                    ? 'Status: Tumbukan terjadi — amati nilai momentum total tetap konstan'
                    : 'Status: Siap dijalankan'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Jeda' : 'Mulai'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    stepPhysics(0.03);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                  title="Langkah maju"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>Langkah</span>
                </button>
                <button
                  type="button"
                  onClick={() => resetSim(m1, v1Init, m2, v2Init)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <canvas ref={canvasRef} width={700} height={240} className="w-full h-auto block" />
            </div>

            {/* Live Physics Telemetry */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-3">
                <div className="text-xs text-slate-500">Momentum p₁</div>
                <div className="text-base font-mono font-bold text-blue-700 tabular-nums mt-0.5">
                  {telemetry.p1.toFixed(2)} kg·m/s
                </div>
              </div>
              <div className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-3">
                <div className="text-xs text-slate-500">Momentum p₂</div>
                <div className="text-base font-mono font-bold text-sky-700 tabular-nums mt-0.5">
                  {telemetry.p2.toFixed(2)} kg·m/s
                </div>
              </div>
              <div className="rounded-xl bg-blue-50 border border-blue-200 p-3">
                <div className="text-xs text-blue-700 font-medium">Momentum Total</div>
                <div className="text-base font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                  {telemetry.pTotal.toFixed(2)} kg·m/s
                </div>
              </div>
              <div className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-3">
                <div className="text-xs text-slate-500">Energi Kinetik Total</div>
                <div className="text-base font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                  {telemetry.ekTotal.toFixed(2)} J
                </div>
              </div>
            </div>
          </div>

          {/* Right Control Deck (35%) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Sliders className="w-4 h-4 text-blue-600" />
              <span>Parameter Eksperimen</span>
            </div>

            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Massa Benda 1 (m₁)</span>
                  <span className="font-mono font-semibold text-blue-700 tabular-nums">{m1.toFixed(1)} kg</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={6.0}
                  step={0.5}
                  value={m1}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setM1(val);
                    resetSim(val, v1Init, m2, v2Init);
                  }}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Kecepatan Awal 1 (v₁)</span>
                  <span className="font-mono font-semibold text-blue-700 tabular-nums">{v1Init.toFixed(1)} m/s</span>
                </div>
                <input
                  type="range"
                  min={-6}
                  max={8}
                  step={0.5}
                  value={v1Init}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setV1Init(val);
                    resetSim(m1, val, m2, v2Init);
                  }}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Massa Benda 2 (m₂)</span>
                  <span className="font-mono font-semibold text-sky-700 tabular-nums">{m2.toFixed(1)} kg</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={6.0}
                  step={0.5}
                  value={m2}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setM2(val);
                    resetSim(m1, v1Init, val, v2Init);
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Kecepatan Awal 2 (v₂)</span>
                  <span className="font-mono font-semibold text-sky-700 tabular-nums">{v2Init.toFixed(1)} m/s</span>
                </div>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  step={0.5}
                  value={v2Init}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setV2Init(val);
                    resetSim(m1, v1Init, m2, val);
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Elastisitas / Restitusi (e)</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">{restitution.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={restitution}
                  onChange={(e) => {
                    setRestitution(Number(e.target.value));
                    resetSim(m1, v1Init, m2, v2Init);
                  }}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>0 (Tidak Lenting)</span>
                  <span>0.5 (Sebagian)</span>
                  <span>1.0 (Sempurna)</span>
                </div>
              </div>
            </div>

            {hasCollided && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700">
                Impuls diterima Benda 2: <strong className="font-mono">{telemetry.impulseOn2.toFixed(2)} N·s</strong>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
