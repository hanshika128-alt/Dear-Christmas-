import React, { useCallback, useEffect, useState } from 'react';
import {
  Feather,
  Flower2,
  Gift,
  Home,
  LayoutGrid,
  Mail,
  Music,
  Pause,
  Play,
  RotateCcw,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { BouquetDesigner } from './components/BouquetDesigner';
import { EnvelopeStudio } from './components/EnvelopeStudio';
import { FairyLights } from './components/FairyLights';
import { GalleryView } from './components/GalleryView';
import { GiftPresentation } from './components/GiftPresentation';
import { HomeView } from './components/HomeView';
import { LetterStudio } from './components/LetterStudio';
import { SnowCanvas } from './components/SnowCanvas';
import { DEFAULT_GIFT } from './data/presets';
import { ChristmasGift, GalleryPreset, PageRoute } from './types/gift';
import { CHRISTMAS_TRACKS, musicEngine } from './utils/christmasMusic';

const DRAFT_STORAGE_KEY = 'dear_christmas_draft_v1';

function loadDraft(): ChristmasGift {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_GIFT;
    const parsed = JSON.parse(raw) as Partial<ChristmasGift>;
    return {
      ...DEFAULT_GIFT,
      ...parsed,
      letter: { ...DEFAULT_GIFT.letter, ...(parsed.letter ?? {}) },
      bouquet: { ...DEFAULT_GIFT.bouquet, ...(parsed.bouquet ?? {}) },
      envelope: { ...DEFAULT_GIFT.envelope, ...(parsed.envelope ?? {}) },
    };
  } catch {
    return DEFAULT_GIFT;
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [gift, setGift] = useState<ChristmasGift>(loadDraft);
  const [sharedGift, setSharedGift] = useState<ChristmasGift | null>(null);
  const [sharedLoading, setSharedLoading] = useState(false);
  const [sharedError, setSharedError] = useState<string | null>(null);

  const [snowEnabled, setSnowEnabled] = useState(true);
  const [lightsEnabled, setLightsEnabled] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 3200);
  }, []);

  // Persist draft locally on every edit
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(gift));
    } catch {
      // Ignore storage quota errors
    }
  }, [gift]);

  const loadSharedGiftById = useCallback(async (id: string) => {
    setRoute('shared');
    setSharedLoading(true);
    setSharedError(null);
    try {
      const res = await fetch(`/api/gifts/${encodeURIComponent(id)}`);
      if (!res.ok) {
        throw new Error('This Christmas gift link could not be found or has expired.');
      }
      const data = (await res.json()) as ChristmasGift;
      setSharedGift(data);
    } catch (err) {
      setSharedError(
        err instanceof Error ? err.message : 'Unable to open this shared Christmas gift.'
      );
      setSharedGift(null);
    } finally {
      setSharedLoading(false);
    }
  }, []);

  // Check URL on mount for /gift/:id or #gift=
  useEffect(() => {
    const syncFromUrl = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      if (path.startsWith('/gift/')) {
        const id = path.replace('/gift/', '').split('/')[0];
        if (id) {
          void loadSharedGiftById(id);
          return;
        }
      }

      if (hash.startsWith('#gift=')) {
        try {
          const encoded = hash.slice(6);
          const decoded = decodeURIComponent(escape(atob(encoded)));
          const parsed = JSON.parse(decoded) as ChristmasGift;
          setSharedGift(parsed);
          setRoute('shared');
          setSharedError(null);
          return;
        } catch {
          setSharedError('The shared gift link appears incomplete.');
          setRoute('shared');
          return;
        }
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [loadSharedGiftById]);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute !== 'shared' && window.location.pathname.startsWith('/gift/')) {
      window.history.pushState({}, '', '/');
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSharedId = (id: string) => {
    window.history.pushState({}, '', `/gift/${id}`);
    void loadSharedGiftById(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyPreset = (preset: GalleryPreset) => {
    setGift((prev) => ({
      ...prev,
      title: preset.title,
      letter: preset.letter ? { ...prev.letter, ...preset.letter } : prev.letter,
      bouquet: preset.bouquet ? { ...prev.bouquet, ...preset.bouquet } : prev.bouquet,
      envelope: preset.envelope ? { ...prev.envelope, ...preset.envelope } : prev.envelope,
    }));
    showToast(`Applied "${preset.title}" to your studio.`);
  };

  const handleResetDraft = () => {
    setGift(DEFAULT_GIFT);
    showToast('Studio reset to Classic Christmas defaults.');
  };

  const toggleMusic = () => {
    if (musicPlaying) {
      musicEngine.pause();
      setMusicPlaying(false);
    } else {
      musicEngine.start(trackIndex);
      setMusicPlaying(true);
    }
  };

  const cycleTrack = () => {
    const next = (trackIndex + 1) % CHRISTMAS_TRACKS.length;
    setTrackIndex(next);
    musicEngine.setTrack(next);
    showToast(`Playing: ${CHRISTMAS_TRACKS[next].title}`);
  };

  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
    { id: 'letter', label: 'Create Letter', icon: <Feather className="h-4 w-4" /> },
    { id: 'bouquet', label: 'Create Bouquet', icon: <Flower2 className="h-4 w-4" /> },
    { id: 'envelope', label: 'Envelope', icon: <Mail className="h-4 w-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <LayoutGrid className="h-4 w-4" /> },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#1B0609] pb-20 text-[#FAF4E8] md:pb-0">
      {/* Gentle Falling Snow & Twinkling Fairy Lights */}
      <SnowCanvas enabled={snowEnabled} intensity={route === 'shared' || route === 'gift' ? 'festive' : 'gentle'} />
      <FairyLights enabled={lightsEnabled} />

      {/* 3-Zone Top Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-[#D4AF6A]/25 bg-[#2A080C]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display-script shrink-0 whitespace-nowrap text-3xl text-[#FAF4E8] transition-colors hover:text-[#EDD399]"
          >
            Dear Christmas
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-[#E8D7B9]/85 md:flex"
          >
            {navItems.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap border-b-2 px-1 transition-colors ${
                    active
                      ? 'border-[#D4AF6A] text-[#FAF4E8]'
                      : 'border-transparent hover:border-[#D4AF6A]/45 hover:text-[#FAF4E8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => navigate('gift')}
              className={`flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                route === 'gift'
                  ? 'border-[#EDD399] bg-[#8E1722] text-[#FAF4E8]'
                  : 'border-[#D4AF6A]/65 bg-[#7A121C] text-[#FAF4E8] hover:bg-[#911723]'
              }`}
            >
              <Gift className="h-4 w-4 text-[#EDD399]" />
              <span>Combined Gift</span>
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Atmosphere & Music Control Strip */}
      <div className="relative z-30 border-b border-[#D4AF6A]/15 bg-[#170406]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-[#E8D7B9]/80 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleMusic}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1 transition-colors ${
                musicPlaying
                  ? 'border-[#D4AF6A] bg-[#3B0C12] text-[#EDD399]'
                  : 'border-[#D4AF6A]/25 bg-[#24070B] text-[#E8D7B9] hover:border-[#D4AF6A]/55'
              }`}
            >
              {musicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{musicPlaying ? 'Pause Music' : 'Play Christmas Music'}</span>
            </button>

            {musicPlaying && (
              <button
                type="button"
                onClick={cycleTrack}
                className="flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#D4AF6A]/25 bg-[#24070B] px-2.5 py-1 text-[#E8D7B9] hover:border-[#D4AF6A]/55"
                title="Switch holiday melody"
              >
                <Music className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span className="max-w-[160px] truncate">{CHRISTMAS_TRACKS[trackIndex].title}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSnowEnabled((s) => !s)}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-md border px-2.5 py-1 transition-colors ${
                snowEnabled
                  ? 'border-[#D4AF6A]/45 bg-[#24070B] text-[#FAF4E8]'
                  : 'border-[#D4AF6A]/20 bg-transparent text-[#E8D7B9]/60'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5 text-[#E8C988]" />
              <span>Snow</span>
            </button>

            <button
              type="button"
              onClick={() => setLightsEnabled((l) => !l)}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-md border px-2.5 py-1 transition-colors ${
                lightsEnabled
                  ? 'border-[#D4AF6A]/45 bg-[#24070B] text-[#FAF4E8]'
                  : 'border-[#D4AF6A]/20 bg-transparent text-[#E8D7B9]/60'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E8C988]" />
              <span>Lights</span>
            </button>

            {route !== 'shared' && (
              <button
                type="button"
                onClick={handleResetDraft}
                className="flex min-h-[36px] items-center gap-1 rounded-md border border-[#D4AF6A]/20 px-2.5 py-1 text-[#E8D7B9]/75 hover:border-[#D4AF6A]/50 hover:text-[#FAF4E8]"
                title="Reset current draft"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reset Draft</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 min-h-[calc(100vh-180px)]">
        {route === 'home' && (
          <HomeView
            gift={gift}
            onNavigate={navigate}
            onApplyPreset={handleApplyPreset}
          />
        )}

        {route === 'letter' && (
          <LetterStudio
            letter={gift.letter}
            onChange={(letter) => setGift((prev) => ({ ...prev, letter }))}
            onNavigate={navigate}
            onNotify={showToast}
          />
        )}

        {route === 'bouquet' && (
          <BouquetDesigner
            bouquet={gift.bouquet}
            onChange={(bouquet) => setGift((prev) => ({ ...prev, bouquet }))}
            onNavigate={navigate}
          />
        )}

        {route === 'envelope' && (
          <EnvelopeStudio
            envelope={gift.envelope}
            letter={gift.letter}
            onChange={(envelope) => setGift((prev) => ({ ...prev, envelope }))}
            onNavigate={navigate}
          />
        )}

        {route === 'gallery' && (
          <GalleryView
            currentGift={gift}
            onApplyPreset={handleApplyPreset}
            onNavigate={navigate}
          />
        )}

        {route === 'gift' && (
          <GiftPresentation
            gift={gift}
            isRecipientMode={false}
            onNavigate={navigate}
            onOpenSharedId={handleOpenSharedId}
            onNotify={showToast}
          />
        )}

        {route === 'shared' && (
          <div className="mx-auto max-w-7xl">
            {sharedLoading ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center px-4 text-center">
                <Gift className="h-10 w-10 animate-pulse text-[#E8C988]" />
                <p className="font-editorial mt-4 text-2xl text-[#FAF4E8]">
                  Unwrapping your Christmas delivery...
                </p>
              </div>
            ) : sharedError || !sharedGift ? (
              <div className="mx-auto my-12 max-w-lg rounded-2xl border border-[#D4AF6A]/30 bg-[#25070B] p-8 text-center">
                <h1 className="font-editorial text-3xl text-[#FAF4E8]">
                  Gift Link Unavailable
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#E8D7B9]/80">
                  {sharedError || 'We could not find a Christmas gift at this link.'}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="mt-6 min-h-[44px] rounded-lg border border-[#D4AF6A] bg-[#7A121C] px-6 py-2.5 text-sm font-medium text-[#FAF4E8] hover:bg-[#931824]"
                >
                  Return to Dear Christmas
                </button>
              </div>
            ) : (
              <GiftPresentation
                gift={sharedGift}
                isRecipientMode={true}
                onNavigate={navigate}
                onNotify={showToast}
              />
            )}
          </div>
        )}
      </main>

      {/* Quiet Luxury Footer */}
      <footer className="relative z-10 border-t border-[#D4AF6A]/20 bg-[#150406] py-8 text-center text-xs text-[#E8D7B9]/65">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display-script text-2xl text-[#E8C988]">Dear Christmas</p>
          <p className="mt-1">Letters that feel like little gifts · Drafts saved automatically on your device</p>
        </div>
      </footer>

      {/* Tablet/Mobile Fixed Bottom Navigation (< md) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#D4AF6A]/30 bg-[#24070B]/95 backdrop-blur-md md:hidden"
      >
        {[
          { id: 'home' as const, label: 'Home', icon: <Home className="h-5 w-5" /> },
          { id: 'letter' as const, label: 'Letter', icon: <Feather className="h-5 w-5" /> },
          { id: 'bouquet' as const, label: 'Bouquet', icon: <Flower2 className="h-5 w-5" /> },
          { id: 'envelope' as const, label: 'Seal', icon: <Mail className="h-5 w-5" /> },
          { id: 'gift' as const, label: 'Gift', icon: <Gift className="h-5 w-5" /> },
        ].map((item) => {
          const active = route === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                active ? 'text-[#EDD399]' : 'text-[#E8D7B9]/70'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Non-blocking Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-[#D4AF6A]/65 bg-[#2A080C]/95 px-5 py-3 text-sm text-[#FAF4E8] shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md md:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
