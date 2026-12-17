import React from 'react';
import {
  BOUQUET_ARRANGEMENTS,
  FLOWER_CATALOG,
  RIBBON_COLORS,
  WRAPPING_PAPERS,
} from '../data/presets';
import { BouquetConfig, FlowerSpeciesId } from '../types/gift';

interface BouquetPreviewProps {
  bouquet: BouquetConfig;
  compact?: boolean;
  className?: string;
}

interface PlacedBloom {
  species: FlowerSpeciesId;
  color: string;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  layer: number;
}

// Deterministic pseudo-random helper so arrangement never flickers on re-render
function seededOffset(idx: number, salt: number): number {
  const val = Math.sin((idx + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return val - Math.floor(val);
}

function renderBloomSvg(bloom: PlacedBloom, idx: number) {
  const { species, color, x, y, scale, rotate } = bloom;

  return (
    <g
      key={`${species}-${idx}`}
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
    >
      {/* Subtle drop shadow behind bloom */}
      <circle cx="0" cy="3" r="24" fill="rgba(18, 5, 8, 0.25)" />

      {/* Red / White / Pink Roses */}
      {(species === 'red-rose' || species === 'white-rose' || species === 'pink-rose') && (
        <g>
          <circle cx="0" cy="0" r="24" fill={color} />
          <path
            d="M-20,-4 C-16,-22 16,-22 20,-4 C22,12 10,22 0,22 C-12,22 -22,12 -20,-4 Z"
            fill={color}
            stroke="rgba(0,0,0,0.16)"
            strokeWidth="1"
          />
          <path
            d="M-14,-6 C-8,-16 10,-16 14,-4 C16,8 6,15 -2,14 C-10,13 -16,4 -14,-6 Z"
            fill="rgba(255,255,255,0.12)"
          />
          <path
            d="M-10,-2 C-8,-10 8,-10 10,-1 C11,7 3,11 -3,10 C-9,9 -12,4 -10,-2 Z"
            fill="rgba(0,0,0,0.14)"
          />
          <path
            d="M-5,-2 C-3,-7 5,-7 6,-1 C6,4 1,6 -2,5 C-5,4 -6,1 -5,-2 Z"
            fill={color}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="0.8"
          />
          <circle cx="0" cy="0" r="3" fill="rgba(0,0,0,0.24)" />
        </g>
      )}

      {/* White Lilies */}
      {species === 'white-lily' && (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <path
                d="M0,0 C-7,-12 -8,-28 0,-34 C8,-28 7,-12 0,0 Z"
                fill={color}
                stroke="rgba(160, 140, 110, 0.35)"
                strokeWidth="0.9"
              />
              <line x1="0" y1="-4" x2="0" y2="-23" stroke="#D8C27A" strokeWidth="1.1" opacity="0.65" />
            </g>
          ))}
          <circle cx="0" cy="0" r="5" fill="#9BB05C" />
          {[30, 100, 170, 240, 310].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <line x1="0" y1="0" x2="0" y2="-11" stroke="#E5D58E" strokeWidth="1" />
              <circle cx="0" cy="-11.5" r="1.6" fill="#C4782B" />
            </g>
          ))}
        </g>
      )}

      {/* Tulips */}
      {species === 'tulip' && (
        <g>
          <path d="M-12,8 C-17,-6 -13,-22 -4,-24 C0,-12 0,2 -12,8 Z" fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
          <path d="M12,8 C17,-6 13,-22 4,-24 C0,-12 0,2 12,8 Z" fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
          <path d="M-10,12 C-12,-4 -7,-25 0,-27 C7,-25 12,-4 10,12 C4,16 -4,16 -10,12 Z" fill={color} />
          <path d="M-5,10 C-6,-2 -3,-18 0,-21 C3,-18 6,-2 5,10 Z" fill="rgba(255,255,255,0.15)" />
        </g>
      )}

      {/* Carnations */}
      {species === 'carnation' && (
        <g>
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg})`}
              d="M-6,-4 L-8,-19 L-3,-22 L0,-18 L3,-22 L8,-19 L6,-4 Z"
              fill={color}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="9" fill={color} stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="4" fill="rgba(255,255,255,0.18)" />
        </g>
      )}

      {/* Baby's Breath */}
      {species === 'babys-breath' && (
        <g>
          <path d="M0,18 L0,-2 M0,6 L-12,-8 M0,4 L12,-9 M0,10 L-10,2 M0,8 L11,1" stroke="#4D7048" strokeWidth="1.2" fill="none" />
          {[
            [-12, -9],
            [-6, -15],
            [2, -16],
            [12, -10],
            [11, 1],
            [-10, 2],
            [0, -4],
            [-15, -2],
          ].map(([bx, by], i) => (
            <g key={i} transform={`translate(${bx}, ${by})`}>
              <circle cx="0" cy="0" r="4.2" fill={color} opacity="0.95" />
              <circle cx="0" cy="0" r="1.4" fill="#E8D89A" />
            </g>
          ))}
        </g>
      )}

      {/* Sunflowers */}
      {species === 'sunflower' && (
        <g>
          {Array.from({ length: 16 }).map((_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 22.5})`}
              d="M-3.5,-8 L0,-27 L3.5,-8 Z"
              fill={color}
              stroke="#B46D12"
              strokeWidth="0.5"
            />
          ))}
          <circle cx="0" cy="0" r="11" fill="#462812" />
          <circle cx="0" cy="0" r="7.5" fill="#2D180A" stroke="#6E4420" strokeWidth="1" strokeDasharray="2 2" />
        </g>
      )}

      {/* Peonies */}
      {species === 'peony' && (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              transform={`rotate(${deg})`}
              cx="0"
              cy="-12"
              rx="12"
              ry="13"
              fill={color}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="0.8"
            />
          ))}
          <circle cx="0" cy="0" r="13" fill={color} />
          <path d="M-9,-3 C-5,-12 7,-12 10,-2 C11,7 2,11 -4,9 C-9,7 -11,2 -9,-3 Z" fill="rgba(255,255,255,0.2)" />
          <circle cx="0" cy="0" r="4.5" fill="#F0C76B" />
        </g>
      )}

      {/* Seasonal Poinsettia */}
      {species === 'seasonal' && (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg})`}
              d="M0,0 C-8,-10 -8,-22 0,-28 C8,-22 8,-10 0,0 Z"
              fill={color}
              stroke="rgba(0,0,0,0.2)"
              strokeWidth="0.7"
            />
          ))}
          {[30, 90, 150, 210, 270, 330].map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg})`}
              d="M0,0 C-5,-7 -5,-15 0,-20 C5,-15 5,-7 0,0 Z"
              fill={color}
              opacity="0.88"
            />
          ))}
          <circle cx="-2" cy="-1.5" r="2.2" fill="#E8BF52" />
          <circle cx="2" cy="-1" r="2" fill="#E8BF52" />
          <circle cx="0" cy="2" r="2.1" fill="#D4A238" />
        </g>
      )}
    </g>
  );
}

