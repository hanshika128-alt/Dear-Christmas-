import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { GALLERY_PRESETS } from '../data/presets';
import { ChristmasGift, GalleryPreset, PageRoute } from '../types/gift';
import { BouquetPreview } from './BouquetPreview';
import { EnvelopePreview } from './EnvelopePreview';
import { LetterPreview } from './LetterPreview';

interface GalleryViewProps {
  currentGift: ChristmasGift;
  onApplyPreset: (preset: GalleryPreset) => void;
  onNavigate: (route: PageRoute) => void;
}

type GalleryFilter = 'all' | 'complete' | 'letter' | 'bouquet' | 'envelope';

export const GalleryView: React.FC<GalleryViewProps> = ({
  currentGift,
  onApplyPreset,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [appliedId, setAppliedId] = useState<string | null>(null);

  const filtered =
    filter === 'all'
      ? GALLERY_PRESETS
      : GALLERY_PRESETS.filter((p) => p.category === filter);

  const handleSelect = (preset: GalleryPreset) => {
    onApplyPreset(preset);
    setAppliedId(preset.id);

    if (preset.category === 'letter') onNavigate('letter');
    else if (preset.category === 'bouquet') onNavigate('bouquet');
    else if (preset.category === 'envelope') onNavigate('envelope');
    else onNavigate('gift');
  };

  const tabs: { id: GalleryFilter; label: string }[] = [
    { id: 'all', label: 'All Designs' },
    { id: 'complete', label: 'Complete Gifts' },
    { id: 'letter', label: 'Letters' },
    { id: 'bouquet', label: 'Bouquets' },
    { id: 'envelope', label: 'Envelopes' },
  ];

  return (
    <div className="animate-view-enter mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#D4AF6A] uppercase">
            Curated Holiday Designs
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Gallery of Christmas Creations
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#E8D7B9]/80">
            Select any ready-made letter, bouquet, envelope, or complete holiday combination to load it straight into your studio and make it yours.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#160406] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-[#7A121C] text-[#FAF4E8]'
                  : 'text-[#E8D7B9]/75 hover:text-[#FAF4E8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((preset) => {
          const isApplied = appliedId === preset.id;
          return (
            <div
              key={preset.id}
              className="flex flex-col justify-between rounded-2xl border border-[#D4AF6A]/25 bg-[#24070B] p-5 transition-all duration-200 hover:border-[#D4AF6A]/65"
            >
              <div>
                {/* Live Preview Window */}
                <div className="mb-4 flex min-h-[220px] items-center justify-center rounded-xl bg-[#160406] p-3.5">
                  {preset.category === 'complete' && (
                    <div className="grid w-full grid-cols-2 items-center gap-3">
                      <LetterPreview
                        letter={{ ...currentGift.letter, ...(preset.letter ?? {}) }}
                        compact
                      />
                      <BouquetPreview
                        bouquet={{ ...currentGift.bouquet, ...(preset.bouquet ?? {}) }}
                        compact
                      />
                    </div>
                  )}
                  {preset.category === 'letter' && (
                    <div className="w-full max-w-[240px]">
                      <LetterPreview
                        letter={{ ...currentGift.letter, ...(preset.letter ?? {}) }}
                        compact
                      />
                    </div>
                  )}
                  {preset.category === 'bouquet' && (
                    <BouquetPreview
                      bouquet={{ ...currentGift.bouquet, ...(preset.bouquet ?? {}) }}
                      compact
                    />
                  )}
                  {preset.category === 'envelope' && (
                    <EnvelopePreview
                      envelope={{ ...currentGift.envelope, ...(preset.envelope ?? {}) }}
                      side="back"
                      compact
                    />
                  )}
                </div>

                {/* Unboxed clean metadata */}
                <div className="flex items-center gap-2 text-xs text-[#E8C988]/80">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="capitalize">
                    {preset.category === 'complete' ? 'Complete Gift' : `${preset.category} Design`}
                  </span>
                </div>

                <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#FAF4E8]">
                  {preset.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#E8D7B9]/75">
                  {preset.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSelect(preset)}
                className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF6A]/50 bg-[#7A121C] px-4 py-2.5 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#931824]"
              >
                {isApplied ? (
                  <>
                    <Check className="h-4 w-4 text-[#EDD399]" />
                    <span>Loaded in Studio</span>
                  </>
                ) : (
                  <>
                    <span>Use & Customise</span>
                    <ArrowRight className="h-4 w-4 text-[#EDD399]" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
