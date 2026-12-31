import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Brain,
  Compass,
  Crown,
  ListOrdered,
  ShieldAlert,
} from 'lucide-react';
import { MistakeItem, ModuleTab, UserStats } from '../types/kpss';
import { CHRONOLOGY_SETS } from '../data/chronologyData';
import { ATLAS_ERAS } from '../data/atlasData';

interface DashboardProps {
  stats: UserStats;
  mistakes: MistakeItem[];
  onNavigate: (tab: ModuleTab) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  stats,
  mistakes,
  onNavigate,
}) => {
  const activeMistakes = mistakes.filter((m) => !m.mastered);
  const totalAtlasPoints = ATLAS_ERAS.reduce((sum, e) => sum + e.points.length, 0);
  const quizAccuracy =
    stats.answeredQuestions > 0
      ? Math.round((stats.correctQuestions / stats.answeredQuestions) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-ink-900 text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-lg">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-gold-500/15 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gold-500/20 text-gold-100 border border-gold-500/30">
              <Award className="w-3.5 h-3.5 text-gold-500" /> KPSS & YKS (TYT–AYT) Tarih Akıllı Tekrar & Atlas
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight">
              Ezberi Bırak, Kronoloji ve Harita Üzerinde Kalıcı Öğren.
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Sürükle-bırak kronoloji oyunları, Padişah–Islahat eşleştirme kartları, ÖSYM çeldirici testleri ve tıklanabilir Kurtuluş Savaşı & Sınır Değişimi Atlası tek platformda.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => onNavigate('atlas')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-500 text-ink-900 font-bold text-sm hover:bg-gold-600 hover:text-white transition shadow-md"
            >
              <Compass className="w-4 h-4" /> Dijital Atlası Aç
            </button>
            <button
              onClick={() => onNavigate('chronology')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-white border border-white/20 font-semibold text-sm hover:bg-white/20 transition"
            >
              <ListOrdered className="w-4 h-4" /> Kronoloji Oyna
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-parchment-300 rounded-2xl p-4 shadow-sm">
          <div className="text-xs font-semibold text-ink-700">Toplam Puan (XP)</div>
          <div className="text-2xl font-bold text-ink-900 mt-1">{stats.xp} XP</div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1">
            Aktif çalışma serisi
          </div>
        </div>
        <div className="bg-white border border-parchment-300 rounded-2xl p-4 shadow-sm">
          <div className="text-xs font-semibold text-ink-700">Kronoloji Setleri</div>
          <div className="text-2xl font-bold text-ink-900 mt-1">
            {stats.completedChronologies.length} / {CHRONOLOGY_SETS.length}
          </div>
          <div className="text-[11px] text-ink-700 mt-1">Tamamlanan dönem</div>
        </div>
        <div className="bg-white border border-parchment-300 rounded-2xl p-4 shadow-sm">
          <div className="text-xs font-semibold text-ink-700">Dijital Atlas Keşfi</div>
          <div className="text-2xl font-bold text-ink-900 mt-1">
            {stats.exploredAtlasPoints.length} / {totalAtlasPoints}
          </div>
          <div className="text-[11px] text-ink-700 mt-1">İncelenen cephe & kongre</div>
        </div>
        <div className="bg-white border border-parchment-300 rounded-2xl p-4 shadow-sm">
          <div className="text-xs font-semibold text-ink-700">Test İsabet Oranı</div>
          <div className="text-2xl font-bold text-ink-900 mt-1">
            {stats.answeredQuestions > 0 ? `%${quizAccuracy}` : '—'}
          </div>
          <div className="text-[11px] text-ink-700 mt-1">
            {stats.answeredQuestions} soru çözüldü
          </div>
        </div>
      </div>

      {/* Active Mistakes Callout */}
      {activeMistakes.length > 0 && (
        <div className="bg-crimson-50 border border-red-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-crimson-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-red-950 font-sans">
                Tekrar Bekleyen {activeMistakes.length} Hatanız Var!
              </h3>
              <p className="text-xs text-red-900/80 mt-0.5">
                Yanlış yaptığınız olaylar ve çeldiriciler unutulmadan akıllı tekrar kartlarıyla pekiştirin.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('mistakes')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-crimson-700 text-white text-xs font-bold hover:bg-crimson-600 shrink-0 self-start sm:self-center"
          >
            <Brain className="w-4 h-4" /> Hatalarımı Tekrar Et
          </button>
        </div>
      )}

      {/* 4 Core Module Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => onNavigate('chronology')}
          className="text-left bg-white border border-parchment-300 hover:border-gold-500 rounded-2xl p-6 transition group shadow-sm"
        >
          <div className="w-11 h-11 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center mb-4">
            <ListOrdered className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-ink-900 group-hover:text-gold-600 transition">
            Sürükle-Bırak Kronoloji Oyunu
          </h3>
          <p className="text-xs text-ink-700 mt-1.5 leading-relaxed">
            Tanzimat’tan Atatürk İnkılaplarına 5 kritik KPSS dönemini sürükle-bırak ile sıralayın, neden-sonuç bağını kavrayın.
          </p>
          <div className="inline-flex items-center gap-1 text-xs font-bold text-ink-900 mt-4">
            Modüle Git <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('sultans')}
          className="text-left bg-white border border-parchment-300 hover:border-gold-500 rounded-2xl p-6 transition group shadow-sm"
        >
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
            <Crown className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-ink-900 group-hover:text-gold-600 transition">
            Padişah – Islahat Eşleştirme Kartları
          </h3>
          <p className="text-xs text-ink-700 mt-1.5 leading-relaxed">
            III. Ahmet, I. Mahmut, III. Selim, II. Mahmut ve Abdülmecit ıslahatlarını eşleştirin; Lale Devri tuzaklarını yakalayın.
          </p>
          <div className="inline-flex items-center gap-1 text-xs font-bold text-ink-900 mt-4">
            Modüle Git <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('quiz')}
          className="text-left bg-white border border-parchment-300 hover:border-gold-500 rounded-2xl p-6 transition group shadow-sm"
        >
          <div className="w-11 h-11 rounded-xl bg-crimson-50 text-crimson-700 flex items-center justify-center mb-4">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-ink-900 group-hover:text-gold-600 transition">
            ÖSYM Çeldirici Mini Testleri
          </h3>
          <p className="text-xs text-ink-700 mt-1.5 leading-relaxed">
            Amasya Genelgesi vs. Görüşmeleri, Lozan vs. Mudanya, Medeni Kanun tuzaklarına odaklı 5 şıklı KPSS denemeleri.
          </p>
          <div className="inline-flex items-center gap-1 text-xs font-bold text-ink-900 mt-4">
            Modüle Git <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('atlas')}
          className="text-left bg-white border border-parchment-300 hover:border-gold-500 rounded-2xl p-6 transition group shadow-sm"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-ink-900 group-hover:text-gold-600 transition">
            İnteraktif Dijital Tarih Atlası
          </h3>
          <p className="text-xs text-ink-700 mt-1.5 leading-relaxed">
            Trablusgarp, Balkan, I. Dünya Savaşı, Kongre Rotaları ve Kurtuluş Savaşı sınırlarını haritada tıklayıp 3 maddede özet görün.
          </p>
          <div className="inline-flex items-center gap-1 text-xs font-bold text-ink-900 mt-4">
            Haritayı Aç <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </button>
      </div>
    </div>
  );
};
