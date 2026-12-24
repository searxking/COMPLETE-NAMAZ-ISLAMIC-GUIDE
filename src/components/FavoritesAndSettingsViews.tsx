import React from 'react';
import { Moon, Sun, Trash2, ArrowRight } from 'lucide-react';
import { AppSettings, FavoriteItem, RouteId } from '../types';
import { SCHOLARLY_VERIFICATION_CHECKLIST } from '../data/purificationAndDuas';

interface FavoritesViewProps {
  favorites: FavoriteItem[];
  onRemoveFavorite: (id: string) => void;
  onNavigate: (route: RouteId) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favorites,
  onRemoveFavorite,
  onNavigate,
}) => {
  const routeForKind = (kind: FavoriteItem['kind']): RouteId => {
    if (kind === 'kalma') return 'kalmas';
    if (kind === 'janaza') return 'janaza';
    if (kind === 'step') return 'namaz';
    return 'duas';
  };

  return (
    <div className="space-y-8 pb-8">
      <header className="border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
          Saved Locally on This Device
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
          Favorites
        </h1>
        <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1.5">
          Bookmark any Kalma, Namaz step, Janaza dua, Surah, or daily supplication for rapid offline reference.
        </p>
      </header>

      {favorites.length === 0 ? (
        <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-10 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
            No favorites saved yet
          </h2>
          <p className="text-sm text-[#566C62] dark:text-[#A4BCAE] mt-2 max-w-md mx-auto">
            Tap the bookmark icon on any Kalma, Namaz step, dua, or Surah to keep it here for quick reading.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('kalmas')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F4C3A] text-white dark:bg-[#D4B263] dark:text-[#082119] text-sm font-medium cursor-pointer"
          >
            Browse Six Kalmas
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {favorites.map((fav) => (
            <div
              key={fav.id}
              className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263]">
                  {fav.subtitle}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mt-0.5">
                  {fav.title}
                </h2>
                <p dir="rtl" lang="ar" className="font-arabic-script text-xl text-[#0F4C3A] dark:text-[#E8CF8B] mt-2 line-clamp-1">
                  {fav.arabicPreview}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate(routeForKind(fav.kind))}
                  className="px-4 py-2 rounded-lg bg-[#F3EFE4] dark:bg-[#143E30] text-sm font-medium text-[#163026] dark:text-[#E6EFEA] cursor-pointer"
                >
                  Open
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveFavorite(fav.id)}
                  aria-label="Remove favorite"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-[#E5DEC9] dark:border-[#215241] text-[#6B5A53] dark:text-[#C5B1A8] hover:bg-[#F8EFEA] dark:hover:bg-[#3A1E1B] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onReplayOnboarding: () => void;
  onNavigate: (route: RouteId) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onReplayOnboarding,
  onNavigate,
}) => {
  const toggleItem = (key: 'showArabic' | 'showUrdu' | 'showRomanUrdu' | 'showEnglish', label: string, desc: string) => (
    <label className="flex items-center justify-between gap-4 py-3.5 border-b border-[#EFEADF] dark:border-[#193F32] last:border-b-0 cursor-pointer">
      <div>
        <p className="text-sm font-medium text-[#142A21] dark:text-[#F5F0E6]">{label}</p>
        <p className="text-xs text-[#60756B] dark:text-[#98B2A5] mt-0.5">{desc}</p>
      </div>
      <input
        type="checkbox"
        checked={settings[key]}
        onChange={(e) => onUpdateSettings({ [key]: e.target.checked })}
        className="w-5 h-5 accent-[#0F4C3A] dark:accent-[#D4B263] cursor-pointer shrink-0"
      />
    </label>
  );

  return (
    <div className="space-y-8 pb-8">
      <header className="border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
          Preferences · Privacy · Religious Verification
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
          Settings & Verification
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance & Theme */}
        <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
            Appearance & Reading
          </h2>

          <div className="flex items-center gap-2 p-1 bg-[#EFE9DA] dark:bg-[#08221A] rounded-xl w-fit">
            <button
              type="button"
              onClick={() => onUpdateSettings({ darkMode: false })}
              className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-2 cursor-pointer ${
                !settings.darkMode ? 'bg-white text-[#12261E] shadow-sm' : 'text-[#A4BCAE]'
              }`}
            >
              <Sun className="w-4 h-4" />
              Light Cream
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ darkMode: true })}
              className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-2 cursor-pointer ${
                settings.darkMode ? 'bg-[#194B3B] text-[#F7F1E3]' : 'text-[#50665C]'
              }`}
            >
              <Moon className="w-4 h-4" />
              Dark Emerald
            </button>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-medium text-[#1D352B] dark:text-[#E6EFEA]">Arabic Font Scale</span>
                <span className="tabular-nums text-[#64786F] dark:text-[#98B2A5]">{Math.round(settings.arabicScale * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.85}
                max={1.45}
                step={0.05}
                value={settings.arabicScale}
                onChange={(e) => onUpdateSettings({ arabicScale: parseFloat(e.target.value) })}
                className="w-full accent-[#0F4C3A] dark:accent-[#D4B263]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-medium text-[#1D352B] dark:text-[#E6EFEA]">Translation Font Scale</span>
                <span className="tabular-nums text-[#64786F] dark:text-[#98B2A5]">{Math.round(settings.bodyScale * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.9}
                max={1.25}
                step={0.05}
                value={settings.bodyScale}
                onChange={(e) => onUpdateSettings({ bodyScale: parseFloat(e.target.value) })}
                className="w-full accent-[#0F4C3A] dark:accent-[#D4B263]"
              />
            </div>
          </div>
        </section>

        {/* Language & Script Visibility */}
        <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6">
          <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-3">
            Script & Translation Display
          </h2>
          <div>
            {toggleItem('showArabic', 'Arabic Script (RTL)', 'Vocalized Quranic & prophetic Arabic script')}
            {toggleItem('showUrdu', 'Urdu Translation (RTL)', 'Nastaliq Urdu rendering beneath Arabic text')}
            {toggleItem('showRomanUrdu', 'Roman Urdu Pronunciation', 'Transliteration for learners reading Latin script')}
            {toggleItem('showEnglish', 'English Translation', 'Clear contemporary English translation')}
          </div>
        </section>

        {/* Religious Content Verification Checklist */}
        <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 lg:col-span-2">
          <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-1">
            Religious Content Verification Checklist
          </h2>
          <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mb-5">
            Transparency report for scholarly review prior to publishing to Google Play Console.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5DEC9] dark:border-[#1E4A3B] text-xs text-[#64786F] dark:text-[#98B2A5]">
                <tr>
                  <th className="py-2.5 pr-4 font-medium">Section</th>
                  <th className="py-2.5 pr-4 font-medium">Current Verification</th>
                  <th className="py-2.5 font-medium">Scholarly Review Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEADF] dark:divide-[#193F32]">
                {SCHOLARLY_VERIFICATION_CHECKLIST.map((row) => (
                  <tr key={row.item}>
                    <td className="py-3.5 pr-4 font-medium text-[#142A21] dark:text-[#F5F0E6] whitespace-nowrap">
                      {row.item}
                    </td>
                    <td className="py-3.5 pr-4 text-[#2D4239] dark:text-[#D2DFD8]">{row.status}</td>
                    <td className="py-3.5 text-[#69521B] dark:text-[#E4C77B]">{row.reviewNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Privacy Policy & About */}
        <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
            Privacy Policy
          </h2>
          <p className="text-sm text-[#3F554B] dark:text-[#C5D5CE] leading-relaxed">
            This interactive application runs entirely on your device. Preferences, Favorites, and Tasbeeh counts are stored solely in local browser storage (and Jetpack DataStore in the Android Studio project). There are no accounts, no ads, no analytics trackers, and zero remote API calls for religious content.
          </p>
        </section>

        <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
              About Complete Namaz
            </h2>
            <p className="text-sm text-[#3F554B] dark:text-[#C5D5CE] mt-2 leading-relaxed">
              Package ID: <span className="font-mono text-xs">com.completenamaz.islamicguide</span> · Version 1.0.0 · Target Android API 35 (Min API 26, Android 8.0) · Zero Manifest Permissions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onReplayOnboarding}
              className="px-4 py-2 rounded-xl bg-[#F3EFE4] dark:bg-[#143E30] text-sm font-medium text-[#163026] dark:text-[#E6EFEA] cursor-pointer"
            >
              View Welcome Screen
            </button>
            <button
              type="button"
              onClick={() => onNavigate('android-project')}
              className="px-4 py-2 rounded-xl bg-[#0F4C3A] text-white dark:bg-[#D4B263] dark:text-[#082119] text-sm font-medium cursor-pointer"
            >
              Open Android Project Hub
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
