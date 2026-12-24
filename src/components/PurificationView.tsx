import React, { useState } from 'react';
import { AppSettings, PurificationStep } from '../types';
import { GHUSL_STEPS, TAYAMMUM_STEPS, WUZU_DUA, WUZU_STEPS } from '../data/purificationAndDuas';
import { ArabicCard } from './ArabicCard';

interface PurificationViewProps {
  settings: AppSettings;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string, kind: 'dua', title: string, subtitle: string, arabic: string) => void;
}

const StepList: React.FC<{ steps: PurificationStep[]; heading: string; note: string }> = ({
  steps,
  heading,
  note,
}) => (
  <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 sm:p-7 space-y-5">
    <div className="pb-4 border-b border-[#EFEADF] dark:border-[#193F32]">
      <h2 className="font-display text-3xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
        {heading}
      </h2>
      <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1">{note}</p>
    </div>
    <ol className="space-y-4">
      {steps.map((s) => (
        <li
          key={s.number}
          className="flex items-start gap-4 pb-4 border-b border-[#F2ECE0] dark:border-[#163A2E] last:border-b-0 last:pb-0"
        >
          <span className="w-8 h-8 rounded-lg bg-[#F2ECE0] dark:bg-[#143E30] text-[#0F4C3A] dark:text-[#D4B263] font-semibold text-sm flex items-center justify-center shrink-0 tabular-nums mt-0.5">
            {s.number}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263]">
              Ruling: {s.ruling}
            </p>
            <h3 className="text-base font-semibold text-[#142A21] dark:text-[#F5F0E6] mt-0.5">
              {s.title}
            </h3>
            <p className="text-sm text-[#2A3F36] dark:text-[#D6E2DC] mt-1 leading-relaxed">
              {s.instruction}
            </p>
            <p className="text-xs text-[#60756B] dark:text-[#98B2A5] mt-1 leading-relaxed">
              {s.detail}
            </p>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

export const PurificationView: React.FC<PurificationViewProps> = ({
  settings,
  favoriteIds,
  onToggleFavorite,
}) => {
  const [tab, setTab] = useState<'wuzu' | 'ghusl' | 'tayammum'>('wuzu');

  return (
    <div className="space-y-8 pb-8">
      <header className="border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
          Taharah · Prerequisite for Prayer
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
          Wuzu, Ghusl & Tayammum
        </h1>
        <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1.5 max-w-2xl">
          Complete purification methods distinguishing obligatory (Farz) acts from Sunnah steps according to the Hanafi school.
        </p>
      </header>

      <div className="flex items-center gap-1.5 p-1 bg-[#EFE9DA] dark:bg-[#0E3126] rounded-xl w-fit">
        {[
          { id: 'wuzu' as const, label: 'Wuzu (Ablution)' },
          { id: 'ghusl' as const, label: 'Ghusl (Full Bath)' },
          { id: 'tayammum' as const, label: 'Tayammum (Dry)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === t.id
                ? 'bg-[#0F4C3A] text-white dark:bg-[#D4B263] dark:text-[#082119]'
                : 'text-[#425B50] dark:text-[#B4C9BE]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'wuzu' && (
        <div className="space-y-6">
          <StepList
            steps={WUZU_STEPS}
            heading="Complete Method of Wuzu"
            note="Four Farz acts in Hanafi Wuzu: washing the face, washing both arms including elbows, wiping one-quarter of the head, and washing both feet including ankles."
          />
          <ArabicCard
            id={WUZU_DUA.id}
            kicker="After Completing Wuzu"
            title={WUZU_DUA.title}
            arabic={WUZU_DUA.arabic}
            romanUrdu={WUZU_DUA.romanUrdu}
            urdu={WUZU_DUA.urdu}
            english={WUZU_DUA.english}
            reference={WUZU_DUA.reference}
            settings={settings}
            isFavorite={favoriteIds.has(WUZU_DUA.id)}
            onToggleFavorite={() =>
              onToggleFavorite(WUZU_DUA.id, 'dua', WUZU_DUA.title, 'Purification Dua', WUZU_DUA.arabic)
            }
          />
        </div>
      )}

      {tab === 'ghusl' && (
        <StepList
          steps={GHUSL_STEPS}
          heading="Complete Method of Ghusl"
          note="Three Farz acts in Hanafi Ghusl: rinsing the mouth thoroughly, cleaning inside the nose, and ensuring water reaches every hair and part of the body."
        />
      )}

      {tab === 'tayammum' && (
        <StepList
          steps={TAYAMMUM_STEPS}
          heading="Complete Method of Tayammum"
          note="Permitted only when clean water is unavailable or using water would cause medical harm."
        />
      )}
    </div>
  );
};
