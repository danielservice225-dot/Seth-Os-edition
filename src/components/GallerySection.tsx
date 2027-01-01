import { ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/sethosData';
import { ImageWithFallback } from './ImageWithFallback';
import { SpotlightCard } from './SpotlightCard';

interface GallerySectionProps {
  onSelectItem: (item: GalleryItem) => void;
}

export function GallerySection({ onSelectItem }: GallerySectionProps) {
  return (
    <section id="apercu" className="py-section-lg border-t border-outline-subtle">
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="reveal-item max-w-2xl mb-section-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-sm">
            L’expérience SethOS en images
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Chaque interface a été dessinée pour éliminer le superflu et mettre vos projets au premier plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-lg items-stretch">
          {GALLERY_ITEMS.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              as="article"
              delayIndex={idx}
              className={`group ${item.spanClass} bg-surface-container border border-outline-subtle rounded-lg overflow-hidden flex flex-col h-full`}
            >
              <button
                type="button"
                onClick={() => onSelectItem(item)}
                className="aspect-video w-full overflow-hidden border-b border-outline-subtle bg-surface block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`Agrandir ${item.title}`}
              >
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
              </button>
              <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-on-surface-container">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </header>
                <footer className="mt-auto pt-gutter-sm flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-sm bg-surface-container-high text-on-surface border border-outline-subtle hover:border-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-label text-label-sm whitespace-nowrap cursor-pointer"
                  >
                    <ZoomIn
                      className="w-3.5 h-3.5 text-on-surface-variant"
                      aria-hidden="true"
                    />
                    <span>Agrandir</span>
                  </button>
                </footer>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
