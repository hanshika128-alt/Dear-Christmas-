import React, { useState } from 'react';
import { ArrowRight, Flower2, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import {
  BOUQUET_ARRANGEMENTS,
  FLOWER_CATALOG,
  FOLIAGE_OPTIONS,
  RIBBON_COLORS,
  RIBBON_STYLES,
  WRAPPING_PAPERS,
} from '../data/presets';
import {
  BouquetConfig,
  FlowerSpeciesId,
  FoliageId,
  PageRoute,
  TagMotifId,
} from '../types/gift';
import { BouquetPreview } from './BouquetPreview';

interface BouquetDesignerProps {
  bouquet: BouquetConfig;
  onChange: (next: BouquetConfig) => void;
  onNavigate: (route: PageRoute) => void;
}

type DesignerTab = 'flowers' | 'wrap' | 'foliage';

function MiniFlowerSwatch({ species, color }: { species: FlowerSpeciesId; color: string }) {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
      {species === 'white-lily' ? (
        <g transform="translate(20,20)">
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <ellipse key={d} transform={`rotate(${d})`} cx="0" cy="-9" rx="3.8" ry="8" fill={color} stroke="#9E8B6E" strokeWidth="0.6" />
          ))}
          <circle cx="0" cy="0" r="3" fill="#C49A3A" />
        </g>
      ) : species === 'babys-breath' ? (
        <g transform="translate(20,20)">
          <path d="M0,12 L0,0 M0,4 L-7,-5 M0,4 L7,-5" stroke="#4D7048" strokeWidth="1.2" />
          {[[-7, -5], [0, -8], [7, -5], [-4, 2], [5, 2]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill={color} />
          ))}
        </g>
      ) : species === 'sunflower' ? (
        <g transform="translate(20,20)">
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse key={i} transform={`rotate(${i * 30})`} cx="0" cy="-10" rx="2.4" ry="6" fill={color} />
          ))}
          <circle cx="0" cy="0" r="6" fill="#3B200E" />
        </g>
      ) : species === 'seasonal' ? (
        <g transform="translate(20,20)">
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <path key={d} transform={`rotate(${d})`} d="M0,0 C-4,-6 -4,-13 0,-16 C4,-13 4,-6 0,0 Z" fill={color} />
          ))}
          <circle cx="0" cy="0" r="2.5" fill="#E8BF52" />
        </g>
      ) : (
        <g transform="translate(20,20)">
          <circle cx="0" cy="0" r="13" fill={color} stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
          <circle cx="-1" cy="-1" r="7" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}

