export type RouteId =
  | 'home'
  | 'namaz'
  | 'kalmas'
  | 'janaza'
  | 'purification'
  | 'duas'
  | 'tasbeeh'
  | 'favorites'
  | 'settings'
  | 'android-project';

export type FiqhRuling = 'Farz' | 'Wajib' | 'Sunnah' | 'Mustahab' | 'Practice';

export type LanguageMode = 'all' | 'english' | 'urdu' | 'roman';

export interface AppSettings {
  darkMode: boolean;
  showArabic: boolean;
  showUrdu: boolean;
  showRomanUrdu: boolean;
  showEnglish: boolean;
  arabicScale: number; // 0.85 to 1.45
  bodyScale: number; // 0.9 to 1.25
  languagePreference: 'english' | 'urdu' | 'roman';
  genderView: 'men' | 'women';
  onboardingComplete: boolean;
}

export interface MultilingualText {
  id: string;
  title: string;
  arabic: string;
  romanUrdu: string;
  urdu: string;
  english: string;
  explanation?: string;
  reference?: string;
  fiqhNote?: string;
  category?: string;
  ruling?: FiqhRuling;
}

export interface NamazStep extends MultilingualText {
  stepNumber: number;
  posture: string;
  illustrationKey?: 'qiyam' | 'ruku' | 'sujood' | 'qaada';
  menInstruction: string;
  womenInstruction: string;
  schoolComparison?: string;
  whenRecited: string;
}

export interface PrayerScheduleItem {
  id: string;
  name: string;
  arabicName: string;
  timeWindow: string;
  totalRakats: number;
  breakdown: string;
  sunnahBefore: number;
  farz: number;
  sunnahAfter: number;
  witr?: number;
  nafl?: number;
  recitationStyle: string;
  description: string;
}

export interface SpecialPrayerGuide {
  id: string;
  name: string;
  arabicName: string;
  rakats: string;
  status: FiqhRuling;
  timing: string;
  summary: string;
  keySteps: string[];
  extraArabic?: {
    label: string;
    arabic: string;
    romanUrdu: string;
    urdu: string;
    english: string;
    reference: string;
  };
  schoolNote: string;
}

export interface RakatSequence {
  id: '2-rakat' | '3-rakat' | '4-rakat';
  title: string;
  examples: string;
  rakats: {
    number: number;
    label: string;
    actions: string[];
    surahRule: string;
    sittingRule: string;
  }[];
}

export interface PurificationStep {
  number: number;
  title: string;
  ruling: FiqhRuling;
  instruction: string;
  detail: string;
}

export interface TasbeehPreset {
  id: string;
  title: string;
  arabic: string;
  romanUrdu: string;
  urdu: string;
  english: string;
  defaultTarget: number;
  reference?: string;
}

export interface GlossaryItem {
  term: string;
  arabic: string;
  urdu: string;
  definition: string;
}

export interface FavoriteItem {
  id: string;
  kind: 'kalma' | 'dua' | 'surah' | 'step' | 'janaza';
  title: string;
  subtitle: string;
  arabicPreview: string;
}
