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
      title: 'Télécharger SethOS Desktop 1.0',
      subtitle: 'Sélectionnez votre édition et l’architecture cible.',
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
      subtitle: 'Déploiement de parc, support dédié et images certifiées.',
    },
    'release-notes': {
      title: 'Notes de version — Desktop 1.0',
      subtitle: 'Publiée le 1er janvier 2027 · Noyau 6.12 LTS.',
    },
    security: {
      title: 'Sécurité & Audits',
      subtitle: 'Isolation par bac à sable, chiffrement natif et transparence.',
    },
    legal: {
      title: 'Mentions légales',
      subtitle: 'Informations de licence et respect de la vie privée.',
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
                        className={`px-3 py-2 rounded-md font-mono text-mono-sm transition-colors cursor-pointer ${
                          arch === a
                            ? 'bg-primary text-on-primary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {a}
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
                      Image ISO prête pour démonstration
                    </span>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Vérifiez l’intégrité de <code className="font-mono text-silver-muted">{fileName}</code> avec{' '}
                      <code className="font-mono text-silver-muted">sha256sum -c</code> avant de créer votre clé USB amorçable.
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setDownloadStarted(true)}
                  className="btn-primary-glow w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Télécharger {activeEdition.shortName} ({activeEdition.isoSize})
                  </span>
                </button>
              )}
            </>
          )}

          {modal === 'docs' && (
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-title text-title-md text-on-surface">
                  1. Installation rapide
                </h4>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Écrivez l’image ISO sur une clé USB de 4 Go minimum, démarrez en mode Live pour tester votre matériel, puis lancez l’installateur guidé avec chiffrement LUKS2 optionnel.
                </p>
              </div>
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-md font-mono text-mono-sm text-silver-muted overflow-x-auto">
                <div className="flex items-center gap-2 text-primary-hover mb-2">
                  <Terminal className="w-4 h-4" aria-hidden="true" />
                  <span>Création de clé USB amorçable</span>
                </div>
                <code>sudo dd if=sethos-desktop-1.0-standard-x86_64.iso of=/dev/sdX bs=4M status=progress</code>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-title text-title-md text-on-surface">
                  2. Raccourcis essentiels
                </h4>
                <div className="divide-y divide-outline-subtle border border-outline-subtle rounded-lg bg-surface">
                  {[
                    ['Super + Espace', 'Ouvrir le lanceur universel d’applications'],
                    ['Super + Flèches', 'Paver ou redimensionner la fenêtre active'],
                    ['Super + Ctrl + T', 'Ouvrir le Terminal accéléré GPU'],
                    ['Super + A', 'Afficher le Centre de contrôle rapide'],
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
                La communauté SethOS réunit utilisateurs, administrateurs système et passionnés d’open source autour d’espaces d’échange entièrement en français.
              </p>
              <div className="divide-y divide-outline-subtle border border-outline-subtle rounded-lg bg-surface">
                <div className="p-gutter-md">
                  <div className="font-title text-title-md text-on-surface">Forum d’entraide</div>
                  <div className="text-body-sm mt-0.5">Guides pas-à-pas, compatibilité matérielle et astuces bureau.</div>
                </div>
                <div className="p-gutter-md">
                  <div className="font-title text-title-md text-on-surface">Salons Matrix en direct</div>
                  <div className="text-body-sm mt-0.5">Discussions quotidiennes avec l’équipe de maintenance et les contributeurs.</div>
                </div>
              </div>
            </div>
          )}

          {modal === 'contribute' && (
            <div className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-variant">
              <p>
                SethOS est publié sous licences libres. Vous pouvez contribuer au noyau, à l’interface bureau, aux traductions ou aux rapports d’anomalies.
              </p>
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-md font-mono text-mono-sm text-silver-muted overflow-x-auto">
                <div>git clone https://git.sethos.org/desktop/sethos-shell.git</div>
                <div className="text-on-surface-variant mt-1"># Lancer les tests d’interface</div>
                <div>cd sethos-shell &amp;&amp; meson setup build &amp;&amp; ninja -C build test</div>
              </div>
            </div>
          )}

          {modal === 'organizations' && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-on-surface-variant">
                Demandez une image préconfigurée, un accompagnement de migration ou un contrat de support adapté à votre structure.
              </p>
              {contactSent ? (
                <div className="bg-surface border border-emerald-dot/40 rounded-lg p-gutter-md font-body text-body-sm text-on-surface">
                  Votre demande a bien été enregistrée pour <span className="font-medium">{contactEmail}</span>. Notre équipe vous recontactera sous 48 heures ouvrées.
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
                    className="btn-primary-glow self-start px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer"
                  >
                    Envoyer la demande
                  </button>
                </form>
              )}
            </div>
          )}

          {modal === 'release-notes' && (
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <ul className="space-y-2 list-disc list-inside">
                <li>Noyau Linux 6.12 LTS optimisé avec démarrage parallèle des services (3,4 s en Standard, 2,1 s en Lite).</li>
                <li>Compositeur Wayland natif avec rendu Vulkan et prise en charge complète du pavage au clavier.</li>
                <li>Chiffrement disque LUKS2 intégré à l’installateur et bac à sable strict par défaut.</li>
                <li>Mises à niveau atomiques avec points de restauration automatiques avant chaque redémarrage.</li>
              </ul>
            </div>
          )}

          {modal === 'security' && (
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <p>
                Toutes les images ISO de SethOS Desktop 1.0 sont compilées de manière reproductible et signées numériquement.
              </p>
              <p>
                Le pare-feu applicatif est actif dès le premier démarrage, aucune télémétrie n’est collectée, et les applications installées via Flatpak s’exécutent dans un espace isolé.
              </p>
            </div>
          )}

          {modal === 'legal' && (
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <p>
                © 2026 SethOS. Les composants système sont distribués sous licences open source respectives (GPLv2, MIT, Apache 2.0).
              </p>
              <p>
                Ce site ne dépose aucun traceur publicitaire et ne transmet aucune donnée personnelle à des tiers.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
