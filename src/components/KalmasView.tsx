import React from 'react';
import { AppSettings } from '../types';
import { SIX_KALMAS } from '../data/kalmasAndJanaza';
import { ArabicCard } from './ArabicCard';

interface KalmasViewProps {
  settings: AppSettings;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string, kind: 'kalma', title: string, subtitle: string, arabic: string) => void;
}

export const KalmasView: React.FC<KalmasViewProps> = ({
  settings,
  favoriteIds,
  onToggleFavorite,
}) => {
  return (
    <div className="space-y-8 pb-8">
      <header className="border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
          RTL Arabic Script · Urdu · Roman Urdu · English
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
          Complete Six Kalmas
        </h1>
        <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1.5 max-w-2xl">
          All six Kalmas with clear vocalization, translation, pronunciation, and transparent source notes distinguishing prophetic texts from traditional curriculum compilations.
        </p>
      </header>

      <div className="space-y-6">
        {SIX_KALMAS.map((kalma) => (
          <ArabicCard
            key={kalma.id}
            id={kalma.id}
            kicker={kalma.category}
            title={kalma.title}
            arabic={kalma.arabic}
            romanUrdu={kalma.romanUrdu}
            urdu={kalma.urdu}
            english={kalma.english}
            explanation={kalma.explanation}
            reference={kalma.reference}
            settings={settings}
            isFavorite={favoriteIds.has(kalma.id)}
            onToggleFavorite={() =>
              onToggleFavorite(kalma.id, 'kalma', kalma.title, 'Six Kalmas', kalma.arabic)
            }
          />
        ))}
      </div>
    </div>
  );
};
