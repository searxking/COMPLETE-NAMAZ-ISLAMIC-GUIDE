import React, { useState } from 'react';
import { Bookmark, Check, Copy } from 'lucide-react';
import { AppSettings, FiqhRuling } from '../types';

interface ArabicCardProps {
  id: string;
  title: string;
  kicker?: string;
  ruling?: FiqhRuling;
  arabic: string;
  romanUrdu: string;
  urdu: string;
  english: string;
  explanation?: string;
  fiqhNote?: string;
  reference?: string;
  settings: AppSettings;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  children?: React.ReactNode;
}

export const ArabicCard: React.FC<ArabicCardProps> = ({
  title,
  kicker,
  ruling,
  arabic,
  romanUrdu,
  urdu,
  english,
  explanation,
  fiqhNote,
  reference,
  settings,
  isFavorite,
  onToggleFavorite,
  children,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const parts = [title, arabic, romanUrdu, urdu, english].filter(Boolean);
    navigator.clipboard?.writeText(parts.join('\n\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };

  return (
    <article className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 sm:p-7 transition-colors">
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFEADF] dark:border-[#193F32]">
        <div className="min-w-0">
          {(kicker || ruling) && (
            <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
              {[kicker, ruling ? `Ruling: ${ruling}` : null].filter(Boolean).join(' · ')}
            </p>
          )}
          <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#12261E] dark:text-[#F6F1E7] leading-snug">
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'Copied text' : 'Copy text'}
            title="Copy Arabic & translation"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#486357] dark:text-[#A9C2B6] hover:bg-[#F3EFE4] dark:hover:bg-[#174133] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#0F4C3A] dark:text-[#D4B263]" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            title={isFavorite ? 'Saved in Favorites' : 'Save to Favorites'}
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
              isFavorite
                ? 'text-[#B99135] dark:text-[#E1BF6F] bg-[#F6EFE0] dark:bg-[#1E4436]'
                : 'text-[#486357] dark:text-[#A9C2B6] hover:bg-[#F3EFE4] dark:hover:bg-[#174133]'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {children && <div className="mt-5">{children}</div>}

      <div className="mt-5 space-y-5">
        {settings.showArabic && (
          <div className="bg-[#FAF7F0] dark:bg-[#08221A] rounded-xl px-5 py-6 text-right border border-[#EFE9D8] dark:border-[#163A2E]">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-script text-[#0D382B] dark:text-[#F7F1E3]"
              style={{ fontSize: `${Math.round(28 * settings.arabicScale)}px` }}
            >
              {arabic}
            </p>
          </div>
        )}

        {settings.showRomanUrdu && (
          <div>
            <p className="text-xs font-medium text-[#6B7A72] dark:text-[#98B2A5] mb-1">
              Roman Urdu Pronunciation
            </p>
            <p
              className="text-[#1F352C] dark:text-[#E6EFEA] leading-relaxed"
              style={{ fontSize: `${Math.round(15 * settings.bodyScale)}px` }}
            >
              {romanUrdu}
            </p>
          </div>
        )}

        {settings.showUrdu && (
          <div className="text-right">
            <p className="text-xs font-medium text-[#6B7A72] dark:text-[#98B2A5] mb-1.5 text-right">
              Urdu Translation
            </p>
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu-script text-[#1B332A] dark:text-[#F0EAE0]"
              style={{ fontSize: `${Math.round(18 * settings.bodyScale)}px` }}
            >
              {urdu}
            </p>
          </div>
        )}

        {settings.showEnglish && (
          <div>
            <p className="text-xs font-medium text-[#6B7A72] dark:text-[#98B2A5] mb-1">
              English Translation
            </p>
            <p
              className="text-[#233830] dark:text-[#E2EAE6] leading-relaxed max-w-3xl"
              style={{ fontSize: `${Math.round(15.5 * settings.bodyScale)}px` }}
            >
              {english}
            </p>
          </div>
        )}
      </div>

      {(explanation || fiqhNote || reference) && (
        <div className="mt-6 pt-4 border-t border-[#EFEADF] dark:border-[#193F32] space-y-2.5 text-sm leading-relaxed">
          {explanation && (
            <p className="text-[#3E534A] dark:text-[#C5D5CE]">
              <span className="font-semibold text-[#163026] dark:text-[#F3ECE0]">Note: </span>
              {explanation}
            </p>
          )}
          {fiqhNote && (
            <p className="text-[#69521B] dark:text-[#E4C77B]">
              <span className="font-semibold">Jurisprudence: </span>
              {fiqhNote}
            </p>
          )}
          {reference && (
            <p className="text-xs text-[#6B7A72] dark:text-[#91AAA0]">
              Source: {reference}
            </p>
          )}
        </div>
      )}
    </article>
  );
};