export const BouquetPreview: React.FC<BouquetPreviewProps> = ({
  bouquet,
  compact = false,
  className = '',
}) => {
  const wrap = WRAPPING_PAPERS.find((w) => w.id === bouquet.wrappingPaper) ?? WRAPPING_PAPERS[0];
  const ribbon = RIBBON_COLORS.find((r) => r.hex === bouquet.ribbonColor) ?? {
    name: 'Custom',
    hex: bouquet.ribbonColor || '#7C101B',
    darkHex: '#3B080D',
  };

  // Expand flower selections into individual placed blooms
  const bloomList: { species: FlowerSpeciesId; color: string }[] = [];
  for (const item of bouquet.flowers) {
    for (let i = 0; i < item.count; i++) {
      bloomList.push({ species: item.species, color: item.color });
    }
  }

  // Sort so lilies & large blooms sit cleanly, baby's breath accents around
  const ordered = [...bloomList].sort((a, b) => {
    const weight = (s: FlowerSpeciesId) =>
      s === 'babys-breath' ? 2 : s === 'white-lily' || s === 'sunflower' ? 0 : 1;
    return weight(a.species) - weight(b.species);
  });

  const total = ordered.length;
  const placedBlooms: PlacedBloom[] = ordered.map((item, idx) => {
    const progress = total <= 1 ? 0.5 : idx / (total - 1);
    const r1 = seededOffset(idx, 1);
    const r2 = seededOffset(idx, 2);

    let x = 200;
    let y = 175;
    let scale = 1;
    let rotate = (r1 - 0.5) * 32;

    if (bouquet.arrangement === 'classic-round') {
      const ring = idx < Math.ceil(total * 0.35) ? 0 : 1;
      const angle = (idx * 2.39996) + 0.4; // Golden angle spiral dome!
      const radius = ring === 0 ? 18 + r1 * 28 : 42 + r1 * 56;
      x = 200 + Math.cos(angle) * radius * 1.15;
      y = 172 + Math.sin(angle) * radius * 0.78 - (ring === 0 ? 10 : 0);
      scale = item.species === 'babys-breath' ? 0.92 : 0.92 + r2 * 0.22;
    } else if (bouquet.arrangement === 'cascading') {
      const angle = -Math.PI * 0.85 + progress * Math.PI * 1.15;
      const dist = 25 + (idx % 4) * 26 + r1 * 18;
      x = 195 + Math.cos(angle) * dist * 1.15 + (progress - 0.3) * 28;
      y = 155 + Math.sin(angle) * dist * 0.95 + progress * 48;
      scale = 0.88 + r2 * 0.24;
    } else if (bouquet.arrangement === 'hand-tied') {
      const angle = idx * 2.39996;
      const radius = 14 + Math.sqrt(progress) * 70;
      x = 200 + Math.cos(angle) * radius * 0.95;
      y = 185 + Math.sin(angle) * radius * 0.65;
      scale = 0.86 + r2 * 0.18;
    } else {
      // tall-architectural
      const spreadX = (r1 - 0.5) * 145;
      const heightY = 100 + progress * 115 + (r2 - 0.5) * 24;
      x = 200 + spreadX;
      y = heightY;
      scale = 0.9 + (1 - progress) * 0.18;
    }

    return {
      species: item.species,
      color: item.color,
      x,
      y,
      scale,
      rotate,
      layer: idx,
    };
  });

  const hasFoliage = (f: BouquetConfig['foliage'][number]) => bouquet.foliage.includes(f);
  const arrangementLabel =
    BOUQUET_ARRANGEMENTS.find((a) => a.id === bouquet.arrangement)?.name ?? 'Custom Bouquet';

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 400 440"
        className={`w-full select-none ${compact ? 'max-h-[260px]' : 'max-h-[470px]'}`}
        role="img"
        aria-label={`Custom Christmas bouquet in ${arrangementLabel} style with ${total} blooms`}
      >
        <defs>
          <linearGradient id="wrapFrontGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={wrap.primaryHex} />
            <stop offset="100%" stopColor={wrap.secondaryHex} />
          </linearGradient>
          <linearGradient id="wrapBackGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={wrap.secondaryHex} />
            <stop offset="100%" stopColor="#120406" />
          </linearGradient>
          <radialGradient id="bouquetGlow" cx="50%" cy="42%" r="50%">
            <stop offset="0%" stopColor="rgba(246, 200, 122, 0.22)" />
            <stop offset="100%" stopColor="rgba(246, 200, 122, 0)" />
          </radialGradient>
        </defs>

        {/* Warm candlelight halo behind bouquet */}
        <circle cx="200" cy="185" r="170" fill="url(#bouquetGlow)" />

        {/* Back Wrapping Paper Wings */}
        <path
          d="M78,162 L135,76 L200,98 L265,76 L322,162 L242,320 L158,320 Z"
          fill="url(#wrapBackGrad)"
          stroke={wrap.trimHex}
          strokeWidth="2.5"
        />
        {/* Tartan pattern accent when selected */}
        {bouquet.wrappingPaper === 'tartan-crimson' && (
          <g opacity="0.28">
            <path d="M95,155 L305,155 M110,200 L290,200 M160,90 L160,310 M240,90 L240,310" stroke="#E5C37A" strokeWidth="3" />
          </g>
        )}

        {/* Back Decorative Foliage */}
        {hasFoliage('noble-fir') && (
          <g opacity="0.92">
            {[-48, -28, -10, 10, 28, 48].map((deg, i) => (
              <g key={i} transform={`translate(200, 215) rotate(${deg})`}>
                <path d="M0,0 L-6,-115 L0,-138 L6,-115 Z" fill="#173823" />
                {[-30, -50, -70, -90, -110].map((ly) => (
                  <path
                    key={ly}
                    d={`M0,${ly} L-16,${ly - 12} M0,${ly} L16,${ly - 12}`}
                    stroke="#285838"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                ))}
              </g>
            ))}
          </g>
        )}

        {hasFoliage('eucalyptus') && (
          <g opacity="0.9">
            {[-58, 56].map((deg, idx) => (
              <g key={idx} transform={`translate(200, 215) rotate(${deg})`}>
                <line x1="0" y1="0" x2="0" y2="-135" stroke="#537265" strokeWidth="2" />
                {[-25, -45, -65, -85, -105, -122].map((ly, j) => (
                  <g key={j}>
                    <ellipse cx="-10" cy={ly} rx="8" ry="5" fill="#7D9E91" transform={`rotate(-20 -10 ${ly})`} />
                    <ellipse cx="10" cy={ly - 8} rx="8" ry="5" fill="#6B8E80" transform={`rotate(20 10 ${ly - 8})`} />
                  </g>
                ))}
              </g>
            ))}
          </g>
        )}

        {hasFoliage('dusty-miller') && (
          <g opacity="0.85">
            {[-38, 38].map((deg, i) => (
              <g key={i} transform={`translate(200, 200) rotate(${deg})`}>
                <path
                  d="M0,0 C-14,-35 -20,-75 -6,-102 C2,-88 8,-85 16,-98 C12,-60 12,-28 0,0 Z"
                  fill="#A8B8B5"
                  stroke="#D3DFDD"
                  strokeWidth="0.8"
                />
              </g>
            ))}
          </g>
        )}

        {/* Placed Flower Blooms */}
        {placedBlooms.length === 0 ? (
          <text
            x="200"
            y="175"
            textAnchor="middle"
            fill="#FAF4E8"
            opacity="0.7"
            fontSize="14"
            fontFamily="Lora, serif"
          >
            Tap flowers to begin your bouquet
          </text>
        ) : (
          placedBlooms.map((b, i) => renderBloomSvg(b, i))
        )}

        {/* Front Holly & Red Berries Accent */}
        {hasFoliage('holly-berries') && (
          <g>
            {[
              { x: 122, y: 208, r: -25 },
              { x: 278, y: 204, r: 28 },
              { x: 200, y: 242, r: 5 },
            ].map((spot, i) => (
              <g key={i} transform={`translate(${spot.x}, ${spot.y}) rotate(${spot.r})`}>
                <path d="M0,0 Q-16,-14 -28,-4 Q-16,10 0,0 Z" fill="#184226" />
                <path d="M0,0 Q16,-14 28,-4 Q16,10 0,0 Z" fill="#215433" />
                <circle cx="-4" cy="-2" r="4.2" fill="#AE1624" />
                <circle cx="4" cy="-3" r="4" fill="#92101B" />
                <circle cx="0" cy="3" r="3.8" fill="#C42231" />
              </g>
            ))}
          </g>
        )}

        {/* Pinecones */}
        {hasFoliage('pinecones') && (
          <g>
            {[
              { x: 138, y: 235, r: -18 },
              { x: 262, y: 235, r: 18 },
            ].map((pc, i) => (
              <g key={i} transform={`translate(${pc.x}, ${pc.y}) rotate(${pc.r})`}>
                <ellipse cx="0" cy="0" rx="11" ry="15" fill="#5C3A21" stroke="#3B2311" strokeWidth="1" />
                <path d="M-8,-6 Q0,-10 8,-6 M-9,0 Q0,-4 9,0 M-8,6 Q0,2 8,6" stroke="#8C603E" strokeWidth="1.5" fill="none" />
              </g>
            ))}
          </g>
        )}

        {/* Front Layered Wrapping Paper Folds */}
        <path
          d="M74,195 L162,322 L238,322 L326,195 L235,248 L200,262 L165,248 Z"
          fill="url(#wrapFrontGrad)"
          stroke={wrap.trimHex}
          strokeWidth="2.4"
        />
        {/* Left & Right Fold Highlights */}
        <path
          d="M74,195 L162,322 L195,260 L145,232 Z"
          fill="rgba(255,255,255,0.06)"
        />
        <path
          d="M326,195 L238,322 L205,260 L255,232 Z"
          fill="rgba(0,0,0,0.16)"
        />
        {/* Lower Stem Cone */}
        <path
          d="M162,322 L176,412 L224,412 L238,322 Z"
          fill={wrap.secondaryHex}
          stroke={wrap.trimHex}
          strokeWidth="1.6"
        />

        {/* Ribbon Band & Bow */}
        <rect x="158" y="302" width="84" height="22" rx="4" fill={ribbon.hex} stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />

        {bouquet.ribbonStyle === 'velvet-bow' && (
          <g transform="translate(200, 314)">
            <path d="M-6,4 L-38,76 L-18,68 L-8,78 L0,8 Z" fill={ribbon.darkHex} />
            <path d="M6,4 L38,76 L18,68 L8,78 L0,8 Z" fill={ribbon.hex} />
            <path d="M-4,0 C-42,-30 -64,-2 -44,18 C-28,32 -10,16 -4,3 Z" fill={ribbon.hex} stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
            <path d="M4,0 C42,-30 64,-2 44,18 C28,32 10,16 4,3 Z" fill={ribbon.hex} stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
            <ellipse cx="0" cy="2" rx="11" ry="9" fill={ribbon.darkHex} stroke="rgba(255,255,255,0.24)" strokeWidth="0.8" />
          </g>
        )}

        {bouquet.ribbonStyle === 'silk-tails' && (
          <g transform="translate(200, 314)">
            <path d="M-8,4 C-22,36 -36,68 -48,96 L-28,88 L-16,100 L-2,8 Z" fill={ribbon.hex} />
            <path d="M8,4 C22,36 36,68 48,96 L28,88 L16,100 L2,8 Z" fill={ribbon.darkHex} />
            <path d="M-3,0 C-32,-20 -46,-2 -32,12 C-20,22 -7,10 -3,2 Z" fill={ribbon.hex} />
            <path d="M3,0 C32,-20 46,-2 32,12 C20,22 7,10 3,2 Z" fill={ribbon.hex} />
            <ellipse cx="0" cy="1" rx="9" ry="7" fill={ribbon.darkHex} />
          </g>
        )}

        {bouquet.ribbonStyle === 'twine-tag' && (
          <g transform="translate(200, 312)">
            <path d="M-42,-4 Q0,6 42,-4 M-42,3 Q0,11 42,3" stroke="#C8A979" strokeWidth="2.4" fill="none" />
            <path d="M-3,4 L-20,44 M3,4 L18,46" stroke="#C8A979" strokeWidth="2" />
            <circle cx="0" cy="4" r="5" fill="#A68253" />
          </g>
        )}

        {bouquet.ribbonStyle === 'double-organza' && (
          <g transform="translate(200, 314)">
            <path d="M-5,5 L-34,74 L-12,68 L-4,76 Z" fill={ribbon.darkHex} />
            <path d="M5,5 L34,74 L12,68 L4,76 Z" fill={ribbon.hex} />
            <path d="M-4,0 C-48,-32 -70,-2 -48,20 C-30,34 -10,16 -4,3 Z" fill={ribbon.hex} opacity="0.82" />
            <path d="M4,0 C48,-32 70,-2 48,20 C30,34 10,16 4,3 Z" fill={ribbon.hex} opacity="0.82" />
            <path d="M-4,0 C-30,-18 -44,-2 -28,12 C-16,22 -6,10 -4,2 Z" fill={ribbon.darkHex} />
            <path d="M4,0 C30,-18 44,-2 28,12 C16,22 6,10 4,2 Z" fill={ribbon.darkHex} />
            <ellipse cx="0" cy="2" rx="10" ry="8" fill={ribbon.hex} stroke="#D4AF6A" strokeWidth="0.9" />
          </g>
        )}

        {/* Small Hanging Greeting Card / Tag */}
        {bouquet.showTag && (
          <g transform="translate(256, 336) rotate(8)">
            <line x1="-18" y1="-16" x2="0" y2="2" stroke="#D4AF6A" strokeWidth="1.4" />
            <rect x="-14" y="0" width="54" height="72" rx="4" fill="#F6EBDA" stroke="#C5A36E" strokeWidth="1.4" />
            <circle cx="13" cy="8" r="2.6" fill="#7A121C" />
            {bouquet.tagMotif === 'tree' && (
              <path d="M13,17 L2,34 L8,34 L1,46 L25,46 L18,34 L24,34 Z" fill="#1F462E" />
            )}
            {bouquet.tagMotif === 'heart' && (
              <path d="M13,44 C13,44 2,36 2,27 C2,22 6,19 10,21 C12,22 13,24 13,24 C13,24 14,22 16,21 C20,19 24,22 24,27 C24,36 13,44 13,44 Z" fill="#8E111E" />
            )}
            {bouquet.tagMotif === 'snowflake' && (
              <g stroke="#4E6D7E" strokeWidth="1.6" strokeLinecap="round">
                <line x1="13" y1="20" x2="13" y2="44" />
                <line x1="3" y1="26" x2="23" y2="38" />
                <line x1="3" y1="38" x2="23" y2="26" />
              </g>
            )}
            {bouquet.tagMotif === 'star' && (
              <path d="M13,18 L16,28 L26,31 L16,34 L13,44 L10,34 L0,31 L10,28 Z" fill="#C89E52" />
            )}
            <text
              x="13"
              y="60"
              textAnchor="middle"
              fill="#3B2314"
              fontSize="6.5"
              fontFamily="Lora, serif"
              fontWeight="600"
            >
              {(bouquet.tagMessage || 'With Love').slice(0, 14)}
            </text>
          </g>
        )}
      </svg>

      {!compact && (
        <div className="mt-2 text-center text-xs text-[#E8D7B9]/75">
          <span>{arrangementLabel}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span className="tabular-nums">{total} {total === 1 ? 'stem' : 'stems'}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span>
            {FLOWER_CATALOG.filter((c) => bouquet.flowers.some((f) => f.species === c.species && f.count > 0))
              .map((c) => c.name)
              .slice(0, 3)
              .join(', ') || 'Select blooms'}
          </span>
        </div>
      )}
    </div>
  );
};
