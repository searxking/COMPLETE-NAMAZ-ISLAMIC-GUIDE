import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CircleDot,
  Compass,
  Droplets,
  FileCode2,
  HeartHandshake,
  ScrollText,
  Settings,
  SunMoon,
} from 'lucide-react';
import { RouteId } from '../types';
import { APP_ICON_IMAGE, FIVE_DAILY_PRAYERS, HERO_COURTYARD_IMAGE } from '../data/namazData';

interface HomeViewProps {
  onNavigate: (route: RouteId) => void;
  favoritesCount: number;
  tasbeehCount: number;
}

const QUICK_SECTIONS: {
  id: RouteId;
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'namaz', title: 'Complete Namaz', subtitle: 'Five daily prayers, 2/3/4 rakat & special prayers', icon: Compass },
  { id: 'kalmas', title: 'Six Kalmas', subtitle: 'Vocalized Arabic, Urdu, Roman Urdu & English', icon: ScrollText },
  { id: 'janaza', title: 'Namaz-e-Janaza', subtitle: 'Hanafi 4-Takbeer funeral prayer & duas', icon: HeartHandshake },
  { id: 'purification', title: 'Wuzu & Ghusl', subtitle: 'Ablution, full bath, Tayammum & rules', icon: Droplets },
  { id: 'duas', title: 'Daily Duas & Surahs', subtitle: 'Ayat-ul-Kursi, Four Quls, Masnoon duas & glossary', icon: BookOpen },
  { id: 'tasbeeh', title: 'Tasbeeh Counter', subtitle: 'Offline Zikr counter saved on your device', icon: CircleDot },
  { id: 'favorites', title: 'Favorites', subtitle: 'Quick access to saved Kalmas, duas & steps', icon: Bookmark },
  { id: 'settings', title: 'Settings', subtitle: 'Fonts, translations, theme & review checklist', icon: Settings },
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  favoritesCount,
  tasbeehCount,
}) => {
  return (
    <div className="space-y-12 pb-8">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-[#0B3D2E] dark:bg-[#0B2D22] text-[#F9F6EF] rounded-3xl p-8 sm:p-10 lg:p-12 border border-[#175542] dark:border-[#1D4B3C]">
          <div>
            <div className="flex items-center gap-3.5 mb-7">
              <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-[#082B20] border border-[#C9A24B]/30">
                <img
                  src={APP_ICON_IMAGE}
                  alt="Complete Namaz emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-medium text-[#E5C97F] tracking-wide">
                Hanafi Primary · Offline Edition
              </p>
            </div>

            <p dir="rtl" lang="ar" className="font-arabic-script text-2xl sm:text-3xl text-[#E8CF8B] mb-3 text-right leading-relaxed">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>

            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-white [text-wrap:balance]">
              Complete Namaz — Islamic Guide
            </h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#DCE7E1] max-w-xl">
              Learn every step of daily prayer, the Six Kalmas, Namaz-e-Janaza, purification, and authentic daily supplications with clear Arabic, Urdu, Roman Urdu, and English guidance — entirely offline with zero permissions.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('namaz')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D4B263] hover:bg-[#DFC078] text-[#0C261D] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Prayer Guide
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('android-project')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#134D3B] hover:bg-[#1A604A] text-[#F5EFE2] font-medium text-sm border border-[#2C6C58] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileCode2 className="w-4 h-4" />
              Android Project
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[420px] bg-[#0B3D2E] border border-[#DFD7C2] dark:border-[#1E4A3B]">
          <img
            src={HERO_COURTYARD_IMAGE}
            alt="Serene classical Islamic mosque courtyard at golden dawn"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062119]/85 via-[#062119]/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-8 text-white">
            <p className="text-xs text-[#E8CF8B] mb-1.5">
              Zero ads · Zero tracking · Zero internet required
            </p>
            <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug max-w-md [text-wrap:balance]">
              Calm, accurate guidance designed for focused daily worship.
            </p>
          </div>
        </div>
      </section>

      {/* Full-width Daily Prayer Overview Strip */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
              Five Daily Prayers
            </h2>
            <p className="text-sm text-[#586D63] dark:text-[#A4BCAE] mt-1">
              Standard daily Rakat breakdown according to Hanafi jurisprudence
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('namaz')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F4C3A] dark:text-[#D4B263] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Full Guide
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FIVE_DAILY_PRAYERS.map((prayer) => (
            <button
              key={prayer.id}
              type="button"
              onClick={() => onNavigate('namaz')}
              className="text-left bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] hover:border-[#B99135] dark:hover:border-[#D4B263] rounded-2xl p-5 transition-colors cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] group-hover:text-[#0F4C3A] dark:group-hover:text-[#E8CF8B]">
                  {prayer.name}
                </span>
                <span dir="rtl" lang="ar" className="font-arabic-script text-xl text-[#0F4C3A] dark:text-[#D4B263] leading-none pt-1">
                  {prayer.arabicName}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium tabular-nums text-[#364D43] dark:text-[#D2DFD8]">
                {prayer.totalRakats} Rakats total
              </p>
              <p className="mt-1 text-xs text-[#64786F] dark:text-[#98B2A5] leading-relaxed">
                {prayer.breakdown}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Main Navigation Grid */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
              Essential Islamic Guides
            </h2>
            <p className="text-sm text-[#586D63] dark:text-[#A4BCAE] mt-1">
              Every chapter bundled locally for instant offline access
            </p>
          </div>
          <p className="text-xs text-[#64786F] dark:text-[#98B2A5] tabular-nums hidden sm:block">
            {favoritesCount} saved · {tasbeehCount} zikr count
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_SECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-left bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] hover:border-[#0F4C3A] dark:hover:border-[#D4B263] rounded-2xl p-6 transition-colors cursor-pointer flex flex-col justify-between min-h-[146px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#F3EFE4] dark:bg-[#143F31] text-[#0F4C3A] dark:text-[#D4B263] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#85968E] dark:text-[#6D8F80]" />
                </div>
                <div className="mt-5">
                  <h3 className="text-base font-semibold text-[#142A21] dark:text-[#F5F0E6]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5E7269] dark:text-[#9BB5A8] mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quiet Editorial Assurance Footer Strip */}
      <section className="bg-[#F2ECE0] dark:bg-[#0A261D] border border-[#E3DBC7] dark:border-[#1A4335] rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#11382C] text-[#9E7A26] dark:text-[#D4B263] flex items-center justify-center shrink-0 mt-0.5">
            <SunMoon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
              Religious Accuracy & Scholarly Review
            </h3>
            <p className="text-sm text-[#495F55] dark:text-[#B4C9BE] mt-1 max-w-2xl leading-relaxed">
              This app follows the Hanafi school as its primary methodology and notes key differences from other Sunni schools. Always have bundled religious text reviewed by a qualified Islamic scholar before public Google Play release.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="px-5 py-2.5 rounded-xl bg-[#0F4C3A] hover:bg-[#16604A] text-white dark:bg-[#D4B263] dark:hover:bg-[#E0C278] dark:text-[#082119] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          View Checklist
        </button>
      </section>
    </div>
  );
};
