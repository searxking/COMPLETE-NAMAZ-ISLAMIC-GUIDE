import React from 'react';
import { AppSettings } from '../types';
import { JANAZA_OVERVIEW, JANAZA_STEPS } from '../data/kalmasAndJanaza';
import { ArabicCard } from './ArabicCard';

interface JanazaViewProps {
  settings: AppSettings;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string, kind: 'janaza', title: string, subtitle: string, arabic: string) => void;
}

export const JanazaView: React.FC<JanazaViewProps> = ({
  settings,
  favoriteIds,
  onToggleFavorite,
}) => {
  return (
    <div className="space-y-8 pb-8">
      <header className="border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
          {JANAZA_OVERVIEW.school} · {JANAZA_OVERVIEW.ruling}
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
          Namaz-e-Janaza (Funeral Prayer)
        </h1>
        <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-2 max-w-3xl leading-relaxed">
          {JANAZA_OVERVIEW.note}
        </p>
      </header>

      {/* 4-Takbeer Visual Sequence Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { step: 'Takbeer 1', title: 'Sana', note: 'Raise hands to ears (Hanafi), fold below navel, recite Sana with Jalla Thana’uka.' },
          { step: 'Takbeer 2', title: 'Durood-e-Ibrahimi', note: 'Do NOT raise hands (Hanafi); recite complete Durood-e-Ibrahimi.' },
          { step: 'Takbeer 3', title: 'Dua for Deceased', note: 'Do NOT raise hands; recite Adult, Minor Boy, or Minor Girl dua.' },
          { step: 'Takbeer 4', title: 'Final Salam', note: 'Say Allahu Akbar, pause briefly, turn right then left with Salam.' },
        ].map((item) => (
          <div
            key={item.step}
            className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-5"
          >
            <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263]">{item.step}</p>
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mt-1">
              {item.title}
            </h2>
            <p className="text-xs text-[#4C6258] dark:text-[#ABC0B5] mt-2 leading-relaxed">
              {item.note}
            </p>
          </div>
        ))}
      </div>

      {/* Detailed Step Cards */}
      <div className="space-y-6">
        {JANAZA_STEPS.map((step) => (
          <ArabicCard
            key={step.id}
            id={step.id}
            kicker={step.category}
            ruling={step.ruling}
            title={step.title}
            arabic={step.arabic}
            romanUrdu={step.romanUrdu}
            urdu={step.urdu}
            english={step.english}
            explanation={step.explanation}
            fiqhNote={step.fiqhNote}
            reference={step.reference}
            settings={settings}
            isFavorite={favoriteIds.has(step.id)}
            onToggleFavorite={() =>
              onToggleFavorite(step.id, 'janaza', step.title, 'Namaz-e-Janaza', step.arabic)
            }
          />
        ))}
      </div>
    </div>
  );
};
