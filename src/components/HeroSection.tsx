import { useEffect, useRef } from 'react';
import { BookOpen, Cpu, Download, Monitor, Zap } from 'lucide-react';
import { HERO_IMAGE_URL, ModalType } from '../data/sethosData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const laptopFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let ticking = false;

    const updateScrollTilt = () => {
      ticking = false;
      const el = laptopFrameRef.current;
      if (!el) return;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(Math.max(scrollY / 360, 0), 1);
      const rotateX = (14 * (1 - progress)).toFixed(2);
      const scale = (0.96 + 0.04 * progress).toFixed(4);
      el.style.transform = `rotateX(${rotateX}deg) scale(${scale})`;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollTilt);
        ticking = true;
      }
    };

    updateScrollTilt();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="accueil"
      className="relative overflow-hidden pt-section-sm pb-section-lg md:pt-20 md:pb-section-lg"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col items-center text-center">
        <div
          role="status"
          className="inline-flex items-center gap-gutter-sm px-4 py-1.5 rounded-full bg-surface-container border border-outline-subtle text-silver-muted mb-gutter-lg"
        >
          <span
            className="w-2 h-2 rounded-full bg-emerald-dot shrink-0"
            aria-hidden="true"
          />
          <span className="font-label text-label-sm">
            Prototype en développement • Code source sur GitHub
          </span>
        </div>

        <h1 className="font-display text-display-xl-mobile md:text-display-xl max-w-4xl text-balance bg-gradient-to-b from-on-surface to-silver-muted bg-clip-text text-transparent mb-gutter-lg">
          SETH-OS : une distribution Linux en construction.
        </h1>

        <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty mb-gutter-xl">
          Une base Ubuntu 24.04 LTS personnalisée est en cours de préparation. Les fonctionnalités sont publiées après vérification.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md mb-14">
          <button
            type="button"
            onClick={() => onOpenModal('release-notes')}
            className="btn-primary-glow inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-hover font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Suivre le projet</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('docs')}
            className="btn-glass-lift inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-surface-container/80 backdrop-blur-sm text-on-surface border border-outline-subtle hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen
              className="w-4 h-4 shrink-0 text-on-surface-variant"
              aria-hidden="true"
            />
            <span>Documentation</span>
          </button>
        </div>

        <div className="hero-tilt-stage relative w-full max-w-4xl mx-auto">
          <div
            className="hero-ambient-glow absolute -inset-12 pointer-events-none"
            aria-hidden="true"
          />
          <div
            id="hero-laptop-frame"
            ref={laptopFrameRef}
            className="hero-tilt-card relative rounded-2xl border border-outline-subtle bg-surface-container p-2 md:p-3"
          >
            <ImageWithFallback
              src={HERO_IMAGE_URL}
              alt="Ordinateur portable exécutant l'interface de bureau sombre de Prototype live en développement"
              fallbackTitle="Prototype live en développement"
              className="w-full h-auto aspect-video object-cover rounded-xl"
            />
          </div>
        </div>

        <div className="mt-gutter-lg inline-flex flex-wrap items-center justify-center gap-x-gutter-lg gap-y-gutter-sm px-gutter-lg py-3 rounded-full bg-surface-container border border-outline-subtle">
          <div className="inline-flex items-center gap-gutter-sm">
            <Cpu className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm text-silver-muted">
              Cible actuelle : AMD64
            </span>
          </div>
          <span
            className="hidden sm:inline-block w-px h-4 bg-outline-subtle"
            aria-hidden="true"
          />
          <div className="inline-flex items-center gap-gutter-sm">
            <Zap className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm text-silver-muted">
              Noyau Ubuntu standard prévu
            </span>
          </div>
          <span
            className="hidden sm:inline-block w-px h-4 bg-outline-subtle"
            aria-hidden="true"
          />
          <div className="inline-flex items-center gap-gutter-sm">
            <Monitor className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm text-silver-muted">
              Prototype live en développement
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
