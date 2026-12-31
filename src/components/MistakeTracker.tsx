import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Brain,
  CheckCircle2,
  Eye,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { MistakeItem } from '../types/kpss';

interface MistakeTrackerProps {
  mistakes: MistakeItem[];
  onReviewResult: (id: string, knewIt: boolean) => void;
  onRemoveMistake: (id: string) => void;
  onLoadSampleMistakes: () => void;
}

export const MistakeTracker: React.FC<MistakeTrackerProps> = ({
  mistakes,
  onReviewResult,
  onRemoveMistake,
  onLoadSampleMistakes,
}) => {
  const [filterSource, setFilterSource] = useState<string>('Tümü');
  const [showMastered, setShowMastered] = useState(false);
  const [drillMode, setDrillMode] = useState(false);
  const [drillIndex, setDrillIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const activeMistakes = useMemo(
    () =>
      mistakes
        .filter((m) => !m.mastered)
        .sort((a, b) => b.wrongCount - a.wrongCount),
    [mistakes]
  );

  const filteredList = useMemo(() => {
    return mistakes.filter((m) => {
      const statusOk = showMastered ? m.mastered : !m.mastered;
      const sourceOk = filterSource === 'Tümü' || m.source === filterSource;
      return statusOk && sourceOk;
    });
  }, [mistakes, showMastered, filterSource]);

  const currentDrillItem = activeMistakes[drillIndex % Math.max(activeMistakes.length, 1)];

  const handleDrillAnswer = (knewIt: boolean) => {
    if (!currentDrillItem) return;
    onReviewResult(currentDrillItem.id, knewIt);
    setRevealed(false);
    if (activeMistakes.length <= 1 && knewIt && currentDrillItem.correctStreak >= 1) {
      setDrillMode(false);
    } else {
      setDrillIndex((i) => i + 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-crimson-50 text-crimson-700 mb-2">
            <Brain className="w-3.5 h-3.5" /> Akıllı Hata Takip & Aralıklı Tekrar
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900">
            Yanlış Yaptığın Konular Otomatik Burada
          </h2>
          <p className="text-sm text-ink-700 mt-1">
            Kronoloji, Padişah–Islahat ve ÖSYM Testlerinde hata yaptığınız her bilgi burada toplanır. Bir kartı üst üste 2 kez doğru bildiğinizde "Öğrenildi" olarak işaretlenir.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          {activeMistakes.length > 0 && (
            <button
              onClick={() => {
                setDrillMode((v) => !v);
                setDrillIndex(0);
                setRevealed(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink-900 text-white text-xs font-bold hover:bg-ink-800 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-gold-500" />
              {drillMode ? 'Listeye Dön' : `Akıllı Tekrarı Başlat (${activeMistakes.length})`}
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {mistakes.length === 0 ? (
        <div className="bg-white border border-parchment-300 rounded-2xl p-10 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-ink-900">
              Henüz Kayıtlı Hatanız Yok!
            </h3>
            <p className="text-sm text-ink-700 max-w-md mx-auto">
              Kronoloji oyunu, Padişah–Islahat eşleştirmesi veya ÖSYM Mini Testlerinde yanlış yaptığınızda sistem o konuyu otomatik olarak buraya kaydeder.
            </p>
          </div>
          <button
            onClick={onLoadSampleMistakes}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold-500 bg-gold-100/60 text-ink-900 text-xs font-bold hover:bg-gold-100 transition"
          >
            <Sparkles className="w-4 h-4 text-gold-600" /> Sistemi Denemek İçin Örnek KPSS Hataları Yükle
          </button>
        </div>
      ) : drillMode && currentDrillItem ? (
        /* Interactive Smart Drill Mode */
        <div className="max-w-2xl mx-auto bg-white border-2 border-ink-900 rounded-2xl p-6 md:p-8 shadow-md space-y-5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="px-2.5 py-1 rounded-md bg-crimson-50 text-crimson-700">
              {currentDrillItem.source} • {currentDrillItem.topic}
            </span>
            <span className="text-ink-700">
              Hata Sayısı: {currentDrillItem.wrongCount} • Seri: {currentDrillItem.correctStreak}/2
            </span>
          </div>

          <div className="py-4">
            <div className="text-xs uppercase tracking-wider font-bold text-gold-600 mb-2">
              Kendini Test Et
            </div>
            <h3 className="text-xl font-bold text-ink-900 leading-relaxed font-sans">
              {currentDrillItem.prompt}
            </h3>
          </div>

          {!revealed ? (
            <button
              onClick={() => setRevealed(true)}
              className="w-full py-3.5 rounded-xl bg-ink-900 text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-ink-800"
            >
              <Eye className="w-4 h-4 text-gold-500" /> Doğru Cevabı ve ÖSYM İpucunu Göster
            </button>
          ) : (
            <div className="space-y-4 pt-3 border-t border-parchment-200">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs font-bold text-emerald-800 uppercase mb-1">
                  Doğru Bilgi
                </div>
                <div className="text-base font-bold text-emerald-950">
                  {currentDrillItem.correctAnswer}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                <strong>ÖSYM Notu:</strong> {currentDrillItem.osymTip}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => handleDrillAnswer(false)}
                  className="py-3 rounded-xl border border-red-300 bg-crimson-50 text-crimson-700 text-sm font-bold hover:bg-red-100 flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Hâlâ Karıştırıyorum
                </button>
                <button
                  onClick={() => handleDrillAnswer(true)}
                  className="py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Doğru Bildim!
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* List View */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {['Tümü', 'Kronoloji', 'Padişah–Islahat', 'ÖSYM Test', 'Dijital Atlas'].map(
                (src) => (
                  <button
                    key={src}
                    onClick={() => setFilterSource(src)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      filterSource === src
                        ? 'bg-ink-900 text-white border-ink-900'
                        : 'bg-white text-ink-700 border-parchment-300 hover:border-gold-500'
                    }`}
                  >
                    {src}
                  </button>
                )
              )}
            </div>

            <div className="inline-flex bg-parchment-200 p-1 rounded-lg">
              <button
                onClick={() => setShowMastered(false)}
                className={`px-3 py-1 rounded-md text-xs font-semibold ${
                  !showMastered ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-700'
                }`}
              >
                Tekrar Bekleyen ({activeMistakes.length})
              </button>
              <button
                onClick={() => setShowMastered(true)}
                className={`px-3 py-1 rounded-md text-xs font-semibold ${
                  showMastered ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-700'
                }`}
              >
                Öğrenilen ({mistakes.length - activeMistakes.length})
              </button>
            </div>
          </div>

          {filteredList.length === 0 ? (
            <div className="bg-white border border-parchment-300 rounded-2xl p-8 text-center text-sm text-ink-700">
              Bu filtrede kayıt bulunmuyor.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredList.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-parchment-300 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-parchment-200 text-ink-900">
                        {item.source} • {item.topic}
                      </span>
                      <div className="flex items-center gap-2">
                        {item.mastered ? (
                          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            Öğrenildi ✓
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-crimson-700 bg-crimson-50 px-2 py-0.5 rounded-full">
                            <AlertCircle className="w-3 h-3" /> {item.wrongCount}x Hata
                          </span>
                        )}
                        <button
                          onClick={() => onRemoveMistake(item.id)}
                          aria-label="Kaydı sil"
                          className="text-ink-700/50 hover:text-crimson-600 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-ink-900 leading-snug">
                      {item.prompt}
                    </p>
                    <div className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                      Doğru Cevap: {item.correctAnswer}
                    </div>
                    <p className="text-xs text-ink-700 leading-relaxed">
                      <strong>ÖSYM İpucu:</strong> {item.osymTip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
