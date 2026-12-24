import React, { useState } from 'react';
import { RotateCcw, Undo2 } from 'lucide-react';
import { TASBEEH_PRESETS } from '../data/purificationAndDuas';

interface TasbeehViewProps {
  count: number;
  totalLifetime: number;
  target: number;
  presetId: string;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
  onSelectPreset: (presetId: string, defaultTarget: number) => void;
  onChangeTarget: (target: number) => void;
}

export const TasbeehView: React.FC<TasbeehViewProps> = ({
  count,
  totalLifetime,
  target,
  presetId,
  onIncrement,
  onDecrement,
  onReset,
  onSelectPreset,
  onChangeTarget,
}) => {
  const [pressed, setPressed] = useState(false);

  const activePreset = TASBEEH_PRESETS.find((p) => p.id === presetId) ?? TASBEEH_PRESETS[0];
  const progress = Math.min(1, target > 0 ? (count % target === 0 && count > 0 ? 1 : (count % target) / target) : 0);
  const completedRounds = target > 0 ? Math.floor(count / target) : 0;

  const radius = 112;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  const handleTap = () => {
    setPressed(true);
    onIncrement();
    setTimeout(() => setPressed(false), 120);
  };

  return (
    <div className="space-y-8 pb-8">
      <header className="border-b border-[#E3DBC7] dark:border-[#1B4537] pb-6">
        <p className="text-xs font-medium text-[#7A6329] dark:text-[#D4B263] mb-1.5">
          100% Offline · Saved Automatically on Device
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#12261E] dark:text-[#F6F1E7]">
          Tasbeeh & Zikr Counter
        </h1>
        <p className="text-sm text-[#546A60] dark:text-[#A6BEB2] mt-1.5 max-w-2xl">
          Tap calmly to count your remembrance. Your count, selected phrase, target, and lifetime total are persisted locally without any internet connection.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Counter Stage */}
        <section className="lg:col-span-7 bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-3xl p-7 sm:p-10 flex flex-col items-center text-center">
          <p dir="rtl" lang="ar" className="font-arabic-script text-4xl sm:text-5xl text-[#0F4C3A] dark:text-[#E8CF8B] leading-relaxed">
            {activePreset.arabic}
          </p>
          <p className="mt-2 text-base font-medium text-[#1F352C] dark:text-[#EAF1ED]">
            {activePreset.romanUrdu}
          </p>
          <p className="mt-1 text-sm text-[#5B7066] dark:text-[#A4BCAE]">
            {activePreset.english}
          </p>
          <p dir="rtl" lang="ur" className="font-urdu-script text-sm text-[#4F655B] dark:text-[#B4C9BE] mt-1">
            {activePreset.urdu}
          </p>

          {/* Interactive Radial Counter Button */}
          <button
            type="button"
            onClick={handleTap}
            aria-label="Increment Tasbeeh counter"
            className={`relative mt-8 w-64 h-64 rounded-full flex items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B99135] ${
              pressed ? 'scale-[0.96]' : 'scale-100 hover:scale-[1.01]'
            }`}
          >
            <svg className="absolute inset-0 -rotate-90 w-64 h-64" viewBox="0 0 256 256" aria-hidden="true">
              <circle
                cx="128"
                cy="128"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                className="text-[#EEE8DA] dark:text-[#163D30]"
              />
              <circle
                cx="128"
                cy="128"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                className="text-[#0F4C3A] dark:text-[#D4B263] transition-[stroke-dashoffset] duration-150"
              />
            </svg>
            <div className="w-48 h-48 rounded-full bg-[#0B3D2E] dark:bg-[#134234] border border-[#C9A24B]/30 flex flex-col items-center justify-center text-white shadow-sm">
              <span className="text-5xl font-semibold tabular-nums tracking-tight">
                {count}
              </span>
              <span className="text-xs text-[#E5C97F] mt-1.5 tabular-nums">
                Target {target} · Tap to count
              </span>
            </div>
          </button>

          {/* Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onDecrement}
              disabled={count === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F3EFE4] dark:bg-[#143E30] text-sm font-medium text-[#1D352B] dark:text-[#E6EFEA] disabled:opacity-40 cursor-pointer"
            >
              <Undo2 className="w-4 h-4" />
              Undo
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DFD7C2] dark:border-[#215241] text-sm font-medium text-[#4A6156] dark:text-[#B9CEC3] hover:bg-[#F7F3EA] dark:hover:bg-[#143E30] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Session
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-[#EFEADF] dark:border-[#193F32] w-full flex items-center justify-center gap-8 text-sm text-[#4F655B] dark:text-[#A4BCAE] tabular-nums">
            <span>Completed rounds: <strong className="text-[#142A21] dark:text-[#F5F0E6]">{completedRounds}</strong></span>
            <span>Lifetime zikr: <strong className="text-[#142A21] dark:text-[#F5F0E6]">{totalLifetime}</strong></span>
          </div>
        </section>

        {/* Presets & Target */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6">
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-4">
              Select Zikr Phrase
            </h2>
            <div className="space-y-2">
              {TASBEEH_PRESETS.map((preset) => {
                const selected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectPreset(preset.id, preset.defaultTarget)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      selected
                        ? 'bg-[#0F4C3A] text-white border-[#0F4C3A] dark:bg-[#D4B263] dark:text-[#082119] dark:border-[#D4B263]'
                        : 'bg-[#FAF7F0] dark:bg-[#08221A] border-[#ECE5D2] dark:border-[#183C30] text-[#1D352B] dark:text-[#E6EFEA] hover:border-[#B99135]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{preset.title}</p>
                      <p className={`text-xs mt-0.5 tabular-nums ${selected ? 'opacity-90' : 'text-[#64786F] dark:text-[#98B2A5]'}`}>
                        Default target: {preset.defaultTarget}
                      </p>
                    </div>
                    <span dir="rtl" lang="ar" className="font-arabic-script text-xl leading-none">
                      {preset.arabic}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0D2D23] border border-[#E5DEC9] dark:border-[#1E4A3B] rounded-2xl p-6">
            <h2 className="font-display text-2xl font-semibold text-[#12261E] dark:text-[#F6F1E7] mb-3">
              Cycle Target
            </h2>
            <div className="flex flex-wrap gap-2">
              {[33, 34, 99, 100, 313, 1000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => onChangeTarget(val)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium tabular-nums border transition-colors cursor-pointer ${
                    target === val
                      ? 'bg-[#0F4C3A] text-white border-[#0F4C3A] dark:bg-[#D4B263] dark:text-[#082119] dark:border-[#D4B263]'
                      : 'bg-[#FAF7F0] dark:bg-[#08221A] border-[#E4DCC7] dark:border-[#1B4537] text-[#233830] dark:text-[#E0EAE4]'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
            {activePreset.reference && (
              <p className="mt-4 text-xs text-[#6B7A72] dark:text-[#91AAA0]">
                Source: {activePreset.reference}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
