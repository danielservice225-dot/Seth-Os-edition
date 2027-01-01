import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import { EDITIONS, EditionId, ModalType } from '../data/sethosData';

interface InfoModalProps {
  modal: ModalType;
  edition: EditionId;
  onEditionChange: (edition: EditionId) => void;
  onClose: () => void;
}

export function InfoModal({
  modal,
  edition,
  onEditionChange,
  onClose,
}: InfoModalProps) {
  const [arch, setArch] = useState<'x86_64' | 'arm64'>('x86_64');
  const [copied, setCopied] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');

  useEffect(() => {
    setCopied(false);
    setDownloadStarted(false);
    setContactSent(false);
    setContactError('');
  }, [modal, edition, arch]);

  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  const activeEdition = EDITIONS[edition];
  const fileName = arch === 'x86_64' ? activeEdition.fileX64 : activeEdition.fileArm64;
  const checksum =
    arch === 'x86_64' ? activeEdition.checksumX64 : activeEdition.checksumArm64;

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(`${checksum}  ${fileName}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = contactEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setContactError('Veuillez saisir une adresse e-mail professionnelle valide.');
      return;
    }
    setContactError('');
    setContactSent(true);
  };

  const modalMeta: Record<Exclude<ModalType, null>, { title: string; subtitle: string }> = {
    download: {
      title: 'Disponibilité de SETH-OS',
      subtitle: 'Aucune image ISO vérifiée n'est actuellement publiée.',
    },
    docs: {
      title: 'Documentation SethOS',
      subtitle: 'Démarrage rapide, raccourcis clavier et commandes système.',
    },
    community: {
      title: 'Communauté francophone',
      subtitle: 'Entraide, partage de configurations et événements locaux.',
    },
    contribute: {
      title: 'Contribuer au projet',
      subtitle: 'Code source ouvert, paquets, traductions et tests qualité.',
    },
    organizations: {
      title: 'SethOS pour les organisations',
      subtitle: 'Projet en développement ; aucun support commercial ni image certifiée n'est disponible.',
    },
    'release-notes': {
      title: 'Notes de version — Desktop 1.0',
      subtitle: 'Prototype en développement · aucune version stable publiée.',
    },
    security: {
      title: 'Sécurité & Audits',
      subtitle: 'Les mécanismes de sécurité spécifiques restent à intégrer et auditer.',
    },
    legal: {
      title: 'Mentions légales',
      subtitle: 'Informations générales sur le projet et ses composants amont.',
    },
  };

  const meta = modalMeta[modal];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-surface/90 backdrop-blur-md flex items-center justify-center p-gutter-md md:p-gutter-lg"
    >
      <div className="max-w-2xl w-full max-h-[88vh] overflow-y-auto bg-surface-container border border-outline-subtle rounded-xl flex flex-col">
        <div className="sticky top-0 z-10 px-gutter-lg py-gutter-md border-b border-outline-subtle bg-surface-container flex items-start justify-between gap-gutter-md">
          <div>
            <h3
              id="info-modal-title"
              className="font-title text-title-lg text-on-surface"
            >
              {meta.title}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
              {meta.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-high text-on-surface border border-outline-subtle hover:border-primary transition-colors duration-state-change shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          {modal === 'download' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Édition
                  </span>
                  <div className="grid grid-cols-2 p-1 rounded-lg bg-surface border border-outline-subtle gap-1">
                    {(['standard', 'lite'] as EditionId[]).map((edId) => (
                      <button
                        key={edId}
                        type="button"
                        onClick={() => onEditionChange(edId)}
                        className={`px-3 py-2 rounded-md font-label text-label-sm transition-colors cursor-pointer ${
                          edition === edId
                            ? 'bg-primary text-on-primary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {edId === 'standard' ? 'Standard' : 'Lite'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Architecture
                  </span>
                  <div className="grid grid-cols-2 p-1 rounded-lg bg-surface border border-outline-subtle gap-1">
                    {(['x86_64', 'arm64'] as const).map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setArch(a)}
                        disabled={a === 'arm64'}
                        className={`px-3 py-2 rounded-md font-mono text-mono-sm transition-colors cursor-pointer ${
                          arch === a
                            ? 'bg-primary text-on-primary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {a === 'arm64' ? 'arm64 · non disponible' : a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <span className="font-mono text-mono-sm text-on-surface break-all">
                    {fileName}
                  </span>
                  <span className="font-label text-label-sm text-silver-muted tabular-nums">
                    {activeEdition.isoSize} · ISO 64-bit
                  </span>
                </div>
                <div className="pt-gutter-sm border-t border-outline-subtle flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Empreinte SHA-256
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyChecksum}
                      disabled
                      className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary-hover hover:text-on-primary-container cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copier</span>
                        </>
                      )}
                    </button>
                  </div>
                  <code className="font-mono text-[12px] text-silver-muted break-all">
                    {checksum}
                  </code>
                </div>
              </div>

              {downloadStarted ? (
                <div className="bg-surface border border-emerald-dot/40 rounded-lg p-gutter-md flex items-start gap-gutter-sm">
                  <ShieldCheck
                    className="w-5 h-5 text-emerald-dot shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md text-on-surface">
                      Aucune image ISO publiée
                    </span>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Aucune ISO validée n'est disponible pour le moment. <code className="font-mono text-silver-muted">{fileName}</code> avec{' '}
                      <code className="font-mono text-silver-muted">sha256sum -c</code> avant de créer votre clé USB amorçable.
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  disabled
                  className="btn-primary-glow w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Aucune ISO vérifiée disponible
                  </span>
                </button>
              )}
            </>
          )}

          {modal === 'docs' && (
            <div className="flex flex-col gap-gutter-md">
              <a
                href="https://github.com/danielservice225-dot/sethOS/blob/main/docs/FEATURE-STATUS.md"
                target="_blank"
                rel="noreferrer"
                className="font-label text-label-sm text-primary-hover underline underline-offset-4"
              >
                Consulter le registre technique et les fonctionnalités vérifiées
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-title text-title-md text-on-surface">
                  1. Installation rapide
                </h4>
                <p className="font-body text-body-sm text-on-surface-variant">
                  La procédure d'installation n'est pas encore disponible. La configuration Ubuntu actuellement versionnée désactive l'installateur. Attendez la publication d'une ISO et de sa documentation de test.
                </p>
              </div>
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-md font-mono text-mono-sm text-silver-muted overflow-x-auto">
                <div className="flex items-center gap-2 text-primary-hover mb-2">
                  <Terminal className="w-4 h-4" aria-hidden="true" />
                  <span>Création de clé USB amorçable</span>
                </div>
                <code>Aucune commande de création de clé : aucun fichier ISO vérifié n'est publié.</code>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-title text-title-md text-on-surface">
                  2. Raccourcis essentiels
                </h4>
                <div className="divide-y divide-outline-subtle border border-outline-subtle rounded-lg bg-surface">
                  {[
                    ['Super + Espace', 'Raccourci à définir après intégration du bureau SethOS'],
                    ['Super + Flèches', 'Raccourci non validé'],
                    ['Super + Ctrl + T', 'Raccourci non validé'],
                    ['Super + A', 'Raccourci non validé'], 
                  ].map(([shortcut, desc]) => (
                    <div
                      key={shortcut}
                      className="px-gutter-md py-2.5 flex items-center justify-between gap-gutter-md"
                    >
                      <code className="font-mono text-mono-sm text-on-surface whitespace-nowrap">
                        {shortcut}
                      </code>
                      <span className="font-body text-body-sm text-on-surface-variant text-right">
                        {desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {modal === 'community' && (
            <div className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-variant">
              <p>
                La communauté est en construction. Les canaux officiels seront annoncés lorsqu'ils seront opérationnels.
              </p>
              <div className="divide-y divide-outline-subtle border border-outline-subtle rounded-lg bg-surface">
                <div className="p-gutter-md">
                  <div className="font-title text-title-md text-on-surface">Espaces communautaires</div>
                  <div className="text-body-sm mt-0.5">Les guides et procédures de support seront publiés progressivement.</div>
                </div>
                <div className="p-gutter-md">
                  <div className="font-title text-title-md text-on-surface">Canaux de discussion</div>
                  <div className="text-body-sm mt-0.5">Aucun salon de discussion public n'est confirmé pour le moment.</div>
                </div>
              </div>
            </div>
          )}

          {modal === 'contribute' && (
            <div className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-variant">
              <p>
                Le code source et les contributions sont suivis dans les dépôts GitHub du projet. SethOS ne développe pas actuellement son propre noyau.
              </p>
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-md font-mono text-mono-sm text-silver-muted overflow-x-auto">
                <div>git clone https://github.com/danielservice225-dot/sethOS.git</div>
                <div className="text-on-surface-variant mt-1"># Dépôt de référence du prototype Ubuntu</div>
                <div># Consultez les sources et la documentation du projet sur GitHub</div>
              </div>
            </div>
          )}

          {modal === 'organizations' && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-on-surface-variant">
                SETH-OS est un projet en développement. Aucun service de support ou de déploiement commercial n'est actuellement proposé.
              </p>
              {contactSent ? (
                <div className="bg-surface border border-emerald-dot/40 rounded-lg p-gutter-md font-body text-body-sm text-on-surface">
                  Ce formulaire est une maquette locale : aucune demande n'est envoyée ni enregistrée.
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-silver-muted">
                      Adresse e-mail professionnelle
                    </span>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="camille@organisation.fr"
                      className="rounded-md bg-surface border border-outline-subtle px-3 py-2 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-silver-muted">
                      Taille du parc ou besoins particuliers
                    </span>
                    <textarea
                      rows={3}
                      value={contactNote}
                      onChange={(e) => setContactNote(e.target.value)}
                      placeholder="Nombre de postes, architectures matérielles, contraintes de sécurité..."
                      className="rounded-md bg-surface border border-outline-subtle px-3 py-2 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary resize-none"
                    />
                  </label>
                  {contactError && (
                    <span className="font-body text-body-sm text-error">
                      {contactError}
                    </span>
                  )}
                  <button
                    type="submit"
                    disabled
                    className="btn-primary-glow self-start px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer"
                  >
                    Formulaire de démonstration uniquement
                  </button>
                </form>
              )}
            </div>
          )}

          {modal === 'release-notes' && (
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <ul className="space-y-2 list-disc list-inside">
                <li>Base de travail configurée pour Ubuntu 24.04 LTS (Noble), architecture AMD64.</li>
                <li>Image live prévue avec XFCE et composants Ubuntu standards.</li>
                <li>Liste de paquets de développement et d’électronique définie ; présence dans l’image à confirmer après build.</li>
                <li>ISO, démarrage BIOS/UEFI et installation disque : validation encore nécessaire. Aucune version stable publiée.</li>
              </ul>
            </div>
          )}

          {modal === 'security' && (
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <p>
                Aucune ISO publique vérifiée n'est actuellement disponible. La reproductibilité et la signature des images ne sont pas établies.
              </p>
              <p>
                La configuration de sécurité doit encore être auditée. Le dépôt ne démontre pas un pare-feu applicatif, un sandbox Flatpak par défaut ni une politique de télémétrie validée.
              </p>
            </div>
          )}

          {modal === 'legal' && (
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <p>
                © 2027 SETH-OS. Les composants système sont distribués sous licences open source respectives (GPLv2, MIT, Apache 2.0).
              </p>
              <p>
                Les pratiques de confidentialité du site et des futurs composants devront être documentées avant toute déclaration de conformité.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
