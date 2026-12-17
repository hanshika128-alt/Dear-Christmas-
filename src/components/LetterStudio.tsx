import React, { useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Download,
  FileText,
  LayoutTemplate,
  Palette,
  PenLine,
  Sparkles,
  Type,
} from 'lucide-react';
import {
  INK_COLORS,
  LETTER_BORDERS,
  LETTER_DECORATIONS,
  LETTER_FONTS,
  LETTER_PAPERS,
  LETTER_TEMPLATES,
} from '../data/presets';
import { LetterConfig, LetterDecorationId, PageRoute } from '../types/gift';
import { downloadLetterImage, exportLetterPdf } from '../utils/canvasExporter';
import { LetterPreview } from './LetterPreview';

interface LetterStudioProps {
  letter: LetterConfig;
  onChange: (next: LetterConfig) => void;
  onNavigate: (route: PageRoute) => void;
  onNotify: (msg: string) => void;
}

type StudioTab = 'templates' | 'compose' | 'typography' | 'paper';

export const LetterStudio: React.FC<LetterStudioProps> = ({
  letter,
  onChange,
  onNavigate,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('compose');
  const [exporting, setExporting] = useState<'png' | 'pdf' | null>(null);

  const update = (patch: Partial<LetterConfig>) => {
    onChange({ ...letter, ...patch });
  };

  const toggleDecoration = (id: LetterDecorationId) => {
    const exists = letter.decorations.includes(id);
    update({
      decorations: exists
        ? letter.decorations.filter((d) => d !== id)
        : [...letter.decorations, id],
    });
  };

  const handleDownloadPng = async () => {
    try {
      setExporting('png');
      await downloadLetterImage(letter);
      onNotify('Letter saved as a high-resolution image.');
    } catch {
      onNotify('Unable to export image on this browser.');
    } finally {
      setExporting(null);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      setExporting('pdf');
      await exportLetterPdf(letter);
      onNotify('Letter exported as PDF.');
    } catch {
      onNotify('Unable to export PDF on this browser.');
    } finally {
      setExporting(null);
    }
  };

  const tabs: { id: StudioTab; label: string; icon: React.ReactNode }[] = [
    { id: 'templates', label: 'Templates', icon: <LayoutTemplate className="h-4 w-4" /> },
    { id: 'compose', label: 'Write', icon: <PenLine className="h-4 w-4" /> },
    { id: 'typography', label: 'Type', icon: <Type className="h-4 w-4" /> },
    { id: 'paper', label: 'Paper & Art', icon: <Palette className="h-4 w-4" /> },
  ];

  return (
    <div className="animate-view-enter mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Studio Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#D4AF6A] uppercase">
            Letter Creation Studio
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Craft Your Christmas Letter
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={exporting !== null}
            onClick={handleDownloadPng}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/45 bg-[#2B080D] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#490E16] disabled:opacity-50 whitespace-nowrap"
          >
            <Download className="h-4 w-4 text-[#E8C988]" />
            <span>{exporting === 'png' ? 'Rendering...' : 'Download PNG'}</span>
          </button>
          <button
            type="button"
            disabled={exporting !== null}
            onClick={handleDownloadPdf}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/45 bg-[#2B080D] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#490E16] disabled:opacity-50 whitespace-nowrap"
          >
            <FileText className="h-4 w-4 text-[#E8C988]" />
            <span>{exporting === 'pdf' ? 'Creating PDF...' : 'Export PDF'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('bouquet')}
            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A] bg-[#7A121C] px-5 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#911723] whitespace-nowrap"
          >
            <span>Design Bouquet</span>
            <ArrowRight className="h-4 w-4 text-[#EDD399]" />
          </button>
        </div>
      </div>

      {/* Main 2-Column Tablet & Desktop Workspace */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
        {/* Left Editor Panel */}
        <div className="rounded-xl border border-[#D4AF6A]/25 bg-[#25070B]/95 p-4 sm:p-5 md:col-span-5 lg:col-span-5">
          {/* Tab Switcher */}
          <div className="mb-5 grid grid-cols-4 gap-1.5 rounded-lg bg-[#160406] p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#7A121C] text-[#FAF4E8] shadow-sm'
                    : 'text-[#E8D7B9]/70 hover:text-[#FAF4E8]'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab 1: Templates */}
          {activeTab === 'templates' && (
            <div className="space-y-3">
              <p className="text-xs text-[#E8D7B9]/75">
                Choose a curated stationery style, then personalize every word and detail.
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1">
                {LETTER_TEMPLATES.map((tpl) => {
                  const isActive = letter.templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        onChange({
                          ...letter,
                          ...tpl.config,
                          recipientName: letter.recipientName,
                        });
                        onNotify(`Applied "${tpl.name}" template.`);
                      }}
                      className={`min-h-[60px] rounded-lg border p-3.5 text-left transition-all ${
                        isActive
                          ? 'border-[#D4AF6A] bg-[#3E0C12]'
                          : 'border-[#D4AF6A]/20 bg-[#1B0508] hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-editorial text-lg font-semibold text-[#FAF4E8]">
                          {tpl.name}
                        </span>
                        {isActive && (
                          <span className="text-xs font-medium text-[#E8C988]">Active</span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#E8D7B9]/75">{tpl.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2: Compose Text */}
          {activeTab === 'compose' && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E8C988]">
                  Recipient’s Name
                </label>
                <input
                  type="text"
                  value={letter.recipientName}
                  onChange={(e) => update({ recipientName: e.target.value })}
                  placeholder="e.g. Clara, Mom & Dad, Julian"
                  className="min-h-[44px] w-full rounded-lg border border-[#D4AF6A]/30 bg-[#160406] px-3.5 py-2.5 text-sm text-[#FAF4E8] placeholder-[#E8D7B9]/40 focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E8C988]">
                  Opening Greeting
                </label>
                <input
                  type="text"
                  value={letter.greeting}
                  onChange={(e) => update({ greeting: e.target.value })}
                  placeholder="Merry Christmas,"
                  className="min-h-[44px] w-full rounded-lg border border-[#D4AF6A]/30 bg-[#160406] px-3.5 py-2.5 text-sm text-[#FAF4E8] placeholder-[#E8D7B9]/40 focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-[#E8C988]">
                    Your Christmas Message
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      update({
                        body: 'May the quiet magic of Christmas bring warmth to your heart, gentle moments by the fire, and bright joy into the year ahead. Thank you for making every season brighter.',
                      })
                    }
                    className="flex items-center gap-1 text-xs text-[#E8C988]/80 underline decoration-[#D4AF6A]/40 underline-offset-2 hover:text-[#FAF4E8]"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Use warm prompt</span>
                  </button>
                </div>
                <textarea
                  rows={6}
                  value={letter.body}
                  onChange={(e) => update({ body: e.target.value })}
                  placeholder="Write your heartfelt holiday letter..."
                  className="w-full rounded-lg border border-[#D4AF6A]/30 bg-[#160406] px-3.5 py-2.5 text-sm leading-relaxed text-[#FAF4E8] placeholder-[#E8D7B9]/40 focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E8C988]">
                  Closing & Signature
                </label>
                <textarea
                  rows={2}
                  value={letter.signature}
                  onChange={(e) => update({ signature: e.target.value })}
                  placeholder="With all my love,\nEleanor"
                  className="w-full rounded-lg border border-[#D4AF6A]/30 bg-[#160406] px-3.5 py-2.5 text-sm text-[#FAF4E8] placeholder-[#E8D7B9]/40 focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E8C988]">
                  Date or Postscript (Optional)
                </label>
                <input
                  type="text"
                  value={letter.postscript}
                  onChange={(e) => update({ postscript: e.target.value })}
                  placeholder="December 25th · Sent with winter warmth"
                  className="min-h-[44px] w-full rounded-lg border border-[#D4AF6A]/30 bg-[#160406] px-3.5 py-2.5 text-sm text-[#FAF4E8] placeholder-[#E8D7B9]/40 focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Tab 3: Typography */}
          {activeTab === 'typography' && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Handwriting & Serif Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {LETTER_FONTS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => update({ font: f.id })}
                      className={`min-h-[58px] rounded-lg border px-3 py-2 text-left transition-all ${
                        letter.font === f.id
                          ? 'border-[#D4AF6A] bg-[#3E0C12]'
                          : 'border-[#D4AF6A]/20 bg-[#1B0508] hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      <span
                        className="block truncate text-lg text-[#FAF4E8]"
                        style={{ fontFamily: f.cssFamily }}
                      >
                        {f.sample}
                      </span>
                      <span className="text-[11px] text-[#E8D7B9]/70">{f.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-medium text-[#E8C988]">Font Size</label>
                  <span className="text-xs tabular-nums text-[#FAF4E8]">
                    {letter.fontSize}px
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => update({ fontSize: Math.max(14, letter.fontSize - 1) })}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#D4AF6A]/30 bg-[#160406] text-base text-[#FAF4E8] hover:bg-[#3A0B10]"
                    aria-label="Decrease font size"
                  >
                    −
                  </button>
                  <input
                    type="range"
                    min={14}
                    max={26}
                    value={letter.fontSize}
                    onChange={(e) => update({ fontSize: Number(e.target.value) })}
                    className="h-2 w-full cursor-pointer accent-[#D4AF6A]"
                  />
                  <button
                    type="button"
                    onClick={() => update({ fontSize: Math.min(26, letter.fontSize + 1) })}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#D4AF6A]/30 bg-[#160406] text-base text-[#FAF4E8] hover:bg-[#3A0B10]"
                    aria-label="Increase font size"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Alignment */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Text Alignment
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'left' as const, label: 'Left', icon: <AlignLeft className="h-4 w-4" /> },
                    { id: 'center' as const, label: 'Center', icon: <AlignCenter className="h-4 w-4" /> },
                    { id: 'right' as const, label: 'Right', icon: <AlignRight className="h-4 w-4" /> },
                  ].map((al) => (
                    <button
                      key={al.id}
                      type="button"
                      onClick={() => update({ alignment: al.id })}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg border text-xs font-medium transition-colors ${
                        letter.alignment === al.id
                          ? 'border-[#D4AF6A] bg-[#7A121C] text-[#FAF4E8]'
                          : 'border-[#D4AF6A]/20 bg-[#1B0508] text-[#E8D7B9]/80 hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      {al.icon}
                      <span>{al.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Ink Colour */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Ink Colour
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  {INK_COLORS.map((ink) => (
                    <button
                      key={ink.hex}
                      type="button"
                      onClick={() => update({ textColor: ink.hex })}
                      title={ink.name}
                      className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition-all ${
                        letter.textColor.toLowerCase() === ink.hex.toLowerCase()
                          ? 'border-[#D4AF6A] bg-[#3E0C12] text-[#FAF4E8]'
                          : 'border-[#D4AF6A]/20 bg-[#1B0508] text-[#E8D7B9]/80'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/30"
                        style={{ backgroundColor: ink.hex }}
                      />
                      <span>{ink.name}</span>
                    </button>
                  ))}
                  <label className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF6A]/25 bg-[#1B0508] px-3 py-1.5 text-xs text-[#E8D7B9]">
                    <input
                      type="color"
                      value={letter.textColor}
                      onChange={(e) => update({ textColor: e.target.value })}
                      className="h-5 w-5 cursor-pointer bg-transparent"
                    />
                    <span>Custom</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Paper, Borders & Decorations */}
          {activeTab === 'paper' && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Stationery Paper Texture
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {LETTER_PAPERS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => update({ paper: p.id })}
                      className={`flex min-h-[48px] items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                        letter.paper === p.id
                          ? 'border-[#D4AF6A] bg-[#3E0C12] text-[#FAF4E8]'
                          : 'border-[#D4AF6A]/20 bg-[#1B0508] text-[#E8D7B9]/85 hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      <span
                        className="h-6 w-6 shrink-0 rounded border"
                        style={{ backgroundColor: p.bgHex, borderColor: p.edgeHex }}
                      />
                      <span className="font-medium leading-tight">{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Decorative Border
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {LETTER_BORDERS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => update({ border: b.id })}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all ${
                        letter.border === b.id
                          ? 'border-[#D4AF6A] bg-[#7A121C] text-[#FAF4E8]'
                          : 'border-[#D4AF6A]/20 bg-[#1B0508] text-[#E8D7B9]/80 hover:border-[#D4AF6A]/55'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#E8C988]">
                  Illustrations & Christmas Accents
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {LETTER_DECORATIONS.map((dec) => {
                    const active = letter.decorations.includes(dec.id);
                    return (
                      <button
                        key={dec.id}
                        type="button"
                        onClick={() => toggleDecoration(dec.id)}
                        className={`flex min-h-[44px] items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all ${
                          active
                            ? 'border-[#D4AF6A] bg-[#193524] text-[#FAF4E8]'
                            : 'border-[#D4AF6A]/20 bg-[#1B0508] text-[#E8D7B9]/75 hover:border-[#D4AF6A]/55'
                        }`}
                      >
                        <span className="truncate">{dec.name}</span>
                        <span className="ml-2 shrink-0 text-[11px] text-[#E8C988]">
                          {active ? 'On' : 'Off'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Live Stationery Canvas */}
        <div className="md:sticky md:top-24 md:col-span-7 lg:col-span-7">
          <div className="rounded-2xl border border-[#D4AF6A]/30 bg-[#150406]/90 p-4 sm:p-8">
            <div className="mb-3 flex items-center justify-between text-xs text-[#E8D7B9]/70">
              <span>Live Stationery Preview</span>
              <span>
                {LETTER_PAPERS.find((p) => p.id === letter.paper)?.name} ·{' '}
                {LETTER_FONTS.find((f) => f.id === letter.font)?.name}
              </span>
            </div>
            <LetterPreview letter={letter} className="min-h-[540px] sm:min-h-[620px]" />
          </div>
        </div>
      </div>
    </div>
  );
};
