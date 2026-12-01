import React, { useState } from 'react';
import { ArrowRight, BookOpenCheck, CheckSquare, GitBranch, Target } from 'lucide-react';
import {
  CAPAIAN_PEMBELAJARAN,
  CHAPTERS_DATA,
  CONCEPT_MAP_EDGES,
  CONCEPT_MAP_NODES,
  ConceptNode,
} from '../data/momentumData';
import { ChapterId } from '../types/learning';

interface CurriculumViewProps {
  onOpenChapter: (chapterId: ChapterId) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({ onOpenChapter }) => {
  const [selectedNode, setSelectedNode] = useState<ConceptNode>(CONCEPT_MAP_NODES[3]);

  const nodeById = Object.fromEntries(CONCEPT_MAP_NODES.map((n) => [n.id, n]));

  return (
    <div className="space-y-6">
      {/* Capaian Pembelajaran & Tujuan Pembelajaran */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-2.5 text-blue-600 text-xs font-semibold mb-2">
            <BookOpenCheck className="w-4 h-4" />
            <span>{CAPAIAN_PEMBELAJARAN.fase}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">{CAPAIAN_PEMBELAJARAN.judul}</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">{CAPAIAN_PEMBELAJARAN.deskripsi}</p>

          <div className="border-t border-slate-100 pt-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
              <CheckSquare className="w-4 h-4 text-blue-600" />
              <span>Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)</span>
            </div>
            <div className="space-y-2.5">
              {CAPAIAN_PEMBELAJARAN.kktpRubric.map((row) => (
                <div key={row.interval} className="rounded-xl bg-[#F8FAFF] border border-slate-200/80 p-3">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-900">{row.predikat}</span>
                    <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums">
                      Skor {row.interval}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{row.kriteria}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tujuan Pembelajaran per Bab */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold mb-2">
              <Target className="w-4 h-4" />
              <span>Tujuan Pembelajaran (TP) Bab 1 – Bab 4</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Alur Kompetensi &amp; Target Tuntas</h3>

            <div className="space-y-3">
              {(['bab1', 'bab2', 'bab3', 'bab4'] as ChapterId[]).map((chapId) => {
                const chap = CHAPTERS_DATA[chapId];
                return (
                  <div
                    key={chap.id}
                    className="rounded-xl border border-slate-200 p-4 hover:border-blue-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold text-blue-600">{chap.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>Target KKTP ≥ {chap.kktpTarget}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-900">{chap.title}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{chap.tujuanPembelajaran}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(chap.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                    >
                      <span>Buka Ruang Belajar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Peta Konsep Interaktif */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold mb-1">
              <GitBranch className="w-4 h-4" />
              <span>Peta Konsep Interaktif</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Hubungan Konsep Momentum, Impuls, dan Tumbukan</h3>
          </div>
          <p className="text-xs text-slate-500">Klik simpul konsep pada diagram untuk melihat penjelasan &amp; bab terkait.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-[#F8FAFF] p-3 overflow-x-auto">
            <svg viewBox="0 0 900 490" className="w-full min-w-[660px] h-auto select-none">
              <defs>
                <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
                </marker>
              </defs>

              {/* Edges */}
              {CONCEPT_MAP_EDGES.map((edge, i) => {
                const from = nodeById[edge.from];
                const to = nodeById[edge.to];
                if (!from || !to) return null;
                const midX = (from.x + to.x) / 2;
                const midY = (from.y + to.y) / 2;
                return (
                  <g key={i}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke="#94A3B8"
                      strokeWidth="1.8"
                      markerEnd="url(#arrowBlue)"
                    />
                    <rect x={midX - 42} y={midY - 10} width="84" height="18" rx="4" fill="#F8FAFF" />
                    <text
                      x={midX}
                      y={midY + 3}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="600"
                      fill="#475569"
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}

              {/* Nodes */}
              {CONCEPT_MAP_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                const boxW = 205;
                const boxH = 56;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x - boxW / 2}, ${node.y - boxH / 2})`}
                    onClick={() => setSelectedNode(node)}
                    className="cursor-pointer"
                  >
                    <rect
                      width={boxW}
                      height={boxH}
                      rx="12"
                      fill={isSelected ? '#2563EB' : '#FFFFFF'}
                      stroke={isSelected ? '#1D4ED8' : '#CBD5E1'}
                      strokeWidth={isSelected ? '2' : '1.4'}
                    />
                    <text
                      x={boxW / 2}
                      y="23"
                      textAnchor="middle"
                      fontSize="12.5"
                      fontWeight="700"
                      fill={isSelected ? '#FFFFFF' : '#0F172A'}
                    >
                      {node.label}
                    </text>
                    {node.formula && (
                      <text
                        x={boxW / 2}
                        y="42"
                        textAnchor="middle"
                        fontSize="11"
                        fontFamily="IBM Plex Mono, monospace"
                        fill={isSelected ? '#DBEAFE' : '#2563EB'}
                      >
                        {node.formula}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Detail Simpul Terpilih */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-[#F8FAFF] p-5 space-y-4">
            <div>
              <div className="text-xs font-semibold text-blue-600 mb-1">
                {selectedNode.chapterId ? CHAPTERS_DATA[selectedNode.chapterId].number : 'Konsep Inti'}
              </div>
              <h4 className="text-lg font-bold text-slate-900">{selectedNode.label}</h4>
              {selectedNode.formula && (
                <div className="mt-2 inline-block px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-mono text-xs font-semibold text-blue-700">
                  {selectedNode.formula}
                </div>
              )}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{selectedNode.description}</p>
            {selectedNode.chapterId && (
              <button
                type="button"
                onClick={() => onOpenChapter(selectedNode.chapterId!)}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Pelajari di {CHAPTERS_DATA[selectedNode.chapterId].number}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
