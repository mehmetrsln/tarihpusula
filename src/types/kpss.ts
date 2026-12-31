export type ModuleTab =
  | 'dashboard'
  | 'chronology'
  | 'sultans'
  | 'quiz'
  | 'atlas'
  | 'mistakes';

export interface ChronologyEvent {
  id: string;
  title: string;
  dateLabel: string;
  sortOrder: number;
  kpssNote: string;
}

export interface ChronologySet {
  id: string;
  title: string;
  era: string;
  difficulty: 'Orta' | 'Zor' | 'ÖSYM Favorisi';
  description: string;
  events: ChronologyEvent[];
}

export interface SultanReformItem {
  id: string;
  sultan: string;
  period: '17. Yüzyıl' | '18. Yüzyıl' | '19. Yüzyıl';
  reform: string;
  detail: string;
  osymTrap: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  trapType: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  osymTrapAnalysis: string;
}

export interface AtlasPoint {
  id: string;
  title: string;
  date: string;
  coords: [number, number];
  category: 'taarruz' | 'savunma' | 'yardim' | 'kongre' | 'antlasma' | 'cephe';
  orderNumber?: number;
  kpssSummary: [string, string, string];
  osymWarning: string;
}

export interface AtlasRoute {
  id: string;
  label: string;
  points: [number, number][];
  color: string;
  dashed?: boolean;
}

export interface AtlasBorderPolygon {
  id: string;
  label: string;
  description: string;
  coordinates: [number, number][];
  color: string;
  fillColor: string;
  fillOpacity: number;
}

export interface AtlasEra {
  id: string;
  yearRange: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  center: [number, number];
  zoom: number;
  borderShiftNote: string;
  points: AtlasPoint[];
  routes: AtlasRoute[];
  polygons: AtlasBorderPolygon[];
}

export interface MistakeItem {
  id: string;
  source: 'Kronoloji' | 'Padişah–Islahat' | 'ÖSYM Test' | 'Dijital Atlas';
  topic: string;
  prompt: string;
  correctAnswer: string;
  osymTip: string;
  wrongCount: number;
  correctStreak: number;
  mastered: boolean;
  lastSeenAt: string;
}

export interface UserStats {
  xp: number;
  completedChronologies: string[];
  matchedSultansCount: number;
  answeredQuestions: number;
  correctQuestions: number;
  exploredAtlasPoints: string[];
}
