import React from 'react';
import { ArrowRight } from 'lucide-react';
import { APP_ICON_IMAGE } from '../data/namazData';

interface OnboardingOverlayProps {
  onStart: () => void;
}

export const OnboardingOverlay: React.FC<OnboardingOverlayProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-[#0B3D2E] text-[#F9F6EF] flex items-center justify-center p-6 islamic-lattice-light">
      <div className="max-w-xl w-full text-center space-y-8 py-8">
        <div className="w-24 h-24 rounded-3xl overflow-hidden mx-auto border border-[#D4B263]/40 shadow-lg bg-[#082B20]">
          <img
            src={APP_ICON_IMAGE}
            alt="Complete Namaz emblem"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-3">
          <p dir="rtl" lang="ar" className="font-arabic-script text-3xl text-[#E8CF8B] leading-relaxed">
            السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهٗ
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Complete Namaz — Islamic Guide
          </h1>
          <p className="text-[15.5px] text-[#D7E4DD] leading-relaxed max-w-md mx-auto">
            Your calm, complete offline companion for daily prayer, the Six Kalmas, Namaz-e-Janaza, purification, supplications, and Zikr — built with zero ads, zero tracking, and zero permissions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs text-[#DCE7E1] pt-2">
          <div className="bg-[#0F4937]/80 border border-[#22624E] rounded-2xl p-4">
            <p className="font-semibold text-[#E8CF8B]">100% Offline</p>
            <p className="mt-1 leading-relaxed">Every prayer step, Kalma, and dua works seamlessly without internet.</p>
          </div>
          <div className="bg-[#0F4937]/80 border border-[#22624E] rounded-2xl p-4">
            <p className="font-semibold text-[#E8CF8B]">Four Languages</p>
            <p className="mt-1 leading-relaxed">Vocalized RTL Arabic paired with Urdu, Roman Urdu, and English.</p>
          </div>
          <div className="bg-[#0F4937]/80 border border-[#22624E] rounded-2xl p-4">
            <p className="font-semibold text-[#E8CF8B]">Zero Permissions</p>
            <p className="mt-1 leading-relaxed">No login, no advertisements, and no external data collection.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#D4B263] hover:bg-[#E1C177] text-[#082119] font-semibold text-sm transition-colors cursor-pointer"
        >
          Open Complete Namaz
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
