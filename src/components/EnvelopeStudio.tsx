import React, { useState } from 'react';
import { ArrowRight, Eye, MailOpen, RotateCcw, Stamp } from 'lucide-react';
import {
  ENVELOPE_COLORS,
  ENVELOPE_DESIGNS,
  POSTAGE_STAMPS,
  WAX_SEAL_COLORS,
  WAX_SEAL_SYMBOLS,
} from '../data/presets';
import { EnvelopeConfig, LetterConfig, PageRoute, StampId } from '../types/gift';
import { EnvelopePreview, WaxSealBadge } from './EnvelopePreview';

interface EnvelopeStudioProps {
  envelope: EnvelopeConfig;
  letter: LetterConfig;
  onChange: (next: EnvelopeConfig) => void;
  onNavigate: (route: PageRoute) => void;
}

export const EnvelopeStudio: React.FC<EnvelopeStudioProps> = ({
  envelope,
  letter,
  onChange,
  onNavigate,
}) => {
  const [side, setSide] = useState<'back' | 'front'>('back');
  const [isOpen, setIsOpen] = useState(false);

  const update = (patch: Partial<EnvelopeConfig>) => {
    onChange({ ...envelope, ...patch });
  };

  const toggleStamp = (id: StampId) => {
    const exists = envelope.stamps.includes(id);
    if (exists) {
      update({ stamps: envelope.stamps.filter((s) => s !== id) });
    } else {
      update({ stamps: [...envelope.stamps.slice(-1), id] });
    }
  };

  const handleToggleOpen = () => {
    setSide('back');
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="animate-view-enter mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#D4AF6A] uppercase">
            Envelope & Wax Seal Studio
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Address, Stamp & Seal Your Letter
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleOpen}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/45 bg-[#2B080D] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#490E16]"
          >
            {isOpen ? (
              <>
                <RotateCcw className="h-4 w-4 text-[#E8C988]" />
                <span>Refold & Seal</span>
              </>
            ) : (
              <>
                <MailOpen className="h-4 w-4 text-[#E8C988]" />
                <span>Test Open Animation</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gift')}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A] bg-[#7A121C] px-5 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#911723]"
          >
            <span>Combine Gift</span>
            <ArrowRight className="h-4 w-4 text-[#EDD399]" />
          </button>
        </div>
      </div>

      {/* 2-Column Workspace */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 rounded-xl border border-[#D4AF6A]/25 bg-[#25070B]/95 p-4 sm:p-6 md:col-span-5">
          {/* Envelope Colour */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#E8C988]">
              Envelope Paper Colour
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ENVELOPE_COLORS.map((ec) => (
                <button
                  key={ec.id}
                  type="button"
                  onClick={() => update({ color: ec.id })}
                  className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                    envelope.color === ec.id
                      ? 'border-[#D4AF6A] bg-[#3E0C12] text-[#FAF4E8]'
                      : 'border-[#D4AF6A]/20 bg-[#160406] text-[#E8D7B9]/85 hover:border-[#D4AF6A]/55'
                  }`}
                >
                  <span
                    className="h-5 w-5 shrink-0 rounded border border-white/25"
                    style={{ backgroundColor: ec.bodyHex }}
                  />
                  <span className="truncate">{ec.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Envelope Design */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#E8C988]">
              Envelope Style & Liner
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ENVELOPE_DESIGNS.map((ed) => (
                <button
                  key={ed.id}
                  type="button"
                  onClick={() => update({ design: ed.id })}
                  className={`min-h-[52px] rounded-lg border p-2.5 text-left transition-all ${
                    envelope.design === ed.id
                      ? 'border-[#D4AF6A] bg-[#3E0C12]'
                      : 'border-[#D4AF6A]/20 bg-[#160406] hover:border-[#D4AF6A]/55'
                  }`}
                >
                  <span className="block text-xs font-semibold text-[#FAF4E8]">
                    {ed.name}
                  </span>
                  <span className="block text-[11px] text-[#E8D7B9]/70">
                    {ed.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Recipient & Addressing */}
          <div className="space-y-3 rounded-xl border border-[#D4AF6A]/20 bg-[#160406] p-4">
            <label className="block text-xs font-medium text-[#E8C988]">
              Recipient & Addressing (Front)
            </label>
            <input
              type="text"
              value={envelope.recipientLine}
              onFocus={() => {
                setIsOpen(false);
                setSide('front');
              }}
              onChange={(e) => update({ recipientLine: e.target.value })}
              placeholder="Dearest Clara"
              className="min-h-[44px] w-full rounded-lg border border-[#D4AF6A]/30 bg-[#25070B] px-3 py-2 text-sm text-[#FAF4E8] focus:border-[#D4AF6A] focus:outline-none"
            />
            <input
              type="text"
              value={envelope.subAddressLine}
              onFocus={() => {
                setIsOpen(false);
                setSide('front');
              }}
              onChange={(e) => update({ subAddressLine: e.target.value })}
              placeholder="By the Winter Hearth · December 25th"
              className="min-h-[44px] w-full rounded-lg border border-[#D4AF6A]/30 bg-[#25070B] px-3 py-2 text-xs text-[#FAF4E8] focus:border-[#D4AF6A] focus:outline-none"
            />
            <input
              type="text"
              value={envelope.senderLine}
              onFocus={() => {
                setIsOpen(false);
                setSide('front');
              }}
              onChange={(e) => update({ senderLine: e.target.value })}
              placeholder="From Eleanor"
              className="min-h-[44px] w-full rounded-lg border border-[#D4AF6A]/30 bg-[#25070B] px-3 py-2 text-xs text-[#FAF4E8] focus:border-[#D4AF6A] focus:outline-none"
            />
          </div>

          {/* Wax Seal Colour & Symbol */}
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                Wax Seal Colour
              </label>
              <div className="grid grid-cols-3 gap-2">
                {WAX_SEAL_COLORS.map((wc) => (
                  <button
                    key={wc.id}
                    type="button"
                    onClick={() => {
                      setSide('back');
                      update({ waxColor: wc.id });
                    }}
                    className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-all ${
                      envelope.waxColor === wc.id
                        ? 'border-[#D4AF6A] bg-[#3E0C12] text-[#FAF4E8]'
                        : 'border-[#D4AF6A]/20 bg-[#160406] text-[#E8D7B9]/80'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-white/25"
                      style={{ backgroundColor: wc.hex }}
                    />
                    <span className="truncate">{wc.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                Wax Seal Emblem
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {WAX_SEAL_SYMBOLS.map((sym) => (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => {
                      setSide('back');
                      update({ waxSymbol: sym.id });
                    }}
                    className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                      envelope.waxSymbol === sym.id
                        ? 'border-[#D4AF6A] bg-[#7A121C] text-[#FAF4E8]'
                        : 'border-[#D4AF6A]/20 bg-[#160406] text-[#E8D7B9]/80 hover:border-[#D4AF6A]/55'
                    }`}
                  >
                    <WaxSealBadge
                      waxColorId={envelope.waxColor}
                      symbol={sym.id}
                      monogramChar={envelope.monogramChar}
                      size={24}
                    />
                    <span className="truncate">{sym.name}</span>
                  </button>
                ))}
              </div>
              {envelope.waxSymbol === 'monogram' && (
                <div className="mt-2.5 flex items-center gap-3">
                  <label className="text-xs text-[#E8D7B9]">Monogram Initial:</label>
                  <input
                    type="text"
                    maxLength={1}
                    value={envelope.monogramChar}
                    onChange={(e) => update({ monogramChar: e.target.value })}
                    className="min-h-[40px] w-14 rounded-lg border border-[#D4AF6A]/40 bg-[#160406] text-center font-editorial text-lg font-bold text-[#FAF4E8] uppercase focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Postage Stamps */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-xs font-medium text-[#E8C988]">
                <Stamp className="h-3.5 w-3.5" />
                <span>Decorative Postage Stamps (up to 2)</span>
              </label>
              <button
                type="button"
                onClick={() => update({ showPostmark: !envelope.showPostmark })}
                className="text-xs text-[#E8D7B9] underline decoration-[#D4AF6A]/50 underline-offset-2"
              >
                Postmark: {envelope.showPostmark ? 'On' : 'Off'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {POSTAGE_STAMPS.map((st) => {
                const active = envelope.stamps.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setSide('front');
                      toggleStamp(st.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg border px-3 py-2 text-xs transition-all ${
                      active
                        ? 'border-[#D4AF6A] bg-[#193524] text-[#FAF4E8]'
                        : 'border-[#D4AF6A]/20 bg-[#160406] text-[#E8D7B9]/80'
                    }`}
                  >
                    <span className="truncate">{st.name}</span>
                    <span className="ml-2 shrink-0 font-semibold text-[#E8C988]">{st.value}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Interactive Envelope Stage */}
        <div className="md:sticky md:top-24 md:col-span-7">
          <div className="rounded-2xl border border-[#D4AF6A]/30 bg-gradient-to-b from-[#2B080D] via-[#1B0508] to-[#120305] p-5 sm:p-8">
            {/* Side & Animation Controls */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 rounded-lg bg-[#160406] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setSide('back');
                  }}
                  className={`flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    side === 'back'
                      ? 'bg-[#7A121C] text-[#FAF4E8]'
                      : 'text-[#E8D7B9]/75 hover:text-[#FAF4E8]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Wax Seal Side</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setSide('front');
                  }}
                  className={`flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    side === 'front'
                      ? 'bg-[#7A121C] text-[#FAF4E8]'
                      : 'text-[#E8D7B9]/75 hover:text-[#FAF4E8]'
                  }`}
                >
                  <Stamp className="h-3.5 w-3.5" />
                  <span>Addressed Front</span>
                </button>
              </div>

              <span className="text-xs text-[#E8D7B9]/70">
                {side === 'back'
                  ? isOpen
                    ? 'Tap envelope to refold'
                    : 'Tap the wax seal to open'
                  : 'Front postage preview'}
              </span>
            </div>

            <div className="py-4">
              <EnvelopePreview
                envelope={envelope}
                letter={letter}
                side={side}
                isOpen={isOpen}
                onToggleOpen={handleToggleOpen}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
