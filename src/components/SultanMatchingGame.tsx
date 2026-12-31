import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Crown,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { SULTAN_REFORMS } from '../data/sultanReformData';
import { MistakeItem, SultanReformItem } from '../types/kpss';

interface SultanMatchingGameProps {
  onMatchSuccess: (xp: number) => void;
  onLogMistake: (
    mistake: Omit<
      MistakeItem,
      'wrongCount' | 'correctStreak' | 'mastered' | 'lastSeenAt'
    >
  ) => void;
}

type PeriodFilter = 'Tümü' | '17. Yüzyıl' | '18. Yüzyıl' | '19. Yüzyıl';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const SultanMatchingGame: React.FC<SultanMatchingGameProps> = ({
  onMatchSuccess,
  onLogMistake,
}) => {
  const [mode, setMode] = useState<'match' | 'flashcards'>('match');
  const [period, setPeriod] = useState<PeriodFilter>('Tümü');
  const [roundSeed, setRoundSeed] = useState(0);

  const filteredItems = useMemo(() => {
    const base =
      period === 'Tümü'
        ? SULTAN_REFORMS
        : SULTAN_REFORMS.filter((item) => item.period === period);
    return base;
  }, [period]);

  const roundItems = useMemo(() => {
    void roundSeed;
    return shuffleArray(filteredItems).slice(0, Math.min(6, filteredItems.length));
  }, [filteredItems, roundSeed]);

  const shuffledReforms = useMemo(() => {
    void roundSeed;
    return shuffleArray(roundItems);
  }, [roundItems, roundSeed]);

  const [selectedSultanId, setSelectedSultanId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
    trap?: string;
  } | null>(null);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const resetRound = (nextPeriod?: PeriodFilter) => {
    if (nextPeriod) setPeriod(nextPeriod);
    setSelectedSultanId(null);
    setMatchedIds([]);
    setFeedback(null);
    setRoundSeed((s) => s + 1);
  };

  const handleReformClick = (reformItem: SultanReformItem) => {
    if (!selectedSultanId || matchedIds.includes(reformItem.id)) return;

    const selectedSultan = roundItems.find((i) => i.id === selectedSultanId);
    if (!selectedSultan) return;

    if (selectedSultan.id === reformItem.id) {
      setMatchedIds((prev) => [...prev, reformItem.id]);
      setSelectedSultanId(null);
      setFeedback({
        type: 'success',
        message: `Doğru eşleştirme! ${selectedSultan.sultan} → ${reformItem.reform}`,
        trap: reformItem.osymTrap,
      });
      onMatchSuccess(15);
    } else {
      setFeedback({
        type: 'error',
        message: `Yanlış eşleştirme! Seçtiğiniz ıslahat "${reformItem.sultan}" dönemine aittir. Hata Takip listesine eklendi.`,
        trap: reformItem.osymTrap,
      });
      onLogMistake({
        id: `mistake-sr-${reformItem.id}`,
        source: 'Padişah–Islahat',
        topic: `${reformItem.period} Islahatları`,
        prompt: `"${reformItem.reform}" hangi padişah döneminde gerçekleşmiştir?`,
        correctAnswer: reformItem.sultan,
        osymTip: reformItem.osymTrap,
      });
    }
  };

  const allMatched = roundItems.length > 0 && matchedIds.length === roundItems.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-100 text-gold-600 mb-2">
            <Crown className="w-3.5 h-3.5" /> Padişah – Islahat Eşleştirme
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900">
            Hangi Islahat Hangi Padişaha Ait?
          </h2>
          <p className="text-sm text-ink-700 mt-1">
            KPSS & YKS’de en çok karıştırılan 17., 18. ve 19. yüzyıl ıslahatlarını eşleştirin veya ÖSYM tuzak kartlarıyla tekrar yapın.
          </p>
        </div>

        <div className="inline-flex bg-parchment-200 p-1 rounded-xl self-start">
          <button
            onClick={() => setMode('match')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              mode === 'match'
                ? 'bg-ink-900 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            Eşleştirme Oyunu
          </button>
          <button
            onClick={() => setMode('flashcards')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              mode === 'flashcards'
                ? 'bg-ink-900 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            ÖSYM Bilgi Kartları ({filteredItems.length})
          </button>
        </div>
      </div>

      {/* Period Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['Tümü', '17. Yüzyıl', '18. Yüzyıl', '19. Yüzyıl'] as PeriodFilter[]).map(
            (p) => (
              <button
                key={p}
                onClick={() => resetRound(p)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                  period === p
                    ? 'bg-ink-900 text-white border-ink-900'
                    : 'bg-white text-ink-700 border-parchment-300 hover:border-gold-500'
                }`}
              >
                {p}
              </button>
            )
          )}
        </div>

        {mode === 'match' && (
          <button
            onClick={() => resetRound()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-parchment-300 bg-white text-xs font-semibold text-ink-700 hover:bg-parchment-100"
          >
            <Shuffle className="w-3.5 h-3.5" /> Yeni Kartlar Getir
          </button>
        )}
      </div>

      {mode === 'match' ? (
        <div className="space-y-4">
          {/* Feedback Bar */}
          {feedback && (
            <div
              className={`p-4 rounded-xl border ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-crimson-50 border-red-200 text-red-950'
              }`}
            >
              <div className="text-sm font-semibold">{feedback.message}</div>
              {feedback.trap && (
                <div className="mt-1.5 text-xs flex items-start gap-1.5 opacity-90">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>
                    <strong>ÖSYM Uyarısı:</strong> {feedback.trap}
                  </span>
                </div>
              )}
            </div>
          )}

          {allMatched ? (
            <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold text-ink-900">
                Tur Tamamlandı!
              </h3>
              <p className="text-sm text-ink-700 max-w-md mx-auto">
                Bu turdaki tüm Padişah–Islahat eşleştirmelerini başarıyla bitirdiniz.
              </p>
              <button
                onClick={() => resetRound()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink-900 text-white text-sm font-semibold hover:bg-ink-800"
              >
                <RotateCcw className="w-4 h-4" /> Yeni Tura Başla
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sultans Column */}
              <div className="bg-white border border-parchment-300 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink-700 flex items-center gap-2">
                  <Crown className="w-4 h-4 text-gold-600" /> 1. Padişahı Seçin
                </h3>
                <div className="space-y-2.5">
                  {roundItems.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedSultanId === item.id;
                    return (
                      <button
                        key={item.id}
                        disabled={isMatched}
                        onClick={() => setSelectedSultanId(item.id)}
                        className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                          isMatched
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800 opacity-60 cursor-default'
                            : isSelected
                            ? 'bg-ink-900 text-white border-ink-900 shadow-md ring-2 ring-gold-500/50'
                            : 'bg-parchment-50 border-parchment-200 hover:border-gold-500 hover:bg-white'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-sm">{item.sultan}</div>
                          <div
                            className={`text-xs mt-0.5 ${
                              isSelected ? 'text-gold-100' : 'text-ink-700'
                            }`}
                          >
                            {item.period}
                          </div>
                        </div>
                        {isMatched && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reforms Column */}
              <div className="bg-white border border-parchment-300 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink-700 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-crimson-600" /> 2. İlgili Islahata Tıklayın
                </h3>
                <div className="space-y-2.5">
                  {shuffledReforms.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        disabled={isMatched || !selectedSultanId}
                        onClick={() => handleReformClick(item)}
                        className={`w-full text-left p-4 rounded-xl border transition-all ${
                          isMatched
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800 opacity-60 cursor-default'
                            : selectedSultanId
                            ? 'bg-white border-parchment-300 hover:border-gold-500 hover:bg-gold-100/40 cursor-pointer'
                            : 'bg-parchment-50/70 border-parchment-200 text-ink-700 cursor-not-allowed'
                        }`}
                      >
                        <div className="text-sm font-medium leading-snug">
                          {item.reform}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Flashcard Study Mode */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const isFlipped = !!flippedCards[item.id];
            return (
              <div
                key={item.id}
                onClick={() =>
                  setFlippedCards((prev) => ({
                    ...prev,
                    [item.id]: !prev[item.id],
                  }))
                }
                className={`cursor-pointer rounded-2xl border p-5 transition-all min-h-[210px] flex flex-col justify-between ${
                  isFlipped
                    ? 'bg-ink-900 text-white border-ink-900 shadow-lg'
                    : 'bg-white text-ink-900 border-parchment-300 hover:border-gold-500 hover:shadow-sm'
                }`}
              >
                {!isFlipped ? (
                  <>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold-100 text-gold-600">
                        {item.period}
                      </span>
                      <h4 className="text-lg font-bold mt-3">{item.sultan}</h4>
                      <p className="text-sm text-ink-700 mt-2 leading-relaxed">
                        {item.reform}
                      </p>
                    </div>
                    <div className="text-xs font-semibold text-gold-600 mt-4">
                      ÖSYM tuzağını görmek için tıklayın →
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-2.5">
                      <div className="text-xs font-bold uppercase tracking-wider text-gold-500">
                        {item.sultan} — Detay & Tuzak
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {item.detail}
                      </p>
                      <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-400/30 text-xs text-amber-200">
                        <strong>ÖSYM Tuzağı:</strong> {item.osymTrap}
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-3">
                      Ön yüze dönmek için tıklayın
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
