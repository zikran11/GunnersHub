import { useState } from 'react';
import { COMMUNITY_EVENTS, type CommunityEvent } from './data/eventsData';
import type { NewsArticle } from './data/newsData';
import type { GalleryItem } from './data/galleryData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { NewsSection } from './components/NewsSection';
import { MatchesSection } from './components/MatchesSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { JoinCtaSection } from './components/JoinCtaSection';
import { Footer } from './components/Footer';
import { EventModal } from './components/EventModal';
import { NewsModal } from './components/NewsModal';
import { LightboxModal } from './components/LightboxModal';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState<CommunityEvent | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number | null;
  }>({ items: [], index: null });

  const handleOpenLinkedEvent = (eventId: string) => {
    const matched = COMMUNITY_EVENTS.find((evt) => evt.id === eventId);
    if (matched) {
      setSelectedEvent(matched);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#09152E]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <NewsSection onSelectArticle={setSelectedArticle} />
        <MatchesSection onOpenLinkedEvent={handleOpenLinkedEvent} />
        <EventsSection onSelectEvent={setSelectedEvent} />
        <GallerySection
          onOpenLightbox={(items, index) => setLightboxState({ items, index })}
        />
        <JoinCtaSection />
      </main>

      <Footer />
      <BackToTop />

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <NewsModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <LightboxModal
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
      />
    </div>
  );
}
