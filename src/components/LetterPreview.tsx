import React from 'react';
import { LETTER_FONTS, LETTER_PAPERS } from '../data/presets';
import { LetterConfig } from '../types/gift';

interface LetterPreviewProps {
  letter: LetterConfig;
  compact?: boolean;
  className?: string;
}

export const LetterPreview: React.FC<LetterPreviewProps> = ({
  letter,
  compact = false,
  className = '',
}) => {
  const fontObj = LETTER_FONTS.find((f) => f.id === letter.font) ?? LETTER_FONTS[0];
  const paperObj = LETTER_PAPERS.find((p) => p.id === letter.paper) ?? LETTER_PAPERS[0];

  const has = (id: LetterConfig['decorations'][number]) =>
    letter.decorations.includes(id);

  const alignClass =
    letter.alignment === 'center'
      ? 'text-center'
      : letter.alignment === 'right'
        ? 'text-right'
        : 'text-left';

  const scaleFactor = compact ? 0.62 : 1;
  const computedFontSize = Math.max(11, Math.round(letter.fontSize * scaleFactor));

  const displayGreeting = letter.recipientName.trim()
    ? letter.greeting.includes(letter.recipientName.trim())
      ? letter.greeting
      : letter.greeting.endsWith(',')
        ? `${letter.greeting.slice(0, -1)} ${letter.recipientName.trim()},`
        : `${letter.greeting} ${letter.recipientName.trim()}`
    : letter.greeting;

  return (
    <div
      className={`relative overflow-hidden rounded-[6px] transition-all duration-300 ${paperObj.className} ${className}`}
      style={{
        border: `1px solid ${paperObj.edgeHex}`,
      }}
    >
      {/* Subtle deckled paper vignette overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 10%, rgba(164,120,64,0.18), transparent 40%), radial-gradient(circle at 90% 92%, rgba(140,95,45,0.22), transparent 45%)',
        }}
      />

      {/* Decorative Borders */}
      {letter.border === 'gold-filigree' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#C8A25B]/80"
        >
          <div className="absolute inset-1 rounded-[2px] border border-[#C8A25B]/40" />
        </div>
      )}

      {letter.border === 'holly-gold' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[4px] border-2 border-[#7A121C]/75"
        >
          <div className="absolute inset-1 border border-[#D4AF6A]/75" />
        </div>
      )}

      {letter.border === 'vintage-post' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[2px] border border-dashed border-[#8A6421]/65"
        />
      )}

      {letter.border === 'snowflake' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#8BA3B0]/65"
        >
          <div className="absolute inset-1 border border-dotted border-[#8BA3B0]/50" />
        </div>
      )}

      {letter.border === 'pine-cabin' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[3px] border border-[#6E4F2C]/45"
        />
      )}

      {/* Top-Left Velvet Ribbon Bow */}
      {has('velvet-bow') && (
        <svg
          viewBox="0 0 96 86"
          aria-hidden="true"
          className={`pointer-events-none absolute z-10 ${compact ? 'left-1 top-1 h-12 w-12' : 'left-2 top-2 h-20 w-20 sm:h-24 sm:w-24'}`}
        >
          <defs>
            <linearGradient id="bowRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9B1522" />
              <stop offset="55%" stopColor="#6D0A14" />
              <stop offset="100%" stopColor="#43040A" />
            </linearGradient>
          </defs>
          {/* Ribbon tails */}
          <path d="M44,44 L22,82 L34,76 L41,84 L49,47 Z" fill="url(#bowRed)" />
          <path d="M51,44 L73,82 L61,76 L54,84 L47,47 Z" fill="url(#bowRed)" />
          {/* Left & Right Loops */}
          <path d="M45,42 C24,20 8,32 14,48 C20,62 40,52 45,44 Z" fill="url(#bowRed)" stroke="#D4AF6A" strokeWidth="0.9" />
          <path d="M51,42 C72,20 88,32 82,48 C76,62 56,52 51,44 Z" fill="url(#bowRed)" stroke="#D4AF6A" strokeWidth="0.9" />
          {/* Knot */}
          <ellipse cx="48" cy="43" rx="8" ry="7" fill="#5A070F" stroke="#D4AF6A" strokeWidth="0.9" />
        </svg>
      )}

      {/* Top-Right Holly & Berries */}
      {has('holly-corner') && (
        <svg
          viewBox="0 0 90 70"
          aria-hidden="true"
          className={`pointer-events-none absolute right-2 top-2 z-10 ${compact ? 'h-10 w-12' : 'h-16 w-20'}`}
        >
          <path d="M50,24 Q65,10 78,22 Q68,34 50,28 Z" fill="#1F4A2E" />
          <path d="M52,26 Q72,26 80,42 Q64,45 48,32 Z" fill="#163822" />
          <path d="M46,24 Q34,8 22,18 Q32,32 46,28 Z" fill="#255436" />
          <circle cx="48" cy="28" r="4.5" fill="#9E1621" />
          <circle cx="55" cy="33" r="4" fill="#B81D2A" />
          <circle cx="44" cy="35" r="3.8" fill="#84101A" />
          <circle cx="47" cy="26.5" r="1.2" fill="#F4A8AF" opacity="0.7" />
        </svg>
      )}

      {/* Golden Star Top Center */}
      {has('golden-star') && (
        <svg
          viewBox="0 0 40 40"
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-3 z-10 -translate-x-1/2 ${compact ? 'h-5 w-5' : 'h-8 w-8'}`}
        >
          <path
            d="M20,2 L23.5,14.5 L36,18 L23.5,21.5 L20,36 L16.5,21.5 L4,18 L16.5,14.5 Z"
            fill="#C89E52"
            opacity="0.88"
          />
          <circle cx="20" cy="18" r="2.6" fill="#FFF4D0" />
        </svg>
      )}

      {/* Delicate Snowflakes */}
      {has('snowflakes') && (
        <svg
          viewBox="0 0 80 80"
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 bottom-3 z-10 opacity-45 ${compact ? 'h-10 w-10' : 'h-16 w-16'}`}
        >
          <g stroke="#5D7B8C" strokeWidth="1.4" strokeLinecap="round">
            <line x1="40" y1="10" x2="40" y2="70" />
            <line x1="14" y1="25" x2="66" y2="55" />
            <line x1="14" y1="55" x2="66" y2="25" />
            <path d="M34,17 L40,23 L46,17 M34,63 L40,57 L46,63" fill="none" />
          </g>
        </svg>
      )}

      {/* Candlelight Sprig */}
      {has('candle-sprig') && (
        <svg
          viewBox="0 0 64 76"
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-3 right-3 z-10 ${compact ? 'h-10 w-8' : 'h-16 w-14'}`}
        >
          <ellipse cx="32" cy="18" rx="12" ry="12" fill="#F6C87A" opacity="0.28" />
          <path d="M32,10 C35,16 36,21 32,24 C28,21 29,16 32,10 Z" fill="#F29F38" />
          <path d="M32,14 C33.5,18 33.5,21 32,23 C30.5,21 30.5,18 32,14 Z" fill="#FFF3C4" />
          <rect x="24" y="25" width="16" height="36" rx="2" fill="#FAF0DA" stroke="#C8A25B" strokeWidth="1" />
          <ellipse cx="32" cy="63" rx="16" ry="4" fill="#9E7834" opacity="0.65" />
        </svg>
      )}

      {/* Golden Reindeer */}
      {has('reindeer') && (
        <svg
          viewBox="0 0 70 70"
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-4 left-4 z-10 opacity-75 ${compact ? 'h-9 w-9' : 'h-14 w-14'}`}
        >
          <path
            d="M22,58 L24,42 L18,36 L14,42 M28,58 L29,43 L38,42 L41,58 M43,58 L46,42 L50,31 L56,28 L53,24 L47,25 L45,16 M46,19 L40,13 M47,16 L51,10"
            fill="none"
            stroke="#8A6421"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="34" cy="39" rx="11" ry="6" fill="#8A6421" opacity="0.22" />
        </svg>
      )}

      {/* Winter Cabin & Pine Sketch Footer */}
      {has('winter-cabin') && (
        <svg
          viewBox="0 0 280 72"
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 w-full opacity-55 ${compact ? 'h-11' : 'h-20'}`}
          preserveAspectRatio="xMidYMax slice"
        >
          {/* Left Pines */}
          <path d="M18,70 L28,40 L38,70 Z M26,70 L38,32 L50,70 Z M44,70 L53,46 L62,70 Z" fill="#4A3826" opacity="0.5" />
          {/* Cozy Winter Cabin */}
          <polygon points="116,44 140,28 164,44" fill="none" stroke="#5A4028" strokeWidth="1.5" />
          <rect x="120" y="44" width="40" height="24" fill="#E8D2AA" stroke="#5A4028" strokeWidth="1.3" />
          <rect x="135" y="53" width="10" height="15" fill="#6E4B2A" />
          <rect x="124" y="49" width="7" height="7" fill="#F2B857" />
          <rect x="149" y="49" width="7" height="7" fill="#F2B857" />
          <path d="M152,32 L152,25 L157,25 L157,36" fill="none" stroke="#5A4028" strokeWidth="1.2" />
          {/* Right Pines */}
          <path d="M222,70 L232,42 L242,70 Z M238,70 L250,30 L262,70 Z" fill="#4A3826" opacity="0.45" />
        </svg>
      )}

      {/* Letter Content Container */}
      <div
        className={`relative z-10 flex min-h-full flex-col justify-between ${
          compact ? 'px-5 py-6' : 'px-7 py-10 sm:px-12 sm:py-14'
        } ${alignClass}`}
        style={{
          fontFamily: fontObj.cssFamily,
          color: letter.textColor,
        }}
      >
        <div className={has('velvet-bow') && !compact ? 'pt-6' : 'pt-2'}>
          {/* Greeting */}
          <div className="mb-4 flex items-center gap-2" style={{
            justifyContent:
              letter.alignment === 'center'
                ? 'center'
                : letter.alignment === 'right'
                  ? 'flex-end'
                  : 'flex-start',
          }}>
            <h2
              className="leading-tight font-semibold"
              style={{
                fontSize: `${Math.round(computedFontSize * 1.48)}px`,
              }}
            >
              {displayGreeting || 'Merry Christmas,'}
            </h2>
            {has('tiny-heart') && (
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={compact ? 'h-3.5 w-3.5 shrink-0' : 'h-5 w-5 shrink-0'}
              >
                <path
                  d="M12 20s-7-4.5-9-8.5C1.5 8.5 3.5 5 7 5c2 0 3.7 1.2 5 3 1.3-1.8 3-3 5-3 3.5 0 5.5 3.5 4 6.5-2 4-9 8.5-9 8.5z"
                  fill="none"
                  stroke={letter.textColor}
                  strokeWidth="1.6"
                />
              </svg>
            )}
          </div>

          {/* Body Prose */}
          <div
            className="whitespace-pre-wrap leading-[1.68]"
            style={{
              fontSize: `${computedFontSize}px`,
            }}
          >
            {letter.body || 'Write your heartfelt Christmas wishes here...'}
          </div>
        </div>

        {/* Signature & Postscript */}
        <div className={compact ? 'mt-5 pb-3' : 'mt-8 pb-8'}>
          <div
            className="whitespace-pre-wrap font-semibold leading-snug"
            style={{
              fontSize: `${Math.round(computedFontSize * 1.15)}px`,
            }}
          >
            {letter.signature}
          </div>
          {letter.postscript.trim() && (
            <p
              className="mt-2.5 opacity-75 italic"
              style={{
                fontSize: `${Math.max(10, Math.round(computedFontSize * 0.78))}px`,
              }}
            >
              {letter.postscript}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
