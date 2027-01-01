import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/sethosData';
import { ImageWithFallback } from './ImageWithFallback';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onSelect: (item: GalleryItem) => void;
  onClose: () => void;
}

export function LightboxModal({
  item,
  items,
  onSelect,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;

    const currentIdx = items.findIndex((i) => i.id === item.id);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentIdx !== -1) {
        onSelect(items[(currentIdx + 1) % items.length]);
      } else if (e.key === 'ArrowLeft' && currentIdx !== -1) {
        onSelect(items[(currentIdx - 1 + items.length) % items.length]);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, items, onSelect, onClose]);

  if (!item) return null;

  const currentIdx = items.findIndex((i) => i.id === item.id);
  const goPrev = () => onSelect(items[(currentIdx - 1 + items.length) % items.length]);
  const goNext = () => onSelect(items[(currentIdx + 1) % items.length]);

  return (
    <div
      id="gallery-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-surface/90 backdrop-blur-md flex items-center justify-center p-gutter-md md:p-gutter-lg"
    >
      <div className="max-w-4xl w-full bg-surface-container border border-outline-subtle rounded-xl overflow-hidden flex flex-col">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-subtle flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col">
            <h3 id="modal-title" className="font-title text-title-lg text-on-surface">
              {item.title}
            </h3>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {currentIdx + 1} / {items.length} · SethOS Desktop 1.0
            </span>
          </div>
          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Aperçu précédent"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-high text-on-surface border border-outline-subtle hover:border-primary transition-colors duration-state-change cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Aperçu suivant"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-high text-on-surface border border-outline-subtle hover:border-primary transition-colors duration-state-change cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              id="modal-close"
              type="button"
              onClick={onClose}
              aria-label="Fermer l’aperçu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-high text-on-surface border border-outline-subtle hover:border-primary transition-colors duration-state-change cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-gutter-md bg-surface">
          <ImageWithFallback
            src={item.imageUrl}
            alt={item.alt}
            fallbackTitle={item.title}
            className="w-full h-auto max-h-[68vh] object-contain rounded-lg mx-auto"
          />
        </div>

        <div className="px-gutter-lg py-gutter-md border-t border-outline-subtle bg-surface-container">
          <p className="font-body text-body-md text-on-surface-variant">
            {item.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