export const BouquetDesigner: React.FC<BouquetDesignerProps> = ({
  bouquet,
  onChange,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<DesignerTab>('flowers');
  const [focusedSpecies, setFocusedSpecies] = useState<FlowerSpeciesId>('red-rose');

  const update = (patch: Partial<BouquetConfig>) => {
    onChange({ ...bouquet, ...patch });
  };

  const getFlowerSelection = (species: FlowerSpeciesId) => {
    const existing = bouquet.flowers.find((f) => f.species === species);
    const catalog = FLOWER_CATALOG.find((c) => c.species === species)!;
    return existing ?? { species, count: 0, color: catalog.defaultColor };
  };

  const totalStems = bouquet.flowers.reduce((sum, f) => sum + f.count, 0);

  const setFlowerCount = (species: FlowerSpeciesId, nextCount: number) => {
    const clamped = Math.max(0, Math.min(12, nextCount));
    const existing = bouquet.flowers.find((f) => f.species === species);
    const catalog = FLOWER_CATALOG.find((c) => c.species === species)!;

    let nextFlowers = bouquet.flowers.filter((f) => f.species !== species);
    if (clamped > 0) {
      nextFlowers = [
        ...nextFlowers,
        {
          species,
          count: clamped,
          color: existing?.color ?? catalog.defaultColor,
        },
      ];
    }
    update({ flowers: nextFlowers });
  };

  const setFlowerColor = (species: FlowerSpeciesId, hex: string) => {
    const existing = bouquet.flowers.find((f) => f.species === species);
    if (existing) {
      update({
        flowers: bouquet.flowers.map((f) =>
          f.species === species ? { ...f, color: hex } : f
        ),
      });
    } else {
      update({
        flowers: [...bouquet.flowers, { species, count: 2, color: hex }],
      });
    }
  };

  const toggleFoliage = (id: FoliageId) => {
    const exists = bouquet.foliage.includes(id);
    update({
      foliage: exists
        ? bouquet.foliage.filter((f) => f !== id)
        : [...bouquet.foliage, id],
    });
  };

  const applyStemPreset = (mode: 'petite' | 'classic' | 'grand') => {
    if (mode === 'petite') {
      update({
        flowers: [
          { species: 'red-rose', count: 3, color: '#8E111E' },
          { species: 'white-rose', count: 2, color: '#FBF7EE' },
          { species: 'babys-breath', count: 2, color: '#FFFFFF' },
        ],
        arrangement: 'hand-tied',
      });
    } else if (mode === 'classic') {
      update({
        flowers: [
          { species: 'red-rose', count: 5, color: '#8E111E' },
          { species: 'white-lily', count: 2, color: '#FFFDF8' },
          { species: 'babys-breath', count: 4, color: '#FFFFFF' },
          { species: 'seasonal', count: 2, color: '#9E1420' },
        ],
        arrangement: 'classic-round',
      });
    } else {
      update({
        flowers: [
          { species: 'red-rose', count: 7, color: '#8E111E' },
          { species: 'white-lily', count: 3, color: '#FFFDF8' },
          { species: 'peony', count: 3, color: '#E6B3BA' },
          { species: 'babys-breath', count: 6, color: '#FFFFFF' },
          { species: 'seasonal', count: 3, color: '#9E1420' },
        ],
        arrangement: 'cascading',
      });
    }
  };

  const activeCatalogItem =
    FLOWER_CATALOG.find((c) => c.species === focusedSpecies) ?? FLOWER_CATALOG[0];
  const activeSelection = getFlowerSelection(focusedSpecies);

  return (
    <div className="animate-view-enter mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#D4AF6A] uppercase">
            Custom Bouquet Designer
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Arrange Your Winter Blooms
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => applyStemPreset('classic')}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/40 bg-[#2B080D] px-4 py-2 text-sm text-[#E8D7B9] transition-colors hover:bg-[#490E16]"
          >
            <RotateCcw className="h-4 w-4 text-[#E8C988]" />
            <span>Classic Holiday Mix</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('envelope')}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A] bg-[#7A121C] px-5 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#911723]"
          >
            <span>Seal Envelope</span>
            <ArrowRight className="h-4 w-4 text-[#EDD399]" />
          </button>
        </div>
      </div>

      {/* 2-Column Studio Workspace */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
        {/* Left Interactive Visual Controls */}
        <div className="rounded-xl border border-[#D4AF6A]/25 bg-[#25070B]/95 p-4 sm:p-5 md:col-span-6 lg:col-span-6">
          {/* Tabs */}
          <div className="mb-5 grid grid-cols-3 gap-1.5 rounded-lg bg-[#160406] p-1">
            {[
              { id: 'flowers' as const, label: 'Flowers & Stems' },
              { id: 'wrap' as const, label: 'Wrap & Ribbon' },
              { id: 'foliage' as const, label: 'Foliage & Tag' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] rounded-md px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#7A121C] text-[#FAF4E8]'
                    : 'text-[#E8D7B9]/75 hover:text-[#FAF4E8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Visual Flower Selector */}
          {activeTab === 'flowers' && (
            <div className="space-y-5">
              {/* Quick Fullness & Arrangement Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D4AF6A]/20 bg-[#160406] px-3.5 py-2.5">
                <span className="text-xs text-[#E8D7B9]/80">
                  Total stems: <strong className="tabular-nums text-[#E8C988]">{totalStems}</strong>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'petite' as const, label: 'Petite (7)' },
                    { id: 'classic' as const, label: 'Classic (13)' },
                    { id: 'grand' as const, label: 'Grand (22)' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyStemPreset(p.id)}
                      className="min-h-[36px] rounded border border-[#D4AF6A]/30 bg-[#2B080D] px-2.5 py-1 text-[11px] font-medium text-[#E8D7B9] hover:border-[#D4AF6A] hover:text-[#FAF4E8]"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Flower Shade Selector */}
              <div className="rounded-lg border border-[#D4AF6A]/30 bg-[#1A0508] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-[#E8C988]">
                      Shade for {activeCatalogItem.name}
                    </p>
                    <p className="text-[11px] text-[#E8D7B9]/65">
                      {activeCatalogItem.seasonNote}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {activeCatalogItem.colors.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        title={c.name}
                        onClick={() => setFlowerColor(activeCatalogItem.species, c.hex)}
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          activeSelection.color.toLowerCase() === c.hex.toLowerCase()
                            ? 'scale-110 border-[#EDD399] shadow-[0_0_10px_rgba(237,211,153,0.5)]'
                            : 'border-white/25 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Grid of All 10 Flowers */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {FLOWER_CATALOG.map((item) => {
                  const sel = getFlowerSelection(item.species);
                  const isFocused = focusedSpecies === item.species;
                  return (
                    <div
                      key={item.species}
                      onClick={() => setFocusedSpecies(item.species)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 transition-all ${
                        sel.count > 0
                          ? 'border-[#D4AF6A]/65 bg-[#33090F]'
                          : isFocused
                            ? 'border-[#D4AF6A]/45 bg-[#22060A]'
                            : 'border-[#D4AF6A]/15 bg-[#160406] hover:border-[#D4AF6A]/40'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <MiniFlowerSwatch species={item.species} color={sel.color} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#FAF4E8]">
                            {item.name}
                          </p>
                          <p className="truncate text-[11px] text-[#E8D7B9]/65">
                            {sel.count > 0 ? `${sel.count} in bouquet` : item.seasonNote}
                          </p>
                        </div>
                      </div>

                      {/* Tactile Touch Steppers */}
                      <div
                        className="flex shrink-0 items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setFocusedSpecies(item.species);
                            setFlowerCount(item.species, sel.count - 1);
                          }}
                          disabled={sel.count === 0}
                          aria-label={`Remove ${item.name}`}
                          className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#D4AF6A]/25 bg-[#1B0508] text-[#FAF4E8] disabled:opacity-30 hover:bg-[#490E16]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums text-[#E8C988]">
                          {sel.count}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setFocusedSpecies(item.species);
                            setFlowerCount(item.species, sel.count + 1);
                          }}
                          aria-label={`Add ${item.name}`}
                          className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#D4AF6A]/35 bg-[#7A121C] text-[#FAF4E8] hover:bg-[#951925]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bouquet Arrangement Geometry */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Bouquet Arrangement Silhouette
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BOUQUET_ARRANGEMENTS.map((arr) => (
                    <button
                      key={arr.id}
                      type="button"
                      onClick={() => update({ arrangement: arr.id })}
                      className={`min-h-[54px] rounded-lg border p-2.5 text-left transition-all ${
                        bouquet.arrangement === arr.id
                          ? 'border-[#D4AF6A] bg-[#3E0C12]'
                          : 'border-[#D4AF6A]/20 bg-[#160406] hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#FAF4E8]">
                        {arr.name}
                      </span>
                      <span className="block text-[11px] text-[#E8D7B9]/70">
                        {arr.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Wrapping Paper & Ribbon */}
          {activeTab === 'wrap' && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Wrapping Paper
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {WRAPPING_PAPERS.map((wp) => (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => update({ wrappingPaper: wp.id })}
                      className={`flex min-h-[52px] items-center gap-3 rounded-lg border p-2.5 text-left transition-all ${
                        bouquet.wrappingPaper === wp.id
                          ? 'border-[#D4AF6A] bg-[#3E0C12]'
                          : 'border-[#D4AF6A]/20 bg-[#160406] hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      <span
                        className="h-8 w-8 shrink-0 rounded-md border-2"
                        style={{
                          background: `linear-gradient(135deg, ${wp.primaryHex}, ${wp.secondaryHex})`,
                          borderColor: wp.trimHex,
                        }}
                      />
                      <span className="text-xs font-medium text-[#FAF4E8]">{wp.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Ribbon Colour
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {RIBBON_COLORS.map((rc) => (
                    <button
                      key={rc.hex}
                      type="button"
                      onClick={() => update({ ribbonColor: rc.hex })}
                      className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-all ${
                        bouquet.ribbonColor === rc.hex
                          ? 'border-[#D4AF6A] bg-[#3E0C12] text-[#FAF4E8]'
                          : 'border-[#D4AF6A]/20 bg-[#160406] text-[#E8D7B9]/80'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-white/25"
                        style={{ backgroundColor: rc.hex }}
                      />
                      <span className="truncate">{rc.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Ribbon Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {RIBBON_STYLES.map((rs) => (
                    <button
                      key={rs.id}
                      type="button"
                      onClick={() => update({ ribbonStyle: rs.id })}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                        bouquet.ribbonStyle === rs.id
                          ? 'border-[#D4AF6A] bg-[#7A121C] text-[#FAF4E8]'
                          : 'border-[#D4AF6A]/20 bg-[#160406] text-[#E8D7B9]/80 hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      {rs.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Decorative Foliage & Greeting Tag */}
          {activeTab === 'foliage' && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Seasonal Foliage & Botanicals
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {FOLIAGE_OPTIONS.map((fol) => {
                    const active = bouquet.foliage.includes(fol.id);
                    return (
                      <button
                        key={fol.id}
                        type="button"
                        onClick={() => toggleFoliage(fol.id)}
                        className={`flex min-h-[48px] items-center justify-between rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-all ${
                          active
                            ? 'border-[#D4AF6A] bg-[#193524] text-[#FAF4E8]'
                            : 'border-[#D4AF6A]/20 bg-[#160406] text-[#E8D7B9]/75 hover:border-[#D4AF6A]/55'
                        }`}
                      >
                        <span>{fol.name}</span>
                        <span className="text-[11px] text-[#E8C988]">
                          {active ? 'Included' : 'Add'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Greeting Card Tag */}
              <div className="rounded-xl border border-[#D4AF6A]/25 bg-[#160406] p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#FAF4E8]">Hanging Bouquet Gift Tag</p>
                    <p className="text-xs text-[#E8D7B9]/70">
                      Attach a miniature kraft greeting card to the ribbon
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => update({ showTag: !bouquet.showTag })}
                    className={`min-h-[40px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      bouquet.showTag
                        ? 'border-[#D4AF6A] bg-[#7A121C] text-[#FAF4E8]'
                        : 'border-[#D4AF6A]/25 bg-[#25070B] text-[#E8D7B9]'
                    }`}
                  >
                    {bouquet.showTag ? 'Visible' : 'Hidden'}
                  </button>
                </div>

                {bouquet.showTag && (
                  <>
                    <div>
                      <label className="mb-1.5 block text-xs text-[#E8C988]">
                        Tag Message (short)
                      </label>
                      <input
                        type="text"
                        maxLength={22}
                        value={bouquet.tagMessage}
                        onChange={(e) => update({ tagMessage: e.target.value })}
                        placeholder="Merry Christmas"
                        className="min-h-[44px] w-full rounded-lg border border-[#D4AF6A]/30 bg-[#25070B] px-3 py-2 text-sm text-[#FAF4E8] focus:border-[#D4AF6A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs text-[#E8C988]">
                        Tag Motif
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {(
                          [
                            { id: 'tree', label: 'Tree' },
                            { id: 'heart', label: 'Heart' },
                            { id: 'snowflake', label: 'Snow' },
                            { id: 'star', label: 'Star' },
                          ] as { id: TagMotifId; label: string }[]
                        ).map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => update({ tagMotif: m.id })}
                            className={`min-h-[42px] rounded-lg border text-xs font-medium transition-colors ${
                              bouquet.tagMotif === m.id
                                ? 'border-[#D4AF6A] bg-[#7A121C] text-[#FAF4E8]'
                                : 'border-[#D4AF6A]/20 bg-[#25070B] text-[#E8D7B9]/80'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Live Bouquet Visual Preview */}
        <div className="md:sticky md:top-24 md:col-span-6 lg:col-span-6">
          <div className="rounded-2xl border border-[#D4AF6A]/30 bg-gradient-to-b from-[#2B080D] via-[#1B0508] to-[#120305] p-5 sm:p-8">
            <div className="mb-2 flex items-center justify-between text-xs text-[#E8D7B9]/75">
              <span className="flex items-center gap-1.5">
                <Flower2 className="h-3.5 w-3.5 text-[#E8C988]" />
                <span>Live Floral Arrangement</span>
              </span>
              <span className="tabular-nums">{totalStems} stems</span>
            </div>

            <BouquetPreview bouquet={bouquet} className="py-2" />

            {/* Active Bloom Summary Bar */}
            {bouquet.flowers.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-[#D4AF6A]/15 pt-4 text-xs text-[#E8D7B9]/80">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
                {bouquet.flowers.map((f, idx) => {
                  const label =
                    FLOWER_CATALOG.find((c) => c.species === f.species)?.name ?? f.species;
                  return (
                    <span key={f.species}>
                      {f.count}× {label}
                      {idx < bouquet.flowers.length - 1 ? ' ·' : ''}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
