import { useState } from 'react';
import { CommunitySection } from './components/CommunitySection';
import { EcosystemSection } from './components/EcosystemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InfoModal } from './components/InfoModal';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import {
  EditionId,
  GALLERY_ITEMS,
  GalleryItem,
  ModalType,
} from './data/sethosData';

export default function App() {
  const [edition, setEdition] = useState<EditionId>('standard');
  const [selectedGalleryItem, setSelectedGalleryItem] =
    useState<GalleryItem | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Navbar onOpenModal={setActiveModal} />

      <main className="flex-1">
        <HeroSection onOpenModal={setActiveModal} />
        <GallerySection onSelectItem={setSelectedGalleryItem} />
        <EcosystemSection edition={edition} onEditionChange={setEdition} />
        <FeaturesSection />
        <CommunitySection onOpenModal={setActiveModal} />
      </main>

      <Footer onOpenModal={setActiveModal} />

      <LightboxModal
        item={selectedGalleryItem}
        items={GALLERY_ITEMS}
        onSelect={setSelectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />

      <InfoModal
        modal={activeModal}
        edition={edition}
        onEditionChange={setEdition}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
