import React from 'react';
import {
  ENVELOPE_COLORS,
  POSTAGE_STAMPS,
  WAX_SEAL_COLORS,
} from '../data/presets';
import { EnvelopeConfig, LetterConfig } from '../types/gift';
import { LetterPreview } from './LetterPreview';

interface EnvelopePreviewProps {
  envelope: EnvelopeConfig;
  letter?: LetterConfig;
  side: 'front' | 'back';
  isOpen?: boolean;
  onToggleOpen?: () => void;
  compact?: boolean;
}

export const WaxSealBadge: React.FC<{
  waxColorId: EnvelopeConfig['waxColor'];
  symbol: EnvelopeConfig['waxSymbol'];
  monogramChar: string;
  size?: number;
}> = ({ waxColorId, symbol, monogramChar, size = 68 }) => {
  const wax = WAX_SEAL_COLORS.find((w) => w.id === waxColorId) ?? WAX_SEAL_COLORS[0];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className="drop-shadow-[0_6px_12px_rgba(0,0,0,0.48)]"
      aria-label={`${wax.name} wax seal`}
    >
      <defs>
        <radialGradient id={`wax-${waxColorId}`} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor={wax.rimHex} />
          <stop offset="65%" stopColor={wax.hex} />
          <stop offset="100%" stopColor={wax.darkHex} />
        </radialGradient>
      </defs>
      {/* Organic melted wax silhouette */}
      <path
        d="M40,5 C52,4 64,10 70,21 C76,32 76,47 69,58 C62,69 49,75 37,74 C24,73 12,67 7,54 C2,41 6,24 16,14 C24,7 32,6 40,5 Z"
        fill={`url(#wax-${waxColorId})`}
      />
      {/* Pressed Inner Ring */}
      <circle
        cx="40"
        cy="40"
        r="24"
        fill="none"
        stroke={wax.darkHex}
        strokeWidth="2.4"
        opacity="0.7"
      />
      <circle
        cx="40"
        cy="40"
        r="22.5"
        fill="none"
        stroke={wax.rimHex}
        strokeWidth="1"
        opacity="0.65"
      />

      {/* Embossed Symbol */}
      <g stroke={wax.darkHex} fill={wax.darkHex} opacity="0.85">
        {symbol === 'snowflake' && (
          <g strokeWidth="2.3" strokeLinecap="round" fill="none">
            <line x1="40" y1="24" x2="40" y2="56" />
            <line x1="26" y1="32" x2="54" y2="48" />
            <line x1="26" y1="48" x2="54" y2="32" />
            <path d="M36,28 L40,32 L44,28 M36,52 L40,48 L44,52" />
          </g>
        )}
        {symbol === 'tree' && (
          <path d="M40,22 L29,37 L35,37 L26,49 L54,49 L45,37 L51,37 Z M37,49 L43,49 L43,56 L37,56 Z" />
        )}
        {symbol === 'holly' && (
          <g>
            <path d="M40,38 Q26,28 24,38 Q30,45 40,41 Z" />
            <path d="M40,38 Q54,28 56,38 Q50,45 40,41 Z" />
            <circle cx="37" cy="44" r="3" />
            <circle cx="43" cy="44" r="3" />
            <circle cx="40" cy="40" r="3" />
          </g>
        )}
        {symbol === 'heart' && (
          <path d="M40,54 C40,54 25,44 25,33 C25,27 30,24 35,26 C38,27 40,30 40,30 C40,30 42,27 45,26 C50,24 55,27 55,33 C55,44 40,54 40,54 Z" />
        )}
        {symbol === 'star' && (
          <path d="M40,21 L43.5,35 L57,38.5 L43.5,42 L40,57 L36.5,42 L23,38.5 L36.5,35 Z" />
        )}
        {symbol === 'crown' && (
          <path d="M25,49 L27,31 L34,39 L40,27 L46,39 L53,31 L55,49 Z" />
        )}
        {symbol === 'monogram' && (
          <text
            x="40"
            y="48"
            textAnchor="middle"
            fontSize="24"
            fontFamily="Cormorant Garamond, serif"
            fontWeight="700"
          >
            {(monogramChar || 'C').slice(0, 1).toUpperCase()}
          </text>
        )}
      </g>
    </svg>
  );
};

