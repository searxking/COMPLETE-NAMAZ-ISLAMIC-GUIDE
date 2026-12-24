import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AppSettings } from '../types';
import { AYAT_UL_KURSI, DAILY_DUAS, FOUR_QULS, ISLAMIC_GLOSSARY } from '../data/purificationAndDuas';
import { ArabicCard } from './ArabicCard';

interface DuasViewProps {
  settings: AppSettings;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string, kind: 'dua' | 'surah', title: string, subtitle: string, arabic: string) => void;
}

type DuasTab = 'duas' | 'ayat' | 'quls' | 'glossary';

export const DuasView: React.FC<DuasViewProps> = ({
  settings,
  favoriteIds,
  onToggleFavorite,
}) => {
  const [tab, setTab] = useState<DuasTab>('duas');
  const [query, setQuery] = useState('');

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ISLAMIC_GLOSSARY;
    return ISLAMIC_GLOSSARY.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.urdu.includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-8 pb-8">
      <header className="border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
          Quranic Verses · Masnoon Duas · Islamic Terms
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
          Daily Duas, Surahs & Glossary
        </h1>
        <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1.5 max-w-2xl">
          Authentic everyday supplications, Ayat-ul-Kursi, the Four Quls, and a searchable glossary of prayer terminology.
        </p>
      </header>

      <div className="flex items-center gap-1.5 p-1 bg-[#EFE9DA] dark:bg-[#0E3126] rounded-xl overflow-x-auto max-w-full">
        {[
          { id: 'duas' as const, label: 'Daily & Masnoon Duas' },
          { id: 'ayat' as const, label: 'Ayat-ul-Kursi' },
          { id: 'quls' as const, label: 'Four Quls' },
          { id: 'glossary' as const, label: 'Islamic Glossary' },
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

      {tab === 'duas' && (
        <div className="space-y-6">
          {DAILY_DUAS.map((dua) => (
            <ArabicCard
              key={dua.id}
              id={dua.id}
              kicker={dua.category}
              title={dua.title}
              arabic={dua.arabic}
              romanUrdu={dua.romanUrdu}
              urdu={dua.urdu}
              english={dua.english}
              explanation={dua.explanation}
              reference={dua.reference}
              settings={settings}
              isFavorite={favoriteIds.has(dua.id)}
              onToggleFavorite={() =>
                onToggleFavorite(dua.id, 'dua', dua.title, dua.category || 'Daily Duas', dua.arabic)
              }
            />
          ))}
        </div>
      )}

      {tab === 'ayat' && (
        <ArabicCard
          id={AYAT_UL_KURSI.id}
          kicker={AYAT_UL_KURSI.category}
          title={AYAT_UL_KURSI.title}
          arabic={AYAT_UL_KURSI.arabic}
          romanUrdu={AYAT_UL_KURSI.romanUrdu}
          urdu={AYAT_UL_KURSI.urdu}
          english={AYAT_UL_KURSI.english}
          explanation={AYAT_UL_KURSI.explanation}
          reference={AYAT_UL_KURSI.reference}
          settings={settings}
          isFavorite={favoriteIds.has(AYAT_UL_KURSI.id)}
          onToggleFavorite={() =>
            onToggleFavorite(
              AYAT_UL_KURSI.id,
              'surah',
              AYAT_UL_KURSI.title,
              'Surah Al-Baqarah 2:255',
              AYAT_UL_KURSI.arabic
            )
          }
        />
      )}

      {tab === 'quls' && (
        <div className="space-y-6">
          {FOUR_QULS.map((qul) => (
            <ArabicCard
              key={qul.id}
              id={qul.id}
              kicker={qul.category}
              title={qul.title}
              arabic={qul.arabic}
              romanUrdu={qul.romanUrdu}
              urdu={qul.urdu}
              english={qul.english}
              reference={qul.reference}
              settings={settings}
              isFavorite={favoriteIds.has(qul.id)}
              onToggleFavorite={() =>
                onToggleFavorite(qul.id, 'surah', qul.title, 'Four Quls', qul.arabic)
              }
            />
          ))}
        </div>
      )}

      {tab === 'glossary' && (
        <div className="space-y-5">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#6B7A72] dark:text-[#98B2A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Islamic terms (e.g., Ruku, Wajib, Sajdah)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#0D2D23] border border-[#E0D8C4] dark:border-[#1E4A3B] text-sm text-[#16241E] dark:text-[#F4EFE6] placeholder:text-[#7D8C84] focus:outline-none focus:border-[#0F4C3A] dark:focus:border-[#D4B263]"
            />
          </div>

          <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl divide-y divide-[#EFEADF] dark:divide-[#193F32]">
            {filteredGlossary.length === 0 ? (
              <p className="p-6 text-sm text-[#5E7269] dark:text-[#9DB7AA]">
                No glossary terms match “{query}”.
              </p>
            ) : (
              filteredGlossary.map((item) => (
                <div key={item.term} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="max-w-2xl">
                    <h3 className="text-base font-semibold text-[#142A21] dark:text-[#F5F0E6]">
                      {item.term}
                    </h3>
                    <p className="text-sm text-[#3F554B] dark:text-[#C5D5CE] mt-1 leading-relaxed">
                      {item.definition}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 text-right">
                    <span dir="rtl" lang="ar" className="font-arabic-script text-xl text-[#0F4C3A] dark:text-[#D4B263] leading-none">
                      {item.arabic}
                    </span>
                    <span dir="rtl" lang="ur" className="font-urdu-script text-sm text-[#566C62] dark:text-[#A4BCAE] leading-none">
                      {item.urdu}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
