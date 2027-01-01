import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Code2,
  FileText,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  ECOSYSTEM_CARDS,
  EDITIONS,
  EditionId,
  TERMINAL_COMMANDS,
} from '../data/sethosData';
import { SpotlightCard } from './SpotlightCard';

interface EcosystemSectionProps {
  edition: EditionId;
  onEditionChange: (edition: EditionId) => void;
}

const DEFAULT_COMMAND = 'Aperçu du statut — simulation';

function EcosystemIcon({
  icon,
}: {
  icon: 'file-text' | 'code' | 'sparkles';
}) {
  if (icon === 'file-text') return <FileText className="w-5 h-5" aria-hidden="true" />;
  if (icon === 'code') return <Code2 className="w-5 h-5" aria-hidden="true" />;
  return <Sparkles className="w-5 h-5" aria-hidden="true" />;
}

export function EcosystemSection({
  edition,
  onEditionChange,
}: EcosystemSectionProps) {
  const activeEdition = EDITIONS[edition];

  const [typedCmd, setTypedCmd] = useState(DEFAULT_COMMAND);
  const [visibleLines, setVisibleLines] = useState<string[]>([
    activeEdition.kernel,
    activeEdition.memoryLine,
    activeEdition.bootLine,
    activeEdition.statusLine,
  ]);
  const [customInput, setCustomInput] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: string[] }>>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const runTerminalAnimation = useCallback((targetEdition: EditionId) => {
    clearTimers();
    setHistory([]);
    const ed = EDITIONS[targetEdition];
    const lines = [ed.kernel, ed.memoryLine, ed.bootLine, ed.statusLine];

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedCmd(DEFAULT_COMMAND);
      setVisibleLines(lines);
      setIsAnimating(false);
      return;
    }

    setIsAnimating(true);
    setTypedCmd('');
    setVisibleLines([]);

    let charIndex = 0;
    const typeNext = () => {
      if (charIndex < DEFAULT_COMMAND.length) {
        charIndex += 1;
        setTypedCmd(DEFAULT_COMMAND.slice(0, charIndex));
        const t = window.setTimeout(typeNext, 45);
        timersRef.current.push(t);
      } else {
        lines.forEach((line, idx) => {
          const t = window.setTimeout(() => {
            setVisibleLines((prev) => [...prev, line]);
            if (idx === lines.length - 1) {
              setIsAnimating(false);
            }
          }, 140 * (idx + 1));
          timersRef.current.push(t);
        });
      }
    };

    typeNext();
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleEditionClick = (next: EditionId) => {
    if (next === edition) return;
    onEditionChange(next);
    runTerminalAnimation(next);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    setCustomInput('');

    if (trimmed === 'clear') {
      clearTimers();
      setHistory([]);
      setVisibleLines([]);
      setTypedCmd('');
      return;
    }

    if (trimmed === 'sethos --info') {
      runTerminalAnimation(edition);
      return;
    }

    const dynamicOutput =
      trimmed === 'sethos --edition'
        ? [
            `edition: ${activeEdition.shortName} (${activeEdition.isoSize} ISO 64-bit)`,
            `boot_time: ${activeEdition.bootTime}`,
            `idle_ram: ${activeEdition.ramIdle}`,
            `sha256: ${activeEdition.checksumX64.slice(0, 24)}...`,
          ]
        : TERMINAL_COMMANDS[trimmed] ?? [
            `zsh: command not found: ${trimmed}`,
            'Aperçu simulé uniquement : aucune commande système n'est exécutée.',
          ];

    setHistory((prev) => [...prev.slice(-2), { cmd: trimmed, output: dynamicOutput }]);
  };

  return (
    <section
      id="ecosysteme"
      className="py-section-lg border-t border-outline-subtle"
    >
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="reveal-item flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-section-sm">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-sm">
              Base technique et outils envisagés
            </h2>
            <p
              id="edition-description"
              className="font-body text-body-lg text-on-surface-variant"
            >
              {activeEdition.description}
            </p>
          </div>

          <div
            className="inline-flex items-center p-1 rounded-full bg-surface-container border border-outline-subtle self-start lg:self-auto shrink-0"
            role="tablist"
            aria-label="Sélecteur d’édition SethOS"
          >
            {(['standard', 'lite'] as EditionId[]).map((edId) => {
              const active = edition === edId;
              return (
                <button
                  key={edId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleEditionClick(edId)}
                  className={`px-4 py-1.5 rounded-full transition-colors duration-state-change font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {EDITIONS[edId].tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch mb-gutter-lg">
          {ECOSYSTEM_CARDS.map((card, idx) => (
            <SpotlightCard
              key={card.id}
              as="article"
              delayIndex={idx}
              className="bg-surface-container border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md h-full"
            >
              <div className="w-10 h-10 rounded-md bg-primary-container/60 border border-outline-subtle flex items-center justify-center text-primary">
                <EcosystemIcon icon={card.icon} />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface-container">
                  {card.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {card.description}
                </p>
              </header>
              <div className="mt-auto pt-gutter-sm flex flex-wrap gap-gutter-xs">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-mono-sm px-2 py-0.5 rounded-sm bg-surface-container-high text-silver-muted border border-outline-subtle"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        <SpotlightCard className="bg-surface-container border border-outline-subtle rounded-xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 bg-surface border border-outline-subtle rounded-lg overflow-hidden flex flex-col">
            <div className="px-gutter-md py-2.5 border-b border-outline-subtle bg-surface-container-high/50 flex items-center justify-between gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <Terminal className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono text-mono-sm text-silver-muted">
                  Aperçu illustratif — terminal non connecté
                </span>
              </div>
              <button
                id="replay-terminal"
                type="button"
                onClick={() => runTerminalAnimation(edition)}
                disabled={isAnimating}
                className="inline-flex items-center gap-gutter-xs px-2.5 py-1 rounded-sm bg-surface-container border border-outline-subtle text-silver-muted hover:text-on-surface hover:border-primary disabled:opacity-60 transition-colors duration-state-change font-label text-label-sm cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Relancer</span>
              </button>
            </div>

            <div className="p-gutter-md font-mono text-mono-sm min-h-[196px] flex flex-col gap-1.5 text-on-surface overflow-x-auto">
              {(typedCmd || isAnimating) && (
                <>
                  <div className="whitespace-nowrap">
                    <span className="text-on-primary-container">aperçu@sethos</span>{' '}
                    <span className="text-on-surface-variant">~ %</span>{' '}
                    <span>{typedCmd}</span>
                    {isAnimating && <span className="terminal-cursor ml-0.5" />}
                  </div>
                  {visibleLines.map((line, idx) => (
                    <div
                      key={`${edition}-${idx}`}
                      className={
                        line.startsWith('status:')
                          ? 'text-emerald-dot'
                          : 'text-silver-muted'
                      }
                    >
                      {line}
                    </div>
                  ))}
                </>
              )}

              {history.map((entry, hIdx) => (
                <div key={hIdx} className="mt-1 flex flex-col gap-1">
                  <div className="whitespace-nowrap">
                    <span className="text-on-primary-container">aperçu@sethos</span>{' '}
                    <span className="text-on-surface-variant">~ %</span>{' '}
                    <span>{entry.cmd}</span>
                  </div>
                  {entry.output.map((outLine, oIdx) => (
                    <div key={oIdx} className="text-silver-muted whitespace-pre">
                      {outLine}
                    </div>
                  ))}
                </div>
              ))}

              {!isAnimating && (
                <form
                  onSubmit={handleCommandSubmit}
                  className="mt-auto pt-2 flex items-center gap-1.5"
                >
                  <span className="text-on-primary-container shrink-0">
                    aperçu@sethos
                  </span>
                  <span className="text-on-surface-variant shrink-0">~ %</span>
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="Aperçu de commandes (simulation)"
                    aria-label="Commande du terminal SethOS"
                    className="flex-1 min-w-[120px] bg-transparent border-none p-0 font-mono text-mono-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-0"
                  />
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm text-on-primary-container">
              <BatteryCharging
                className="w-5 h-5 shrink-0 text-primary-hover"
                aria-hidden="true"
              />
              <span className="font-label text-label-lg">
                Gestion énergétique — à étudier
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-on-surface">
              Performances à mesurer après construction
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-balance">
              Aucun planificateur spécifique SethOS n'est actuellement intégré. Les performances et la consommation mémoire seront mesurées sur une image démarrée.
            </p>
            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-xs">
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {activeEdition.ramIdle}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  RAM au repos
                </span>
              </div>
              <div className="bg-surface border border-outline-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-primary-hover tabular-nums">
                  {activeEdition.bootTime}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Démarrage complet
                </span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
