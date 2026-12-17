import React, { useState } from 'react';
import { ArrowRight, Feather, Flower2, Mail, Send, Sparkles } from 'lucide-react';
import { GALLERY_PRESETS } from '../data/presets';
import { ChristmasGift, GalleryPreset, PageRoute } from '../types/gift';
import { BouquetPreview } from './BouquetPreview';
import { EnvelopePreview } from './EnvelopePreview';
import { LetterPreview } from './LetterPreview';

interface HomeViewProps {
  gift: ChristmasGift;
  onNavigate: (route: PageRoute) => void;
  onApplyPreset: (preset: GalleryPreset) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  gift,
  onNavigate,
  onApplyPreset,
}) => {
  const [heroPreviewMode, setHeroPreviewMode] = useState<'atelier' | 'live'>('atelier');
  const [imgError, setImgError] = useState(false);

  const pillars: {
    icon: React.ReactNode;
    title: string;
    desc: string;
    route: PageRoute;
  }[] = [
    {
      icon: <Feather className="h-5 w-5 text-[#E8C988]" />,
      title: 'Write',
      desc: 'Craft a heartfelt Christmas letter.',
      route: 'letter',
    },
    {
      icon: <Flower2 className="h-5 w-5 text-[#E8C988]" />,
      title: 'Design',
      desc: 'Create a beautiful flower bouquet.',
      route: 'bouquet',
    },
    {
      icon: <Mail className="h-5 w-5 text-[#E8C988]" />,
      title: 'Wrap',
      desc: 'Choose an envelope and wax seal.',
      route: 'envelope',
    },
    {
      icon: <Send className="h-5 w-5 text-[#E8C988]" />,
      title: 'Share',
      desc: 'Get a special link and send it to them.',
      route: 'gift',
    },
  ];

  const featuredPresets = GALLERY_PRESETS.slice(0, 3);

  return (
    <div className="animate-view-enter">
      {/* Cinematic Hero Section */}
      <section className="relative overflow-hidden border-b border-[#D4AF6A]/20">
        {/* Atmospheric warm radial backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 25% 45%, rgba(122, 18, 28, 0.42) 0%, rgba(27, 6, 9, 0.96) 68%), radial-gradient(circle at 75% 50%, rgba(246, 200, 122, 0.14) 0%, transparent 55%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Focal Column */}
            <div className="text-center lg:col-span-5 lg:text-left">
              <p className="font-editorial text-sm tracking-[0.2em] text-[#E8C988] uppercase">
                Letters that feel like little gifts
              </p>

              <h1 className="font-display-script mt-3 text-6xl leading-[1.04] text-[#FAF4E8] drop-shadow-[0_4px_24px_rgba(246,200,122,0.38)] sm:text-7xl">
                Dear Christmas
              </h1>

              <p className="mx-auto mt-4 max-w-md font-editorial text-xl leading-relaxed text-[#EFE0C4]/90 lg:mx-0">
                A little place for letters, flowers and heartfelt Christmas wishes.
              </p>

              {/* Ornamental Bow Divider */}
              <div className="my-6 flex items-center justify-center gap-4 lg:justify-start">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF6A]/70" />
                <svg viewBox="0 0 36 22" className="h-5 w-8 text-[#D4AF6A]" aria-hidden="true">
                  <path
                    d="M18,11 C11,2 2,5 5,13 C8,18 15,14 18,11 Z M18,11 C25,2 34,5 31,13 C28,18 21,14 18,11 Z M18,12 L11,20 M18,12 L25,20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF6A]/70" />
              </div>

              {/* Primary Hero Actions */}
              <div className="flex flex-col items-stretch justify-center gap-3.5 sm:flex-row lg:justify-start">
                <button
                  type="button"
                  onClick={() => onNavigate('letter')}
                  className="group flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-[#D4AF6A]/75 bg-gradient-to-b from-[#7A121C] to-[#4C0910] px-7 py-3 text-base font-medium text-[#FAF4E8] shadow-[0_8px_24px_rgba(122,18,28,0.5)] transition-all duration-200 hover:border-[#EDD399] hover:shadow-[0_10px_30px_rgba(212,175,106,0.3)] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <Feather className="h-4 w-4 text-[#EDD399]" />
                  <span>Write a Letter</span>
                  <ArrowRight className="h-4 w-4 text-[#EDD399] transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('bouquet')}
                  className="group flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-[#C8A25B] bg-gradient-to-b from-[#F5E6CA] to-[#DEC295] px-7 py-3 text-base font-semibold text-[#3B2314] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 hover:from-[#FAF0DC] hover:to-[#E8CFA5] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <Flower2 className="h-4 w-4 text-[#7A121C]" />
                  <span>Create a Bouquet</span>
                  <ArrowRight className="h-4 w-4 text-[#7A121C] transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-sm text-[#E8D7B9]/80 lg:justify-start">
                <button
                  type="button"
                  onClick={() => onNavigate('envelope')}
                  className="min-h-[40px] underline decoration-[#D4AF6A]/45 underline-offset-4 transition-colors hover:text-[#FAF4E8]"
                >
                  Seal an Envelope
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('gift')}
                  className="min-h-[40px] underline decoration-[#D4AF6A]/45 underline-offset-4 transition-colors hover:text-[#FAF4E8]"
                >
                  Preview Combined Gift
                </button>
              </div>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#D4AF6A]/35 bg-[#26070B]/85 shadow-[0_30px_70px_rgba(0,0,0,0.75)]">
                {/* Showcase Mode Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF6A]/20 px-4 py-3 sm:px-5">
                  <span className="font-editorial text-sm tracking-wide text-[#E8C988]">
                    {heroPreviewMode === 'atelier'
                      ? 'The Holiday Atelier · Candlelit Stillness'
                      : `Live Draft for ${gift.letter.recipientName || 'Someone Special'}`}
                  </span>
                  <div className="flex items-center gap-1 rounded-lg bg-[#160406] p-1">
                    <button
                      type="button"
                      onClick={() => setHeroPreviewMode('atelier')}
                      className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        heroPreviewMode === 'atelier'
                          ? 'bg-[#7A121C] text-[#FAF4E8]'
                          : 'text-[#E8D7B9]/75 hover:text-[#FAF4E8]'
                      }`}
                    >
                      Atelier Scene
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroPreviewMode('live')}
                      className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        heroPreviewMode === 'live'
                          ? 'bg-[#7A121C] text-[#FAF4E8]'
                          : 'text-[#E8D7B9]/75 hover:text-[#FAF4E8]'
                      }`}
                    >
                      Your Live Gift
                    </button>
                  </div>
                </div>

                {heroPreviewMode === 'atelier' ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D0609]">
                    {!imgError ? (
                      <img
                        src="/assets/aistudio/file_000000009688820b971bbc0e0a510d3c_34c0dfba.png"
                        alt="Dear Christmas candlelit letter, custom red rose and white lily bouquet, and wax-sealed kraft envelope by a snowy window"
                        className="h-full w-full object-cover object-right"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <div className="grid h-full w-full grid-cols-1 items-center gap-4 p-6 sm:grid-cols-2">
                        <LetterPreview letter={gift.letter} compact />
                        <BouquetPreview bouquet={gift.bouquet} compact />
                      </div>
                    )}
                    {/* Subtle candle warmth vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B0609]/80 via-transparent to-[#1B0609]/25"
                    />
                    <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF4E8]/90 sm:inset-x-6">
                      <span>Handwritten Stationery · Custom Blooms · Wax-Sealed Keepsake</span>
                      <button
                        type="button"
                        onClick={() => onNavigate('gift')}
                        className="rounded-md border border-[#D4AF6A]/60 bg-[#2F090E]/90 px-3 py-1.5 text-xs font-medium text-[#E8C988] backdrop-blur-sm transition-colors hover:bg-[#7A121C] hover:text-[#FAF4E8]"
                      >
                        Open Your Gift Stage
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 items-center gap-5 bg-gradient-to-br from-[#2B080D] via-[#1B0508] to-[#19281D] p-5 sm:grid-cols-12">
                    <div className="sm:col-span-6">
                      <LetterPreview letter={gift.letter} compact />
                    </div>
                    <div className="flex flex-col items-center gap-4 sm:col-span-6">
                      <BouquetPreview bouquet={gift.bouquet} compact />
                      <EnvelopePreview envelope={gift.envelope} side="back" compact />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Feature Pillars: Write · Design · Wrap · Share */}
      <section className="border-b border-[#D4AF6A]/20 bg-[#26070B]/90">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {pillars.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group flex min-h-[112px] flex-col justify-between rounded-xl border border-[#D4AF6A]/25 bg-[#1B0609]/65 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF6A]/70 hover:bg-[#350A10]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <h2 className="font-editorial text-2xl font-semibold text-[#FAF4E8]">
                      {item.title}
                    </h2>
                  </div>
                  <span className="font-editorial text-sm text-[#D4AF6A]/60 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#E8D7B9]/80">
                  {item.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Ready-Made Gift Inspiration Preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#D4AF6A] uppercase">
              Curated Studio Editions
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
              Begin with a Holiday Keepsake
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/50 px-4 py-2 text-sm font-medium text-[#E8C988] transition-colors hover:bg-[#7A121C] hover:text-[#FAF4E8]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Explore Full Gallery</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredPresets.map((preset) => (
            <div
              key={preset.id}
              className="flex flex-col justify-between rounded-xl border border-[#D4AF6A]/25 bg-[#25070B] p-5 transition-all duration-200 hover:border-[#D4AF6A]/60"
            >
              <div>
                <div className="mb-4 grid grid-cols-2 items-center gap-3 rounded-lg bg-[#160406] p-3">
                  <LetterPreview
                    letter={{ ...gift.letter, ...(preset.letter ?? {}) }}
                    compact
                  />
                  <BouquetPreview
                    bouquet={{ ...gift.bouquet, ...(preset.bouquet ?? {}) }}
                    compact
                  />
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#FAF4E8]">
                  {preset.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#E8D7B9]/75">
                  {preset.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onApplyPreset(preset);
                  onNavigate('gift');
                }}
                className="mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF6A]/45 bg-[#3B0B11] px-4 py-2.5 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#7A121C]"
              >
                <span>Customise This Gift</span>
                <ArrowRight className="h-4 w-4 text-[#E8C988]" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
