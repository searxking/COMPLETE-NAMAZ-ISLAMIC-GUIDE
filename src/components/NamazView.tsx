import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { AppSettings } from '../types';
import {
  FIVE_DAILY_PRAYERS,
  NAMAZ_CONDITIONS_AND_RULES,
  NAMAZ_STEPS,
  POSTURE_IMAGES,
  RAKAT_SEQUENCES,
  SPECIAL_PRAYERS,
} from '../data/namazData';
import { ArabicCard } from './ArabicCard';

interface NamazViewProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string, kind: 'step', title: string, subtitle: string, arabic: string) => void;
}

type NamazTab = 'steps' | 'daily' | 'rakats' | 'special' | 'rules';

export const NamazView: React.FC<NamazViewProps> = ({
  settings,
  onUpdateSettings,
  favoriteIds,
  onToggleFavorite,
}) => {
  const [tab, setTab] = useState<NamazTab>('steps');
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedRakat, setSelectedRakat] = useState<'2-rakat' | '3-rakat' | '4-rakat'>('2-rakat');

  const currentStep = NAMAZ_STEPS[stepIndex];
  const currentSequence = RAKAT_SEQUENCES.find((r) => r.id === selectedRakat) ?? RAKAT_SEQUENCES[0];

  const tabs: { id: NamazTab; label: string }[] = [
    { id: 'steps', label: 'Step-by-Step' },
    { id: 'daily', label: '5 Daily Prayers' },
    { id: 'rakats', label: '2 / 3 / 4 Rakats' },
    { id: 'special', label: 'Special Prayers' },
    { id: 'rules', label: 'Rules & Conditions' },
  ];

  return (
    <div className="space-y-8 pb-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <div>
          <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
            Primary methodology: Hanafi · School differences noted
          </p>
          <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
            Complete Namaz Guide
          </h1>
          <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1.5 max-w-2xl">
            Step-by-step instructions from Takbeer-e-Tahreema to Salam with posture illustrations, ruling labels (Farz, Wajib, Sunnah), and separate guidance for men and women.
          </p>
        </div>

        {/* Men / Women Guidance Toggle */}
        <div className="flex items-center gap-1 p-1 bg-[#EFE9DA] dark:bg-[#0E3126] rounded-xl shrink-0 self-start md:self-auto">
          <button
            type="button"
            onClick={() => onUpdateSettings({ genderView: 'men' })}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              settings.genderView === 'men'
                ? 'bg-white dark:bg-[#194B3B] text-[#112A20] dark:text-[#F7F1E3] shadow-sm'
                : 'text-[#50665C] dark:text-[#A4BCAE]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Men’s Guide
          </button>
          <button
            type="button"
            onClick={() => onUpdateSettings({ genderView: 'women' })}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              settings.genderView === 'women'
                ? 'bg-white dark:bg-[#194B3B] text-[#112A20] dark:text-[#F7F1E3] shadow-sm'
                : 'text-[#50665C] dark:text-[#A4BCAE]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Women’s Guide
          </button>
        </div>
      </header>

      {/* Section Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-[#EFE9DA] dark:bg-[#0E3126] rounded-xl overflow-x-auto max-w-full">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === t.id
                ? 'bg-[#0F4C3A] text-white dark:bg-[#D4B263] dark:text-[#082119]'
                : 'text-[#425B50] dark:text-[#B4C9BE] hover:bg-white/60 dark:hover:bg-[#143F31]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: STEP-BY-STEP WALKTHROUGH */}
      {tab === 'steps' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Index Sidebar */}
          <aside className="lg:col-span-4 bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-4">
            <p className="text-xs font-medium text-[#64786F] dark:text-[#98B2A5] px-2 pb-3 border-b border-[#EFEADF] dark:border-[#193F32]">
              Prayer Sequence · 13 Steps
            </p>
            <div className="mt-2 space-y-1 max-h-[600px] overflow-y-auto pr-1">
              {NAMAZ_STEPS.map((step, idx) => {
                const active = idx === stepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      active
                        ? 'bg-[#0F4C3A] text-white dark:bg-[#D4B263] dark:text-[#082119]'
                        : 'text-[#233830] dark:text-[#DCE6E0] hover:bg-[#F5F1E8] dark:hover:bg-[#133D30]'
                    }`}
                  >
                    <span className="text-sm font-medium truncate">
                      <span className="tabular-nums opacity-75 mr-2">{step.stepNumber}.</span>
                      {step.title}
                    </span>
                    <span className={`text-[11px] shrink-0 ${active ? 'opacity-90' : 'text-[#7A6329] dark:text-[#D4B263]'}`}>
                      {step.ruling}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Step Detail */}
          <div className="lg:col-span-8 space-y-5">
            <ArabicCard
              id={currentStep.id}
              kicker={`Step ${currentStep.stepNumber} of ${NAMAZ_STEPS.length} · ${currentStep.posture}`}
              ruling={currentStep.ruling}
              title={currentStep.title}
              arabic={currentStep.arabic}
              romanUrdu={currentStep.romanUrdu}
              urdu={currentStep.urdu}
              english={currentStep.english}
              explanation={currentStep.explanation}
              fiqhNote={currentStep.schoolComparison}
              reference={currentStep.reference}
              settings={settings}
              isFavorite={favoriteIds.has(currentStep.id)}
              onToggleFavorite={() =>
                onToggleFavorite(currentStep.id, 'step', currentStep.title, currentStep.posture, currentStep.arabic)
              }
            >
              {/* Illustration & Posture Notes */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch bg-[#FAF7F0] dark:bg-[#08221A] rounded-xl p-4 border border-[#ECE5D2] dark:border-[#183C30]">
                {currentStep.illustrationKey && (
                  <div className="md:col-span-5 rounded-lg overflow-hidden bg-[#F7F3EA] border border-[#E6DEC8] dark:border-[#245243]">
                    <img
                      src={POSTURE_IMAGES[currentStep.illustrationKey]}
                      alt={`${currentStep.posture} illustration`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover aspect-[4/3]"
                    />
                  </div>
                )}
                <div className={`${currentStep.illustrationKey ? 'md:col-span-7' : 'md:col-span-12'} flex flex-col justify-between gap-4`}>
                  <div>
                    <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1">
                      When to recite
                    </p>
                    <p className="text-sm text-[#243B32] dark:text-[#E2EAE6] leading-relaxed">
                      {currentStep.whenRecited}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-3 border-t border-[#E6DEC8] dark:border-[#1B4537]">
                    <div className={settings.genderView === 'men' ? '' : 'opacity-70'}>
                      <p className="text-xs font-semibold text-[#0F4C3A] dark:text-[#D4B263]">
                        Men’s Posture Guidance {settings.genderView === 'men' ? '(Selected)' : ''}
                      </p>
                      <p className="text-sm text-[#2D4239] dark:text-[#D2DFD8] mt-1 leading-relaxed">
                        {currentStep.menInstruction}
                      </p>
                    </div>
                    <div className={settings.genderView === 'women' ? '' : 'opacity-70'}>
                      <p className="text-xs font-semibold text-[#0F4C3A] dark:text-[#D4B263]">
                        Women’s Posture Guidance {settings.genderView === 'women' ? '(Selected)' : ''}
                      </p>
                      <p className="text-sm text-[#2D4239] dark:text-[#D2DFD8] mt-1 leading-relaxed">
                        {currentStep.womenInstruction}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ArabicCard>

            {/* Step Pagination */}
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#0D2D23] border border-[#DFD7C2] dark:border-[#1E4A3B] text-sm font-medium text-[#163026] dark:text-[#F0EAE0] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F5F1E8] dark:hover:bg-[#133D30] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Step
              </button>
              <span className="text-sm tabular-nums text-[#596E64] dark:text-[#9DB7AA]">
                {stepIndex + 1} / {NAMAZ_STEPS.length}
              </span>
              <button
                type="button"
                disabled={stepIndex === NAMAZ_STEPS.length - 1}
                onClick={() => setStepIndex((i) => Math.min(NAMAZ_STEPS.length - 1, i + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F4C3A] hover:bg-[#16604A] text-white dark:bg-[#D4B263] dark:hover:bg-[#E0C278] dark:text-[#082119] text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Next Step
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FIVE DAILY PRAYERS */}
      {tab === 'daily' && (
        <div className="space-y-4">
          {FIVE_DAILY_PRAYERS.map((prayer) => (
            <div
              key={prayer.id}
              className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFEADF] dark:border-[#193F32]">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
                    {prayer.name}
                  </h2>
                  <p className="text-sm text-[#5C7167] dark:text-[#A4BCAE] mt-0.5">
                    {prayer.timeWindow}
                  </p>
                </div>
                <p dir="rtl" lang="ar" className="font-arabic-script text-3xl text-[#0F4C3A] dark:text-[#D4B263] leading-none">
                  {prayer.arabicName}
                </p>
              </div>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263]">Rakat Breakdown</p>
                  <p className="text-sm font-semibold text-[#163026] dark:text-[#F0EAE0] mt-1 tabular-nums">
                    {prayer.totalRakats} Rakats total
                  </p>
                  <p className="text-sm text-[#425A50] dark:text-[#BDD0C6] mt-1">{prayer.breakdown}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263]">Recitation Style</p>
                  <p className="text-sm text-[#2D4239] dark:text-[#D2DFD8] mt-1 leading-relaxed">
                    {prayer.recitationStyle}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263]">Summary</p>
                  <p className="text-sm text-[#2D4239] dark:text-[#D2DFD8] mt-1 leading-relaxed">
                    {prayer.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: 2 / 3 / 4 RAKAT SEQUENCES */}
      {tab === 'rakats' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            {RAKAT_SEQUENCES.map((seq) => (
              <button
                key={seq.id}
                type="button"
                onClick={() => setSelectedRakat(seq.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedRakat === seq.id
                    ? 'bg-[#0F4C3A] text-white border-[#0F4C3A] dark:bg-[#D4B263] dark:text-[#082119] dark:border-[#D4B263]'
                    : 'bg-white dark:bg-[#0D2D23] border-[#E3DBC7] dark:border-[#1E4A3B] text-[#283F36] dark:text-[#DCE6E0]'
                }`}
              >
                {seq.id === '2-rakat' ? '2 Rakat' : seq.id === '3-rakat' ? '3 Rakat' : '4 Rakat'}
              </button>
            ))}
          </div>

          <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
              {currentSequence.title}
            </h2>
            <p className="text-sm text-[#566C62] dark:text-[#A4BCAE] mt-1">
              Applies to: {currentSequence.examples}
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              {currentSequence.rakats.map((r) => (
                <div
                  key={r.number}
                  className="bg-[#FAF7F0] dark:bg-[#08221A] border border-[#ECE5D2] dark:border-[#183C30] rounded-xl p-5"
                >
                  <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263]">
                    Rakat {r.number}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mt-0.5">
                    {r.label}
                  </h3>
                  <ol className="mt-4 space-y-2 text-sm text-[#2A3F36] dark:text-[#D8E4DE] list-decimal list-inside">
                    {r.actions.map((action, i) => (
                      <li key={i} className="leading-relaxed">
                        {action}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-4 pt-3 border-t border-[#E6DEC8] dark:border-[#1B4537] text-xs space-y-1 text-[#50665C] dark:text-[#A4BCAE]">
                    <p><span className="font-semibold text-[#1D352B] dark:text-[#F0EAE0]">Recitation: </span>{r.surahRule}</p>
                    <p><span className="font-semibold text-[#1D352B] dark:text-[#F0EAE0]">After Sajdah: </span>{r.sittingRule}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SPECIAL PRAYERS */}
      {tab === 'special' && (
        <div className="space-y-6">
          {SPECIAL_PRAYERS.map((prayer) => (
            <section
              key={prayer.id}
              className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EFEADF] dark:border-[#193F32]">
                <div>
                  <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1">
                    {prayer.status} · {prayer.rakats} · {prayer.timing}
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
                    {prayer.name}
                  </h2>
                </div>
                <p dir="rtl" lang="ar" className="font-arabic-script text-2xl text-[#0F4C3A] dark:text-[#D4B263] leading-none">
                  {prayer.arabicName}
                </p>
              </div>
              <p className="text-[15px] text-[#2B4037] dark:text-[#D8E4DE] leading-relaxed">
                {prayer.summary}
              </p>
              <ol className="space-y-2 text-sm text-[#2D4239] dark:text-[#D2DFD8] list-decimal list-inside">
                {prayer.keySteps.map((s, idx) => (
                  <li key={idx} className="leading-relaxed">{s}</li>
                ))}
              </ol>

              {prayer.extraArabic && (
                <div className="bg-[#FAF7F0] dark:bg-[#08221A] border border-[#ECE5D2] dark:border-[#183C30] rounded-xl p-5 space-y-3">
                  <p className="text-xs font-semibold text-[#7A6329] dark:text-[#D4B263]">
                    {prayer.extraArabic.label}
                  </p>
                  {settings.showArabic && (
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic-script text-[#0D382B] dark:text-[#F7F1E3]"
                      style={{ fontSize: `${Math.round(25 * settings.arabicScale)}px` }}
                    >
                      {prayer.extraArabic.arabic}
                    </p>
                  )}
                  {settings.showRomanUrdu && (
                    <p className="text-sm text-[#253B32] dark:text-[#DCE6E0] leading-relaxed">
                      {prayer.extraArabic.romanUrdu}
                    </p>
                  )}
                  {settings.showUrdu && (
                    <p dir="rtl" lang="ur" className="font-urdu-script text-base text-[#1B332A] dark:text-[#EFE9DE]">
                      {prayer.extraArabic.urdu}
                    </p>
                  )}
                  {settings.showEnglish && (
                    <p className="text-sm text-[#2D4239] dark:text-[#D2DFD8] leading-relaxed">
                      {prayer.extraArabic.english}
                    </p>
                  )}
                  <p className="text-xs text-[#6B7A72] dark:text-[#91AAA0]">
                    Source: {prayer.extraArabic.reference}
                  </p>
                </div>
              )}

              <p className="text-xs text-[#69521B] dark:text-[#E4C77B] pt-2 border-t border-[#EFEADF] dark:border-[#193F32]">
                School comparison: {prayer.schoolNote}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 5: CONDITIONS & RULES */}
      {tab === 'rules' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6 lg:col-span-2">
            <h2 className="font-display text-3xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-4">
              Namaz ki Sharaait (Prerequisites)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NAMAZ_CONDITIONS_AND_RULES.sharaait.map((c, idx) => (
                <div key={idx} className="pb-3 border-b border-[#EFEADF] dark:border-[#193F32]">
                  <p className="text-sm font-semibold text-[#142A21] dark:text-[#F5F0E6]">
                    {idx + 1}. {c.title}
                  </p>
                  <p className="text-sm text-[#495F55] dark:text-[#B9CEC3] mt-1 leading-relaxed">
                    {c.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6">
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-3">
              Namaz ke Farz (Internal Pillars)
            </h2>
            <ol className="space-y-2.5 text-sm text-[#2D4239] dark:text-[#D2DFD8] list-decimal list-inside">
              {NAMAZ_CONDITIONS_AND_RULES.farz.map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ol>
          </section>

          <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6">
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-3">
              Namaz ke Wajibat (Hanafi)
            </h2>
            <ol className="space-y-2 text-sm text-[#2D4239] dark:text-[#D2DFD8] list-decimal list-inside">
              {NAMAZ_CONDITIONS_AND_RULES.wajibat.map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ol>
          </section>

          <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6">
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-3">
              Namaz ki Sunnatein
            </h2>
            <ul className="space-y-2 text-sm text-[#2D4239] dark:text-[#D2DFD8] list-disc list-inside">
              {NAMAZ_CONDITIONS_AND_RULES.sunnatein.map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </section>

          <section className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6">
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-3">
              Namaz ko Kharab Karne Wali Cheezen (Mufsidaat)
            </h2>
            <ul className="space-y-2 text-sm text-[#2D4239] dark:text-[#D2DFD8] list-disc list-inside">
              {NAMAZ_CONDITIONS_AND_RULES.mufsidaat.map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
};