export const EnvelopePreview: React.FC<EnvelopePreviewProps> = ({
  envelope,
  letter,
  side,
  isOpen = false,
  onToggleOpen,
  compact = false,
}) => {
  const color = ENVELOPE_COLORS.find((c) => c.id === envelope.color) ?? ENVELOPE_COLORS[0];
  const selectedStamps = POSTAGE_STAMPS.filter((s) => envelope.stamps.includes(s.id));

  const linerBackground =
    envelope.design === 'tartan-liner'
      ? 'repeating-linear-gradient(45deg, #7A121C 0 12px, #1D3D2A 12px 24px, #D4AF6A 24px 26px)'
      : envelope.design === 'botanical-liner'
        ? 'radial-gradient(circle at 25% 30%, #2B573A 0%, #163020 100%)'
        : envelope.design === 'gold-lined'
          ? 'linear-gradient(135deg, #DFC180 0%, #B48A3E 100%)'
          : color.shadowHex;

  if (side === 'front' && !isOpen) {
    return (
      <div
        className={`relative mx-auto w-full overflow-hidden rounded-[6px] shadow-[0_22px_50px_rgba(0,0,0,0.6)] transition-all duration-300 ${
          compact ? 'max-w-[320px] aspect-[1.52/1]' : 'max-w-[520px] aspect-[1.52/1]'
        }`}
        style={{
          backgroundColor: color.bodyHex,
          border: `1px solid ${color.shadowHex}`,
          color: color.textHex,
        }}
      >
        {/* Air-mail festive perimeter */}
        {envelope.design === 'airmail' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border-[6px]"
            style={{
              borderImage:
                'repeating-linear-gradient(45deg, #8E1B24 0 14px, #FAF4E8 14px 24px, #1E462F 24px 38px, #FAF4E8 38px 48px) 10',
            }}
          />
        )}

        {envelope.design === 'gold-lined' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[3px] border border-[#D4AF6A]/65"
          />
        )}

        {/* Sender Return Address */}
        <div className={compact ? 'p-3.5 text-[10px]' : 'p-6 text-xs sm:text-sm'}>
          <p className="font-editorial tracking-wide opacity-80">{envelope.senderLine}</p>
        </div>

        {/* Postage Stamps & Postmark */}
        <div className={`absolute flex items-center gap-2 ${compact ? 'right-3 top-3' : 'right-5 top-5'}`}>
          {envelope.showPostmark && (
            <svg
              viewBox="0 0 80 42"
              className={compact ? 'h-7 w-12 opacity-45' : 'h-10 w-18 opacity-50'}
              aria-hidden="true"
            >
              <circle cx="22" cy="21" r="16" fill="none" stroke={color.textHex} strokeWidth="1.2" />
              <text x="22" y="23" textAnchor="middle" fontSize="6" fill={color.textHex}>
                DEC 25
              </text>
              <path d="M40,14 Q55,10 74,14 M40,21 Q55,17 74,21 M40,28 Q55,24 74,28" stroke={color.textHex} strokeWidth="1" fill="none" />
            </svg>
          )}
          {selectedStamps.map((stamp) => (
            <div
              key={stamp.id}
              className={`flex flex-col items-center justify-between border-2 border-dashed bg-[#FAF4E8] text-[#2B170A] shadow-sm ${
                compact ? 'h-10 w-8 p-1 text-[6px]' : 'h-16 w-14 p-1.5 text-[8px]'
              }`}
              style={{ borderColor: stamp.accent }}
            >
              <span className="font-bold uppercase leading-none" style={{ color: stamp.accent }}>
                {stamp.value}
              </span>
              <span className="text-center font-editorial font-semibold leading-tight">
                {stamp.name}
              </span>
              <span className="h-1 w-4 rounded-full" style={{ backgroundColor: stamp.accent }} />
            </div>
          ))}
        </div>

        {/* Recipient Calligraphy */}
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/3 text-center">
          <p
            className={`font-display-script leading-tight ${
              compact ? 'text-2xl' : 'text-4xl sm:text-5xl'
            }`}
          >
            {envelope.recipientLine || 'Dearest Friend'}
          </p>
          {envelope.subAddressLine && (
            <p
              className={`mt-1.5 font-editorial tracking-wide opacity-80 ${
                compact ? 'text-[10px]' : 'text-sm sm:text-base'
              }`}
            >
              {envelope.subAddressLine}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Back / Interactive Opening View
  return (
    <div className="relative mx-auto flex w-full flex-col items-center">
      {/* Unfolding Letter Rising Above Envelope */}
      {letter && (
        <div
          className={`w-full max-w-[490px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isOpen
              ? 'mb-6 max-h-[820px] translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none mb-0 max-h-0 translate-y-16 scale-95 overflow-hidden opacity-0'
          }`}
        >
          <div
            className={`origin-bottom transition-transform duration-700 ${
              isOpen ? 'scale-y-100' : 'scale-y-50'
            }`}
          >
            <LetterPreview letter={letter} compact={compact} />
          </div>
        </div>
      )}

      {/* Envelope Back Body */}
      <div
        onClick={onToggleOpen}
        role={onToggleOpen ? 'button' : undefined}
        tabIndex={onToggleOpen ? 0 : undefined}
        onKeyDown={(e) => {
          if (onToggleOpen && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onToggleOpen();
          }
        }}
        className={`perspective-1200 relative mx-auto w-full select-none rounded-[6px] shadow-[0_24px_55px_rgba(0,0,0,0.65)] transition-transform duration-300 ${
          onToggleOpen ? 'cursor-pointer hover:-translate-y-0.5' : ''
        } ${compact ? 'max-w-[320px] aspect-[1.52/1]' : 'max-w-[520px] aspect-[1.52/1]'}`}
        style={{
          backgroundColor: color.bodyHex,
          border: `1px solid ${color.shadowHex}`,
        }}
      >
        {/* Inside Pocket Liner Visible When Open */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[6px]"
          style={{ background: linerBackground }}
        >
          {/* Side Triangles */}
          <svg viewBox="0 0 520 342" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <polygon points="0,0 260,185 0,342" fill={color.bodyHex} stroke={color.shadowHex} strokeWidth="1" />
            <polygon points="520,0 260,185 520,342" fill={color.bodyHex} stroke={color.shadowHex} strokeWidth="1" />
            <polygon points="0,342 260,160 520,342" fill={color.flapHex} stroke={color.shadowHex} strokeWidth="1.2" />
          </svg>
        </div>

        {/* Twine String Loops (when design === twine-tie) */}
        {envelope.design === 'twine-tie' && !isOpen && (
          <svg
            viewBox="0 0 520 342"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M90,260 C165,248 210,192 260,178 C310,192 355,248 430,260"
              fill="none"
              stroke="#C5A374"
              strokeWidth="1.8"
              opacity="0.85"
            />
            <path
              d="M110,275 C180,256 225,204 260,185 C295,204 340,256 410,275"
              fill="none"
              stroke="#9D7B4E"
              strokeWidth="1.4"
              opacity="0.75"
            />
          </svg>
        )}

        {/* Top Flap (Rotates Open) */}
        <div
          className="preserve-3d absolute inset-x-0 top-0 z-20 h-[58%] origin-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: isOpen ? 'rotateX(176deg)' : 'rotateX(0deg)',
          }}
        >
          <svg viewBox="0 0 520 198" preserveAspectRatio="none" className="h-full w-full drop-shadow-md">
            <polygon
              points="0,0 520,0 260,195"
              fill={color.flapHex}
              stroke={envelope.design === 'gold-lined' ? '#D4AF6A' : color.shadowHex}
              strokeWidth={envelope.design === 'gold-lined' ? '2.5' : '1.4'}
            />
          </svg>
        </div>

        {/* Wax Seal Centered on Flap Tip */}
        <div
          className={`absolute left-1/2 top-[53%] z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
            isOpen ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          <WaxSealBadge
            waxColorId={envelope.waxColor}
            symbol={envelope.waxSymbol}
            monogramChar={envelope.monogramChar}
            size={compact ? 52 : 76}
          />
        </div>
      </div>
    </div>
  );
};
