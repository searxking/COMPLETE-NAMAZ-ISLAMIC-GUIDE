import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CircleDot, Compass, Home, ScrollText, Settings } from 'lucide-react';
import { AppSettings, FavoriteItem, RouteId } from './types';
import { HomeView } from './components/HomeView';
import { NamazView } from './components/NamazView';
import { KalmasView } from './components/KalmasView';
import { JanazaView } from './components/JanazaView';
import { PurificationView } from './components/PurificationView';
import { DuasView } from './components/DuasView';
import { TasbeehView } from './components/TasbeehView';
import { FavoritesView, SettingsView } from './components/FavoritesAndSettingsViews';
import { AndroidProjectView } from './components/AndroidProjectView';
import { OnboardingOverlay } from './components/OnboardingOverlay';

const STORAGE_KEYS = {
  settings: 'complete_namaz_settings_v1',
  favorites: 'complete_namaz_favorites_v1',
  tasbeeh: 'complete_namaz_tasbeeh_v1',
};

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  showArabic: true,
  showUrdu: true,
  showRomanUrdu: true,
  showEnglish: true,
  arabicScale: 1,
  bodyScale: 1,
  languagePreference: 'english',
  genderView: 'men',
  onboardingComplete: true, // Start directly inside the full app; users can replay Welcome screen in Settings
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteId>('home');
  const [settings, setSettings] = useState<AppSettings>(() =>
    readJson<AppSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.favorites);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [tasbeeh, setTasbeeh] = useState(() =>
    readJson(STORAGE_KEYS.tasbeeh, {
      count: 0,
      totalLifetime: 0,
      target: 33,
      presetId: 'subhanallah',
    })
  );

  // Sync Tailwind v4 class-based dark mode on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tasbeeh, JSON.stringify(tasbeeh));
    } catch {}
  }, [tasbeeh]);

  const favoriteIds = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const toggleFavorite = (
    id: string,
    kind: FavoriteItem['kind'],
    title: string,
    subtitle: string,
    arabicPreview: string
  ) => {
    setFavorites((prev) => {
      if (prev.some((item) => item.id === id)) {
        return prev.filter((item) => item.id !== id);
      }
      return [{ id, kind, title, subtitle, arabicPreview }, ...prev];
    });
  };

  const handleNavigate = (next: RouteId) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!settings.onboardingComplete) {
    return (
      <OnboardingOverlay
        onStart={() => updateSettings({ onboardingComplete: true })}
      />
    );
  }

  const desktopNavItems: { id: RouteId; label: string }[] = [
    { id: 'namaz', label: 'Namaz' },
    { id: 'kalmas', label: 'Kalmas' },
    { id: 'janaza', label: 'Janaza' },
    { id: 'purification', label: 'Wuzu' },
    { id: 'duas', label: 'Duas' },
  ];

  const mobileTabs: { id: RouteId; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'namaz', label: 'Namaz', icon: Compass },
    { id: 'kalmas', label: 'Kalmas', icon: ScrollText },
    { id: 'tasbeeh', label: 'Tasbeeh', icon: CircleDot },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F9F6EF] dark:bg-[#062119] text-[#16241E] dark:text-[#F4EFE6] islamic-lattice-light transition-colors flex flex-col">
      {/* Top Navigation Bar: Strict 3-zone contract */}
      <header className="sticky top-0 z-30 h-16 bg-[#F9F6EF]/92 dark:bg-[#062119]/92 backdrop-blur-md border-b border-[#E4DCC7] dark:border-[#184133]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark text element */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="font-display text-2xl font-bold tracking-tight text-[#0B3D2E] dark:text-[#F5EFE2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Complete Namaz
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {desktopNavItems.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#B99135] text-[#0B3D2E] dark:text-[#E8CF8B]'
                      : 'border-transparent text-[#465E53] dark:text-[#AFC6BA] hover:text-[#0B3D2E] dark:hover:text-[#F5EFE2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate(route === 'tasbeeh' ? 'android-project' : 'tasbeeh')}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#0F4C3A] hover:bg-[#16604A] text-white dark:bg-[#D4B263] dark:hover:bg-[#E0C278] dark:text-[#082119] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {route === 'tasbeeh' ? 'Android Project' : 'Tasbeeh Counter'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9 pb-24 md:pb-12">
        {route === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            favoritesCount={favorites.length}
            tasbeehCount={tasbeeh.count}
          />
        )}
        {route === 'namaz' && (
          <NamazView
            settings={settings}
            onUpdateSettings={updateSettings}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {route === 'kalmas' && (
          <KalmasView
            settings={settings}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {route === 'janaza' && (
          <JanazaView
            settings={settings}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {route === 'purification' && (
          <PurificationView
            settings={settings}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {route === 'duas' && (
          <DuasView
            settings={settings}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {route === 'tasbeeh' && (
          <TasbeehView
            count={tasbeeh.count}
            totalLifetime={tasbeeh.totalLifetime}
            target={tasbeeh.target}
            presetId={tasbeeh.presetId}
            onIncrement={() =>
              setTasbeeh((prev) => ({
                ...prev,
                count: prev.count + 1,
                totalLifetime: prev.totalLifetime + 1,
              }))
            }
            onDecrement={() =>
              setTasbeeh((prev) => ({
                ...prev,
                count: Math.max(0, prev.count - 1),
              }))
            }
            onReset={() => setTasbeeh((prev) => ({ ...prev, count: 0 }))}
            onSelectPreset={(presetId, defaultTarget) =>
              setTasbeeh((prev) => ({
                ...prev,
                presetId,
                target: defaultTarget,
                count: 0,
              }))
            }
            onChangeTarget={(target) => setTasbeeh((prev) => ({ ...prev, target }))}
          />
        )}
        {route === 'favorites' && (
          <FavoritesView
            favorites={favorites}
            onRemoveFavorite={(id) => setFavorites((prev) => prev.filter((f) => f.id !== id))}
            onNavigate={handleNavigate}
          />
        )}
        {route === 'settings' && (
          <SettingsView
            settings={settings}
            onUpdateSettings={updateSettings}
            onReplayOnboarding={() => updateSettings({ onboardingComplete: false })}
            onNavigate={handleNavigate}
          />
        )}
        {route === 'android-project' && <AndroidProjectView />}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-[#E4DCC7] dark:border-[#184133] bg-[#F5F1E7]/70 dark:bg-[#051B14]/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex items-center justify-between gap-6 text-xs text-[#5B7066] dark:text-[#98B2A5]">
          <p>Complete Namaz – Islamic Guide · com.completenamaz.islamicguide</p>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => handleNavigate('favorites')} className="hover:underline cursor-pointer">
              Favorites ({favorites.length})
            </button>
            <button type="button" onClick={() => handleNavigate('settings')} className="hover:underline cursor-pointer">
              Settings & Checklist
            </button>
            <button type="button" onClick={() => handleNavigate('android-project')} className="hover:underline cursor-pointer inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              Android Project ZIP
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (5 evenly spaced items, compact height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#F9F6EF]/95 dark:bg-[#062119]/95 backdrop-blur-md border-t border-[#E4DCC7] dark:border-[#184133] grid grid-cols-5 items-center"
      >
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = route === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleNavigate(tab.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'text-[#0F4C3A] dark:text-[#E8CF8B]'
                  : 'text-[#61766C] dark:text-[#8FA89C]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate max-w-[64px]">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
