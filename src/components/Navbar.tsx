import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, ModalType } from '../data/sethosData';
import { SethOSLogo } from './SethOSLogo';

interface NavbarProps {
  onOpenModal: (modal: ModalType) => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#ecosysteme') {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-subtle">
      <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#accueil"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm shrink-0 whitespace-nowrap"
        >
          <SethOSLogo className="w-8 h-8 shrink-0" />
          <span className="font-title text-title-lg text-on-surface tracking-tight">
            SethOS
          </span>
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                idx === 0
                  ? 'text-on-surface hover:text-primary-hover'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-surface-container border border-outline-subtle text-silver-muted font-label text-label-sm whitespace-nowrap shrink-0">
            FR
          </span>
          <button
            type="button"
            onClick={() => onOpenModal('download')}
            className="btn-primary-glow hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-md bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-hover font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            Télécharger SethOS
          </button>
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={
              mobileMenuOpen
                ? 'Fermer le menu de navigation'
                : 'Ouvrir le menu de navigation'
            }
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container border border-outline-subtle text-on-surface hover:bg-surface-container-high cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-outline-subtle bg-surface/95 backdrop-blur-md px-page-margin py-gutter-md"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`py-2 font-label text-label-lg ${
                  idx === 0 ? 'text-on-surface' : 'text-on-surface-variant'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('download');
              }}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg cursor-pointer"
            >
              Télécharger SethOS
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
