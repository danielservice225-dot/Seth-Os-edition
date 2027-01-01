import { ArrowUpRight, Building2, GitBranch, Users } from 'lucide-react';
import { COMMUNITY_CARDS, ModalType } from '../data/sethosData';
import { SpotlightCard } from './SpotlightCard';

interface CommunitySectionProps {
  onOpenModal: (modal: ModalType) => void;
}

function CommunityIcon({ icon }: { icon: 'users' | 'git' | 'building' }) {
  if (icon === 'users') return <Users className="w-5 h-5" aria-hidden="true" />;
  if (icon === 'git') return <GitBranch className="w-5 h-5" aria-hidden="true" />;
  return <Building2 className="w-5 h-5" aria-hidden="true" />;
}

export function CommunitySection({ onOpenModal }: CommunitySectionProps) {
  return (
    <section
      id="communaute"
      className="py-section-lg border-t border-outline-subtle"
    >
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {COMMUNITY_CARDS.map((card, idx) => (
            <SpotlightCard
              key={card.id}
              as="button"
              delayIndex={idx}
              onClick={() => onOpenModal(card.id)}
              className="text-left bg-surface-container border border-outline-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md hover:bg-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary h-full cursor-pointer"
            >
              <div className="w-full flex items-center justify-between">
                <div className="w-10 h-10 rounded-md bg-surface-container-high border border-outline-subtle flex items-center justify-center text-primary">
                  <CommunityIcon icon={card.icon} />
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-on-surface-variant"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface-container">
                  {card.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {card.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
