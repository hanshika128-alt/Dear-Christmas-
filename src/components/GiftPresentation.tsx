import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Gift,
  Link2,
  MailOpen,
  RotateCcw,
  Share2,
  Sparkles,
} from 'lucide-react';
import { ChristmasGift, PageRoute } from '../types/gift';
import {
  downloadGiftCompositionImage,
  downloadLetterImage,
  exportLetterPdf,
} from '../utils/canvasExporter';
import { BouquetPreview } from './BouquetPreview';
import { EnvelopePreview } from './EnvelopePreview';
import { LetterPreview } from './LetterPreview';

interface GiftPresentationProps {
  gift: ChristmasGift;
  isRecipientMode?: boolean;
  onNavigate: (route: PageRoute) => void;
  onOpenSharedId?: (id: string) => void;
  onNotify: (msg: string) => void;
}

export const GiftPresentation: React.FC<GiftPresentationProps> = ({
  gift,
  isRecipientMode = false,
  onNavigate,
  onOpenSharedId,
  onNotify,
}) => {
  const [unwrapped, setUnwrapped] = useState(!isRecipientMode);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [exporting, setExporting] = useState<'letter-png' | 'letter-pdf' | 'gift-png' | null>(null);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [sharedId, setSharedId] = useState<string>('');
  const [creatingLink, setCreatingLink] = useState(false);
  const [copied, setCopied] = useState(false);

  const recipientDisplay =
    gift.letter.recipientName.trim() ||
    gift.envelope.recipientLine.trim() ||
    'Someone Special';

  const handleOpenGift = () => {
    setUnwrapped(true);
    setEnvelopeOpen(true);
  };

  const handleResetGift = () => {
    setEnvelopeOpen(false);
    setUnwrapped(false);
  };

  const handleExport = async (kind: 'letter-png' | 'letter-pdf' | 'gift-png') => {
    try {
      setExporting(kind);
      if (kind === 'letter-png') {
        await downloadLetterImage(gift.letter);
        onNotify('Finished letter downloaded as PNG.');
      } else if (kind === 'letter-pdf') {
        await exportLetterPdf(gift.letter);
        onNotify('Finished letter exported as PDF.');
      } else {
        await downloadGiftCompositionImage(gift);
        onNotify('Complete gift composition downloaded as PNG.');
      }
    } catch {
      onNotify('Export failed on this browser. Please try again.');
    } finally {
      setExporting(null);
    }
  };

  const handleGenerateShareLink = async () => {
    try {
      setCreatingLink(true);
      const response = await fetch('/api/gifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gift),
      });

      if (!response.ok) {
        throw new Error('Server could not save gift link.');
      }

      const data = (await response.json()) as { id: string };
      const url = `${window.location.origin}/gift/${data.id}`;
      setSharedId(data.id);
      setShareUrl(url);
      onNotify('Unique shareable Christmas gift link generated!');
    } catch {
      // Fallback self-contained encoded hash URL if backend is unreachable
      const json = JSON.stringify(gift);
      const encoded = btoa(unescape(encodeURIComponent(json)));
      const url = `${window.location.origin}/#gift=${encoded}`;
      setShareUrl(url);
      setSharedId('');
      onNotify('Generated portable shareable gift link.');
    } finally {
      setCreatingLink(false);
    }
  };

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      onNotify('Shareable link copied to clipboard.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify('Copy failed — please select and copy the link manually.');
    }
  };

  const handleNativeShare = async () => {
    let urlToShare = shareUrl;
    if (!urlToShare) {
      await handleGenerateShareLink();
      return;
    }

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Dear Christmas — A Gift for ${recipientDisplay}`,
          text: `I crafted a Christmas letter and flower bouquet for ${recipientDisplay}.`,
          url: urlToShare,
        });
        onNotify('Shared via your device.');
      } catch (err) {
        if ((err as Error)?.name !== 'AbortError') {
          await handleCopyLink();
        }
      }
    } else {
      await handleCopyLink();
    }
  };

  return (
    <div className="animate-view-enter mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Stage Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#D4AF6A] uppercase">
            {isRecipientMode ? 'A Personal Christmas Delivery' : 'Complete Digital Gift Stage'}
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
            For <span className="font-display-script text-4xl text-[#EDD399] sm:text-5xl">{recipientDisplay}</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {unwrapped ? (
            <button
              type="button"
              onClick={handleResetGift}
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/40 bg-[#2B080D] px-4 py-2 text-sm text-[#FAF4E8] transition-colors hover:bg-[#490E16]"
            >
              <RotateCcw className="h-4 w-4 text-[#E8C988]" />
              <span>Replay Unwrapping</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleOpenGift}
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A] bg-[#7A121C] px-5 py-2 text-sm font-medium text-[#FAF4E8] shadow-[0_0_24px_rgba(212,175,106,0.3)] transition-colors hover:bg-[#931824]"
            >
              <MailOpen className="h-4 w-4 text-[#EDD399]" />
              <span>Break Seal & Open Gift</span>
            </button>
          )}

          {isRecipientMode ? (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/50 bg-[#193524] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#234932]"
            >
              <Sparkles className="h-4 w-4 text-[#EDD399]" />
              <span>Create Your Own Gift</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('letter')}
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4AF6A]/35 bg-[#1B0508] px-4 py-2 text-sm text-[#E8D7B9] transition-colors hover:bg-[#3A0B10]"
            >
              <span>Edit Components</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Candlelit Presentation Tabletop */}
      <div className="relative overflow-hidden rounded-2xl border border-[#D4AF6A]/35 bg-gradient-to-b from-[#340A10] via-[#1E0609] to-[#120305] p-5 shadow-[0_32px_80px_rgba(0,0,0,0.75)] sm:p-10">
        {/* Warm Lantern & Candle Glows */}
        <div
          aria-hidden="true"
          className="animate-candle pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-[#F6C87A]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-candle pointer-events-none absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-[#F6C87A]/10 blur-3xl"
        />

        {!unwrapped ? (
          /* Sealed Arrival Stage */
          <div className="relative z-10 flex flex-col items-center py-6 text-center">
            <p className="font-editorial text-xl text-[#E8C988]">
              Sealed with holiday wishes & accompanied by fresh winter blooms
            </p>
            <div className="mt-8 grid w-full max-w-4xl grid-cols-1 items-center gap-8 md:grid-cols-2">
              <div className="flex flex-col items-center">
                <EnvelopePreview
                  envelope={gift.envelope}
                  letter={gift.letter}
                  side="back"
                  isOpen={envelopeOpen}
                  onToggleOpen={handleOpenGift}
                />
                <button
                  type="button"
                  onClick={handleOpenGift}
                  className="mt-6 flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#D4AF6A] bg-gradient-to-b from-[#8E1722] to-[#560A11] px-8 py-3 text-base font-medium text-[#FAF4E8] shadow-[0_0_28px_rgba(246,200,122,0.3)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Gift className="h-5 w-5 text-[#EDD399]" />
                  <span>Break Wax Seal & Open Gift</span>
                </button>
              </div>
              <div className="flex flex-col items-center opacity-95">
                <BouquetPreview bouquet={gift.bouquet} />
              </div>
            </div>
          </div>
        ) : (
          /* Unwrapped Complete Composition */
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Finished Letter */}
            <div className="animate-view-enter lg:col-span-6">
              <LetterPreview letter={gift.letter} className="min-h-[540px]" />
            </div>

            {/* Bouquet + Wax-Sealed Envelope Column */}
            <div className="flex flex-col items-center gap-6 lg:col-span-6">
              <div className="animate-view-enter w-full">
                <BouquetPreview bouquet={gift.bouquet} />
              </div>
              <div className="w-full max-w-[380px]">
                <EnvelopePreview
                  envelope={gift.envelope}
                  side="front"
                  compact
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Export & Share Studio */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Downloads Card */}
        <div className="rounded-2xl border border-[#D4AF6A]/25 bg-[#24070B] p-6 lg:col-span-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#FAF4E8]">
            Save & Export Keepsakes
          </h2>
          <p className="mt-1 text-sm text-[#E8D7B9]/75">
            Download print-ready stationery images, a PDF letter, or the complete gift composition.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('letter-png')}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D4AF6A]/45 bg-[#160406] px-3.5 py-2.5 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#3A0B10] disabled:opacity-50"
            >
              <Download className="h-4 w-4 text-[#E8C988]" />
              <span>{exporting === 'letter-png' ? 'Saving...' : 'Letter PNG'}</span>
            </button>

            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('letter-pdf')}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D4AF6A]/45 bg-[#160406] px-3.5 py-2.5 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#3A0B10] disabled:opacity-50"
            >
              <FileText className="h-4 w-4 text-[#E8C988]" />
              <span>{exporting === 'letter-pdf' ? 'Saving...' : 'Letter PDF'}</span>
            </button>

            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => handleExport('gift-png')}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D4AF6A] bg-[#7A121C] px-3.5 py-2.5 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#931824] disabled:opacity-50"
            >
              <Gift className="h-4 w-4 text-[#EDD399]" />
              <span>{exporting === 'gift-png' ? 'Rendering...' : 'Full Gift PNG'}</span>
            </button>
          </div>
        </div>

        {/* Shareable Link & Native Sharing Card */}
        <div className="rounded-2xl border border-[#D4AF6A]/25 bg-[#24070B] p-6 lg:col-span-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#FAF4E8]">
            Send Your Gift Link
          </h2>
          <p className="mt-1 text-sm text-[#E8D7B9]/75">
            Create a dedicated link so {recipientDisplay} opens the sealed envelope, letter, and bouquet.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={creatingLink}
              onClick={handleGenerateShareLink}
              className="flex min-h-[48px] items-center gap-2 rounded-lg border border-[#D4AF6A] bg-[#7A121C] px-5 py-2.5 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#931824] disabled:opacity-50"
            >
              <Link2 className="h-4 w-4 text-[#EDD399]" />
              <span>{creatingLink ? 'Creating Link...' : shareUrl ? 'Refresh Link' : 'Generate Share Link'}</span>
            </button>

            <button
              type="button"
              onClick={handleNativeShare}
              className="flex min-h-[48px] items-center gap-2 rounded-lg border border-[#D4AF6A]/45 bg-[#193524] px-4 py-2.5 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#244B34]"
            >
              <Share2 className="h-4 w-4 text-[#EDD399]" />
              <span>Share via Device</span>
            </button>
          </div>

          {shareUrl && (
            <div className="mt-4 flex flex-col gap-2.5 rounded-xl border border-[#D4AF6A]/30 bg-[#160406] p-3 sm:flex-row sm:items-center">
              <input
                type="text"
                readOnly
                value={shareUrl}
                aria-label="Shareable Christmas gift URL"
                className="w-full bg-transparent text-xs text-[#E8D7B9] focus:outline-none"
              />
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4AF6A]/40 bg-[#2B080D] px-3 py-1.5 text-xs font-medium text-[#FAF4E8] hover:bg-[#490E16]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#EDD399]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                {sharedId && onOpenSharedId && (
                  <button
                    type="button"
                    onClick={() => onOpenSharedId(sharedId)}
                    className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4AF6A]/40 bg-[#7A121C] px-3 py-1.5 text-xs font-medium text-[#FAF4E8] hover:bg-[#931824]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Gift View</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
