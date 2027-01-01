import { ModalType } from '../data/sethosData';
import { SethOSLogo } from './SethOSLogo';

interface FooterProps {
  onOpenModal: (modal: ModalType) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="border-t border-outline-subtle bg-surface py-section-sm">
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-outline-subtle">
          <div className="flex flex-col gap-gutter-sm">
            <a
              href="#accueil"
              className="inline-flex items-center gap-gutter-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <SethOSLogo className="w-7 h-7 shrink-0" />
              <span className="font-title text-title-md text-on-surface">
                SethOS
              </span>
            </a>
            <p className="font-body text-body-sm text-on-surface-variant">
              Système d’exploitation nouvelle génération conçu pour la vitesse, la sécurité et la productivité.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-lg text-on-surface">Système</h4>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('download')}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  Téléchargement ISO
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('release-notes')}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  Notes de version
                </button>
              </li>
              <li>
                <a
                  href="#prerequis"
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
                >
                  Configuration requise
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-lg text-on-surface">
              Ressources
            </h4>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('docs')}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  Documentation
                </button>
              </li>
              <li>
                <a
                  href="#fonctionnalites"
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
                >
                  Architecture noyau
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('contribute')}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  Code source
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-lg text-on-surface">Projet</h4>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('organizations')}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('security')}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  Sécurité &amp; Audits
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('legal')}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  Mentions légales
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant">
            © 2026 SethOS
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            SethOS Desktop 1.0 • x86_64 / ARM64
          </span>
        </div>
      </div>
    </footer>
  );
}
