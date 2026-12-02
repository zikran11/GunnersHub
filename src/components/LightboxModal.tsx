import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/galleryData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) return null;

  const activeItem = items[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09152E]/95 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Galeri foto komunitas"
      onClick={onClose}
    >
      {/* Top Controls */}
      <div
        className="mb-4 flex w-full max-w-4xl items-center justify-between text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <span className="font-semibold text-[#D4AF37]">
            {activeItem.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{activeItem.city}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {currentIndex + 1} / {items.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#EF0107]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Image Viewport */}
      <div
        className="relative flex w-full max-w-4xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate((currentIndex - 1 + items.length) % items.length)
            }
            aria-label="Foto sebelumnya"
            className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#09152E]/75 text-white backdrop-blur-xs transition-colors hover:bg-[#EF0107]"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-black">
          <ResilientImage
            src={activeItem.image}
            alt={activeItem.caption}
            objectPosition={activeItem.objectPosition}
            className="h-full w-full object-contain"
            fallbackTitle={activeItem.category}
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            aria-label="Foto berikutnya"
            className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#09152E]/75 text-white backdrop-blur-xs transition-colors hover:bg-[#EF0107]"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      <p
        className="mt-4 max-w-2xl text-center text-sm text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {activeItem.caption}
      </p>
    </div>
  );
}
