import {
  Compass,
  Cpu,
  HardDrive,
  LayoutPanelLeft,
  MemoryStick,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Unlock,
  Zap,
} from 'lucide-react';
import { BENTO_FEATURES, SYSTEM_REQUIREMENTS } from '../data/sethosData';
import { SpotlightCard } from './SpotlightCard';

function FeatureIcon({
  icon,
}: {
  icon: 'zap' | 'shield' | 'layout' | 'unlock' | 'refresh' | 'compass';
}) {
  switch (icon) {
    case 'zap':
      return <Zap className="w-5 h-5" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'layout':
      return <LayoutPanelLeft className="w-5 h-5" aria-hidden="true" />;
    case 'unlock':
      return <Unlock className="w-5 h-5" aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className="w-5 h-5" aria-hidden="true" />;
    case 'compass':
      return <Compass className="w-5 h-5" aria-hidden="true" />;
  }
}

function RequirementIcon({
  icon,
}: {
  icon: 'cpu' | 'memory' | 'hard-drive' | 'monitor';
}) {
  switch (icon) {
    case 'cpu':
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case 'memory':
      return <MemoryStick className="w-5 h-5" aria-hidden="true" />;
    case 'hard-drive':
      return <HardDrive className="w-5 h-5" aria-hidden="true" />;
    case 'monitor':
      return <Monitor className="w-5 h-5" aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  return (
    <section
      id="fonctionnalites"
      className="py-section-lg border-t border-outline-subtle"
    >
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="reveal-item max-w-2xl mb-section-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-sm">
            Pourquoi choisir SethOS
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant">
            Une fondation technique pensée pour durer, alliant rapidité d’exécution et contrôle total.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch mb-section-lg">
          {BENTO_FEATURES.map((feat, idx) => (
            <SpotlightCard
              key={feat.id}
              as="article"
              delayIndex={idx}
              className="bg-surface-container border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md h-full"
            >
              <div className="w-10 h-10 rounded-md bg-surface-container-high border border-outline-subtle flex items-center justify-center text-primary">
                <FeatureIcon icon={feat.icon} />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-on-surface-container">
                  {feat.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {feat.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <SpotlightCard
          id="prerequis"
          className="bg-surface-container border border-outline-subtle rounded-xl p-gutter-lg md:p-gutter-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm mb-gutter-lg pb-gutter-md border-b border-outline-subtle">
            <h3 className="font-title text-title-lg text-on-surface">
              Configuration Minimale
            </h3>
            <span className="font-label text-label-sm text-on-surface-variant">
              Compatible PC fixes, portables et stations ARM64
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {SYSTEM_REQUIREMENTS.map((req) => (
              <div key={req.label} className="flex items-center gap-gutter-md">
                <div className="w-10 h-10 rounded-md bg-surface border border-outline-subtle flex items-center justify-center text-primary shrink-0">
                  <RequirementIcon icon={req.icon} />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {req.label}
                  </span>
                  <span className="font-title text-title-md text-on-surface text-balance">
                    {req.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
