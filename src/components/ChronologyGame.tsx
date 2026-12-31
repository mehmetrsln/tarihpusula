import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CHRONOLOGY_SETS } from '../data/chronologyData';
import { ChronologyEvent, MistakeItem } from '../types/kpss';

interface ChronologyGameProps {
  completedSets: string[];
  onCompleteSet: (setId: string, xpEarned: number) => void;
  onLogMistake: (mistake: Omit<MistakeItem, 'wrongCount' | 'correctStreak' | 'mastered' | 'lastSeenAt'>) => void;
}

function shuffleEvents(events: ChronologyEvent[]): ChronologyEvent[] {
  const arr = [...events];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it's not already in exact sorted order
  const alreadySorted = arr.every((ev, idx) => ev.sortOrder === idx + 1);
  if (alreadySorted && arr.length > 1) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export const ChronologyGame: React.FC<ChronologyGameProps> = ({
  completedSets,
  onCompleteSet,
  onLogMistake,
}) => {
  const [selectedSetId, setSelectedSetId] = useState<string>(CHRONOLOGY_SETS[0].id);
  const currentSet =
    CHRONOLOGY_SETS.find((s) => s.id === selectedSetId) ?? CHRONOLOGY_SETS[0];

  const [items, setItems] = useState<ChronologyEvent[]>(() =>
    shuffleEvents(currentSet.events)
  );
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const handleSelectSet = (setId: string) => {
    const next = CHRONOLOGY_SETS.find((s) => s.id === setId);
    if (!next) return;
    setSelectedSetId(setId);
    setItems(shuffleEvents(next.events));
    setChecked(false);
  };

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    const updated = [...items];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    setItems(updated);
    if (checked) setChecked(false);
  };

  const handleCheck = () => {
    setChecked(true);
    let correctCount = 0;

    items.forEach((ev, idx) => {
      const isCorrect = ev.sortOrder === idx + 1;
      if (isCorrect) {
        correctCount += 1;
      } else {
        onLogMistake({
          id: `mistake-chr-${ev.id}`,
          source: 'Kronoloji',
          topic: currentSet.title,
          prompt: `Kronoloji Sırası: "${ev.title}" olayı hangi tarihte ve kaçıncı sırada gerçekleşti?`,
          correctAnswer: `${ev.sortOrder}. sıra — ${ev.dateLabel}`,
          osymTip: ev.kpssNote,
        });
      }
    });

    if (correctCount === items.length) {
      onCompleteSet(currentSet.id, 40);
    }
  };

  const handleReset = () => {
    setItems(shuffleEvents(currentSet.events));
    setChecked(false);
  };

  const handleShowCorrectOrder = () => {
    setItems([...currentSet.events].sort((a, b) => a.sortOrder - b.sortOrder));
    setChecked(true);
  };

  const correctCount = checked
    ? items.filter((ev, idx) => ev.sortOrder === idx + 1).length
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-100 text-gold-600 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Sürükle-Bırak Kronoloji Oyunu
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900">
            Olayları Eskiden Yeniye Sırala
          </h2>
          <p className="text-sm text-ink-700 mt-1">
            Kartları sürükleyip bırakarak veya ok butonlarıyla kronolojik sıraya dizin. Hatalı yerleşen olaylar otomatik olarak Hata Takip ekranına eklenir.
          </p>
        </div>
      </div>

      {/* Set Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {CHRONOLOGY_SETS.map((set) => {
          const isSelected = set.id === currentSet.id;
          const isDone = completedSets.includes(set.id);
          return (
            <button
              key={set.id}
              onClick={() => handleSelectSet(set.id)}
              className={`text-left p-3.5 rounded-xl border transition-all ${
                isSelected
                  ? 'bg-ink-900 text-white border-ink-900 shadow-md'
                  : 'bg-white text-ink-900 border-parchment-300 hover:border-gold-500'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-gold-500/20 text-gold-100'
                      : 'bg-parchment-100 text-ink-700'
                  }`}
                >
                  {set.era}
                </span>
                {isDone && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
              </div>
              <div className="font-semibold text-sm leading-snug line-clamp-2">
                {set.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Board */}
      <div className="bg-white border border-parchment-300 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-parchment-200">
          <div>
            <h3 className="text-lg font-bold text-ink-900">{currentSet.title}</h3>
            <p className="text-xs text-ink-700 mt-0.5">{currentSet.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-parchment-300 text-ink-700 hover:bg-parchment-100 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Karıştır
            </button>
            <button
              onClick={handleCheck}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-ink-900 text-white hover:bg-ink-800 transition shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-gold-500" /> Sıralamayı Kontrol Et
            </button>
          </div>
        </div>

        {/* Result Banner */}
        {checked && (
          <div
            className={`mb-4 p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
              correctCount === items.length
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <div className="text-sm font-medium">
              {correctCount === items.length ? (
                <span>
                  <strong>Tebrikler!</strong> Tüm olayları eksiksiz kronolojik sıraya dizdiniz (+40 XP).
                </span>
              ) : (
                <span>
                  <strong>
                    {correctCount} / {items.length}
                  </strong>{' '}
                  doğru konumda. Yanlış sıradaki olaylar <strong>Hata Takip</strong> listenize kaydedildi.
                </span>
              )}
            </div>
            {correctCount < items.length && (
              <button
                onClick={handleShowCorrectOrder}
                className="text-xs font-bold underline hover:opacity-80"
              >
                Doğru Sırayı Göster
              </button>
            )}
          </div>
        )}

        {/* Draggable List */}
        <div className="space-y-2.5">
          {items.map((ev, index) => {
            const isCorrect = checked && ev.sortOrder === index + 1;
            const isWrong = checked && ev.sortOrder !== index + 1;

            return (
              <div
                key={ev.id}
                draggable
                onDragStart={() => setDraggedIdx(index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedIdx !== null) {
                    moveItem(draggedIdx, index);
                    setDraggedIdx(null);
                  }
                }}
                className={`group flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-grab active:cursor-grabbing ${
                  isCorrect
                    ? 'bg-emerald-50/70 border-emerald-300'
                    : isWrong
                    ? 'bg-crimson-50 border-red-300'
                    : draggedIdx === index
                    ? 'bg-parchment-100 border-gold-500 opacity-75'
                    : 'bg-parchment-50 border-parchment-200 hover:border-gold-500 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-2 pt-0.5 shrink-0">
                  <GripVertical className="w-4 h-4 text-ink-700/50 group-hover:text-gold-600" />
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                      isCorrect
                        ? 'bg-emerald-600 text-white'
                        : isWrong
                        ? 'bg-crimson-600 text-white'
                        : 'bg-ink-900 text-gold-100'
                    }`}
                  >
                    {index + 1}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-sm text-ink-900">
                      {ev.title}
                    </span>
                    {checked && (
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {ev.dateLabel} (Doğru sıra: {ev.sortOrder})
                      </span>
                    )}
                  </div>
                  {checked && (
                    <p className="text-xs text-ink-700 mt-1.5 leading-relaxed">
                      <strong>KPSS Notu:</strong> {ev.kpssNote}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {checked &&
                    (isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-1" />
                    ) : (
                      <XCircle className="w-5 h-5 text-crimson-600 mr-1" />
                    ))}
                  <button
                    type="button"
                    onClick={() => moveItem(index, index - 1)}
                    disabled={index === 0}
                    aria-label="Yukarı taşı"
                    className="p-1.5 rounded-lg border border-parchment-300 bg-white text-ink-700 hover:bg-parchment-100 disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(index, index + 1)}
                    disabled={index === items.length - 1}
                    aria-label="Aşağı taşı"
                    className="p-1.5 rounded-lg border border-parchment-300 bg-white text-ink-700 hover:bg-parchment-100 disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
