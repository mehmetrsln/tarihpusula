import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { MistakeItem } from '../types/kpss';

interface OsymTrapQuizProps {
  onAnswerResult: (isCorrect: boolean, xp: number) => void;
  onLogMistake: (
    mistake: Omit<
      MistakeItem,
      'wrongCount' | 'correctStreak' | 'mastered' | 'lastSeenAt'
    >
  ) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const OsymTrapQuiz: React.FC<OsymTrapQuizProps> = ({
  onAnswerResult,
  onLogMistake,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);

    const correct = idx === question.correctIndex;
    if (correct) {
      setScore((s) => s + 1);
      onAnswerResult(true, 20);
    } else {
      onAnswerResult(false, 0);
      onLogMistake({
        id: `mistake-quiz-${question.id}`,
        source: 'ÖSYM Test',
        topic: question.topic,
        prompt: question.question,
        correctAnswer: `${OPTION_LETTERS[question.correctIndex]}) ${question.options[question.correctIndex]}`,
        osymTip: question.osymTrapAnalysis,
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="bg-white border border-parchment-300 rounded-2xl p-8 max-w-2xl mx-auto text-center space-y-5 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-ink-900 text-gold-500 flex items-center justify-center mx-auto text-2xl font-bold">
          %{pct}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-ink-900">
            ÖSYM Çeldirici Mini Testi Tamamlandı!
          </h2>
          <p className="text-sm text-ink-700 mt-2">
            <strong>{QUIZ_QUESTIONS.length}</strong> soruda{' '}
            <strong className="text-emerald-700">{score} doğru</strong> yaptınız.
            Yanlış yaptığınız tüm sorular otomatik olarak{' '}
            <strong>Hata Takip</strong> ekranına eklendi.
          </p>
        </div>
        <button
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink-900 text-white text-sm font-semibold hover:bg-ink-800"
        >
          <RotateCcw className="w-4 h-4" /> Testi Tekrar Çöz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-crimson-50 text-crimson-700 mb-2">
            <ShieldAlert className="w-3.5 h-3.5" /> ÖSYM Çeldirici Avcısı
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900">
            Yüksek Tuzaklı KPSS & YKS Mini Testleri
          </h2>
        </div>
        <div className="text-xs font-bold text-ink-700 bg-parchment-200 px-3 py-1.5 rounded-lg self-start">
          Soru {currentIndex + 1} / {QUIZ_QUESTIONS.length} • Doğru: {score}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-parchment-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gold-500 transition-all duration-300"
          style={{
            width: `${((currentIndex + (isAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
          }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white border border-parchment-300 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-ink-900 text-gold-100">
            {question.topic}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-100 text-amber-900">
            Tuzak Tipi: {question.trapType}
          </span>
        </div>

        <h3 className="text-lg font-bold text-ink-900 leading-relaxed font-sans">
          {question.question}
        </h3>

        <div className="space-y-2.5">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === question.correctIndex;

            let styleClass =
              'bg-parchment-50 border-parchment-200 hover:border-gold-500 hover:bg-white text-ink-900';
            if (isAnswered) {
              if (isRightOption) {
                styleClass =
                  'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
              } else if (isSelected && !isRightOption) {
                styleClass = 'bg-crimson-50 border-red-400 text-red-950';
              } else {
                styleClass = 'bg-parchment-50/50 border-parchment-200 text-ink-700 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${styleClass}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    isAnswered && isRightOption
                      ? 'bg-emerald-600 text-white'
                      : isAnswered && isSelected && !isRightOption
                      ? 'bg-crimson-600 text-white'
                      : 'bg-white border border-parchment-300 text-ink-900'
                  }`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="text-sm flex-1">{opt}</span>
                {isAnswered && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {isAnswered && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-crimson-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Trap Analysis Box */}
        {isAnswered && (
          <div className="space-y-3 pt-2 border-t border-parchment-200">
            <div
              className={`p-4 rounded-xl border text-sm ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-crimson-50 border-red-200 text-red-950'
              }`}
            >
              <strong>{isCorrect ? 'Harika! Tuzağa düşmediniz (+20 XP).' : 'Tuzağa yakalandınız! (Hata Takip listesine eklendi)'}</strong>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {question.explanation}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-ink-900 text-slate-100 text-xs leading-relaxed flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-gold-500 uppercase tracking-wider mb-1">
                  ÖSYM Çeldirici Analizi
                </div>
                {question.osymTrapAnalysis}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink-900 text-white text-sm font-semibold hover:bg-ink-800 transition"
              >
                {currentIndex + 1 < QUIZ_QUESTIONS.length
                  ? 'Sonraki Soru'
                  : 'Sonucu Gör'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
