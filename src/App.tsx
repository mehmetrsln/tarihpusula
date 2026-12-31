import React, { useEffect, useState } from 'react';
import {
  Brain,
  Compass,
  Crown,
  Home,
  LayoutDashboard,
  ListOrdered,
  Menu,
  MessageSquareHeart,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { MistakeItem, ModuleTab, UserStats } from './types/kpss';
import { LandingPage } from './components/LandingPage';
import { FeedbackModal } from './components/FeedbackModal';
import { Dashboard } from './components/Dashboard';
import { ChronologyGame } from './components/ChronologyGame';
import { SultanMatchingGame } from './components/SultanMatchingGame';
import { OsymTrapQuiz } from './components/OsymTrapQuiz';
import { InteractiveAtlas } from './components/InteractiveAtlas';
import { MistakeTracker } from './components/MistakeTracker';

const STORAGE_MISTAKES_KEY = 'tarihpusula_mistakes_v1';
const STORAGE_STATS_KEY = 'tarihpusula_stats_v1';

const DEFAULT_STATS: UserStats = {
  xp: 0,
  completedChronologies: [],
  matchedSultansCount: 0,
  answeredQuestions: 0,
  correctQuestions: 0,
  exploredAtlasPoints: [],
};

const SAMPLE_MISTAKES: MistakeItem[] = [
  {
    id: 'sample-1',
    source: 'Padişah–Islahat',
    topic: '18. Yüzyıl Islahatları',
    prompt: 'Batı tarzında ilk askeri okul olan Hendesehane hangi padişah döneminde açılmıştır?',
    correctAnswer: 'I. Mahmut (1734)',
    osymTip: 'Lale Devri’nde (III. Ahmet) ASKERİ ıslahat yoktur! Batı tarzı ilk askeri ıslahat I. Mahmut iledir.',
    wrongCount: 2,
    correctStreak: 0,
    mastered: false,
    lastSeenAt: new Date().toISOString(),
  },
  {
    id: 'sample-2',
    source: 'ÖSYM Test',
    topic: 'Lozan Barış Antlaşması',
    prompt: 'Lozan Barış Antlaşması’nda çözülemeyerek ikili görüşmelere bırakılan tek konu hangisidir?',
    correctAnswer: 'Irak Sınırı (Musul Meselesi)',
    osymTip: 'Boğazlar ve Hatay Lozan’da aleyhimize de olsa karara bağlandı; çözülemeyen TEK konu Musul’dur.',
    wrongCount: 1,
    correctStreak: 0,
    mastered: false,
    lastSeenAt: new Date().toISOString(),
  },
  {
    id: 'sample-3',
    source: 'Kronoloji',
    topic: 'Kurtuluş Savaşı Muharebeler',
    prompt: 'Kars Antlaşması ve 1921 Ankara Antlaşması hangi savaşın ardından imzalanmıştır?',
    correctAnswer: 'Sakarya Meydan Muharebesi (1921)',
    osymTip: 'I. İnönü sonuçları MİLAT (Moskova, İstiklal Marşı, Londra, Afgan, Teşkilat-ı Esasiye). Kars ve Ankara = Sakarya!',
    wrongCount: 1,
    correctStreak: 0,
    mastered: false,
    lastSeenAt: new Date().toISOString(),
  },
];

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<ModuleTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const handleLaunchApp = (initialTab: ModuleTab = 'dashboard') => {
    setActiveTab(initialTab);
    setView('app');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [mistakes, setMistakes] = useState<MistakeItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MISTAKES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [stats, setStats] = useState<UserStats>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STATS_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_MISTAKES_KEY, JSON.stringify(mistakes));
  }, [mistakes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  const handleLogMistake = (
    incoming: Omit<
      MistakeItem,
      'wrongCount' | 'correctStreak' | 'mastered' | 'lastSeenAt'
    >
  ) => {
    setMistakes((prev) => {
      const existing = prev.find((m) => m.id === incoming.id);
      if (existing) {
        return prev.map((m) =>
          m.id === incoming.id
            ? {
                ...m,
                wrongCount: m.wrongCount + 1,
                correctStreak: 0,
                mastered: false,
                lastSeenAt: new Date().toISOString(),
              }
            : m
        );
      }
      return [
        {
          ...incoming,
          wrongCount: 1,
          correctStreak: 0,
          mastered: false,
          lastSeenAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  };

  const handleReviewResult = (id: string, knewIt: boolean) => {
    setMistakes((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (knewIt) {
          const nextStreak = m.correctStreak + 1;
          return {
            ...m,
            correctStreak: nextStreak,
            mastered: nextStreak >= 2,
            lastSeenAt: new Date().toISOString(),
          };
        }
        return {
          ...m,
          wrongCount: m.wrongCount + 1,
          correctStreak: 0,
          mastered: false,
          lastSeenAt: new Date().toISOString(),
        };
      })
    );
    if (knewIt) {
      setStats((s) => ({ ...s, xp: s.xp + 10 }));
    }
  };

  const handleRemoveMistake = (id: string) => {
    setMistakes((prev) => prev.filter((m) => m.id !== id));
  };

  const handleLoadSampleMistakes = () => {
    setMistakes(SAMPLE_MISTAKES);
  };

  const handleCompleteChronology = (setId: string, xpEarned: number) => {
    setStats((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      completedChronologies: prev.completedChronologies.includes(setId)
        ? prev.completedChronologies
        : [...prev.completedChronologies, setId],
    }));
  };

  const handleMatchSuccess = (xpEarned: number) => {
    setStats((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      matchedSultansCount: prev.matchedSultansCount + 1,
    }));
  };

  const handleQuizAnswer = (isCorrect: boolean, xpEarned: number) => {
    setStats((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      answeredQuestions: prev.answeredQuestions + 1,
      correctQuestions: prev.correctQuestions + (isCorrect ? 1 : 0),
    }));
  };

  const handleExplorePoint = (pointId: string) => {
    setStats((prev) => {
      if (prev.exploredAtlasPoints.includes(pointId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 5,
        exploredAtlasPoints: [...prev.exploredAtlasPoints, pointId],
      };
    });
  };

  const activeMistakeCount = mistakes.filter((m) => !m.mastered).length;

  const navItems: {
    id: ModuleTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    {
      id: 'dashboard',
      label: 'Genel Bakış',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'chronology',
      label: 'Kronoloji Oyunu',
      icon: <ListOrdered className="w-4 h-4" />,
    },
    {
      id: 'sultans',
      label: 'Padişah – Islahat',
      icon: <Crown className="w-4 h-4" />,
    },
    {
      id: 'quiz',
      label: 'ÖSYM Çeldirici Test',
      icon: <ShieldAlert className="w-4 h-4" />,
    },
    {
      id: 'atlas',
      label: 'Dijital Tarih Atlası',
      icon: <Compass className="w-4 h-4" />,
    },
    {
      id: 'mistakes',
      label: 'Hata Takip & Tekrar',
      icon: <Brain className="w-4 h-4" />,
      badge: activeMistakeCount > 0 ? activeMistakeCount : undefined,
    },
  ];

  const handleNavClick = (id: ModuleTab) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  if (view === 'landing') {
    return (
      <>
        <LandingPage
          onLaunchApp={handleLaunchApp}
          onOpenFeedback={() => setFeedbackOpen(true)}
        />
        <FeedbackModal
          open={feedbackOpen}
          onClose={() => setFeedbackOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex bg-parchment-50 text-ink-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-ink-900 text-slate-100 shrink-0 border-r border-slate-800">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gold-500 text-ink-900 flex items-center justify-center font-serif font-bold text-lg shadow">
              T
            </div>
            <div>
              <div className="font-serif font-bold text-lg leading-none tracking-tight">
                TarihPusula
              </div>
              <div className="text-[11px] text-gold-500 font-semibold mt-1">
                KPSS & YKS Akıllı Tekrar
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  active
                    ? 'bg-gold-500 text-ink-900 shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-ink-900 text-gold-500'
                        : 'bg-crimson-600 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2.5">
          <div className="rounded-xl bg-slate-800/70 p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-gold-500">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Çalışma Puanı
              </span>
              <span>{stats.xp} XP</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Her hata otomatik kaydedilir; 2 doğru tekrarda silinir.
            </p>
          </div>
          <button
            onClick={() => setFeedbackOpen(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <MessageSquareHeart className="w-3.5 h-3.5 text-gold-500" />
            Geri Bildirim Ver
          </button>
          <button
            onClick={() => setView('landing')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <Home className="w-3.5 h-3.5" />
            Tanıtım Sayfasına Dön
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 bg-ink-900 text-white px-4 py-3 flex items-center justify-between shadow">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold-500 text-ink-900 flex items-center justify-center font-serif font-bold">
              T
            </div>
            <span className="font-serif font-bold text-base">TarihPusula</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gold-500">{stats.xp} XP</span>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menüyü aç/kapat"
              className="p-1.5 rounded-lg bg-slate-800 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-ink-900 text-white px-4 pb-4 space-y-1 border-b border-slate-800">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold ${
                  activeTab === item.id
                    ? 'bg-gold-500 text-ink-900'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-crimson-600 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Active Module Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <Dashboard
              stats={stats}
              mistakes={mistakes}
              onNavigate={setActiveTab}
            />
          )}
          {activeTab === 'chronology' && (
            <ChronologyGame
              completedSets={stats.completedChronologies}
              onCompleteSet={handleCompleteChronology}
              onLogMistake={handleLogMistake}
            />
          )}
          {activeTab === 'sultans' && (
            <SultanMatchingGame
              onMatchSuccess={handleMatchSuccess}
              onLogMistake={handleLogMistake}
            />
          )}
          {activeTab === 'quiz' && (
            <OsymTrapQuiz
              onAnswerResult={handleQuizAnswer}
              onLogMistake={handleLogMistake}
            />
          )}
          {activeTab === 'atlas' && (
            <InteractiveAtlas
              exploredPoints={stats.exploredAtlasPoints}
              onExplorePoint={handleExplorePoint}
              onBookmarkToMistakes={handleLogMistake}
            />
          )}
          {activeTab === 'mistakes' && (
            <MistakeTracker
              mistakes={mistakes}
              onReviewResult={handleReviewResult}
              onRemoveMistake={handleRemoveMistake}
              onLoadSampleMistakes={handleLoadSampleMistakes}
            />
          )}
        </main>
      </div>
      <FeedbackModal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
      />
    </div>
  );
}
