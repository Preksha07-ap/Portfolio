import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { PaintingRecord } from '../../data/paintings';

interface ArtworkLightboxProps {
  artwork: PaintingRecord | null;
  artworks: PaintingRecord[];
  onClose: () => void;
  onSelect: (artwork: PaintingRecord) => void;
}

export function ArtworkLightbox({
  artwork,
  artworks,
  onClose,
  onSelect,
}: ArtworkLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const touchStartX = useRef<number | null>(null);

  const currentIndex = artwork ? artworks.findIndex((a) => a.id === artwork.id) : -1;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [artwork?.id]);

  useEffect(() => {
    if (!artwork) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
      if (e.key === '-') {
        setZoom((z) => {
          const next = Math.max(1, +(z - 0.5).toFixed(2));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  if (!artwork || currentIndex === -1) return null;

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + artworks.length) % artworks.length;
    onSelect(artworks[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % artworks.length;
    onSelect(artworks[nextIdx]);
  };

  const handleZoomIn = () => setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, +(z - 0.5).toFixed(2));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || zoom <= 1) return;
    setPan({
      x: dragStart.current.panX + (e.clientX - dragStart.current.x),
      y: dragStart.current.panY + (e.clientY - dragStart.current.y),
    });
  };

  const onPointerUp = () => setDragging(false);

  const onTouchStart = (e: React.TouchEvent) => {
    if (zoom > 1 || e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (zoom > 1 || touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 55) {
      if (dx > 0) handlePrev();
      else handleNext();
    }
  };

  const counter = `${String(currentIndex + 1).padStart(2, '0')} / ${String(artworks.length).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-[80] flex flex-col bg-[#1b0e0d]/95 text-ivory backdrop-blur-md"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-gold/25 px-4 py-3 sm:px-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light">
            Personal Artwork · {artwork.medium}
          </p>
          <h3 id="lightbox-title" className="font-serif text-xl font-semibold text-ivory sm:text-2xl">
            {artwork.title}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 1}
            aria-label="Zoom out artwork"
            className="rounded-full border border-gold/30 p-2 text-ivory/90 transition-colors hover:border-gold hover:bg-white/10 disabled:opacity-35"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[3.2rem] text-center text-xs font-medium tabular-nums text-gold-light">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 3}
            aria-label="Zoom in artwork"
            className="rounded-full border border-gold/30 p-2 text-ivory/90 transition-colors hover:border-gold hover:bg-white/10 disabled:opacity-35"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
            aria-label="Reset zoom"
            className="rounded-full border border-gold/30 p-2 text-ivory/90 transition-colors hover:border-gold hover:bg-white/10 disabled:opacity-35"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close artwork viewer"
            className="ml-2 rounded-full border border-gold/40 bg-maroon/60 p-2 text-ivory transition-colors hover:bg-maroon"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={(e) => {
          if (e.target === e.currentTarget && zoom === 1) onClose();
        }}
      >
        {/* Previous button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous artwork"
          className="absolute left-3 z-20 rounded-full border border-gold/40 bg-mahogany/80 p-2.5 text-ivory shadow-lg transition-all hover:border-gold hover:bg-maroon sm:left-6 sm:p-3"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Artwork inside museum matte */}
        <div
          className={`museum-frame gold-fillet max-h-full max-w-full select-none p-2.5 transition-transform duration-150 sm:p-4 ${
            zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : ''
          }`}
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          }}
        >
          <div className="bg-ivory p-2 sm:p-3">
            <img
              src={artwork.image}
              alt={artwork.alt}
              draggable={false}
              className="max-h-[66vh] max-w-[80vw] object-contain sm:max-h-[70vh]"
            />
          </div>
        </div>

        {/* Next button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next artwork"
          className="absolute right-3 z-20 rounded-full border border-gold/40 bg-mahogany/80 p-2.5 text-ivory shadow-lg transition-all hover:border-gold hover:bg-maroon sm:right-6 sm:p-3"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom museum caption & 03 / 15 indicator matching reference video */}
      <div className="flex flex-col items-center justify-between gap-2 border-t border-gold/25 px-4 py-3 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="max-w-2xl text-xs text-ivory/80 sm:text-sm">
          {artwork.description}
          {artwork.signedAs ? ` · Signed “${artwork.signedAs}”` : ''}
        </p>
        <div className="flex items-center gap-3 font-serif text-sm tracking-[0.22em] text-gold-light">
          <span>{counter}</span>
        </div>
      </div>
    </div>
  );
}
