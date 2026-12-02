import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Users, ArrowRight, MessageCircle } from 'lucide-react';
import {
  COMMUNITY_EVENTS,
  type ChapterCity,
  type CommunityEvent,
  type EventCategory,
} from '../data/eventsData';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

type CategoryFilter = 'All' | EventCategory;
type CityFilter = 'All' | ChapterCity;

const CATEGORY_TABS: { label: string; value: CategoryFilter }[] = [
  { label: 'All Events', value: 'All' },
  { label: 'Watch Party', value: 'Watch Party' },
  { label: 'Football Gathering', value: 'Football Gathering' },
  { label: 'Competition', value: 'Competition' },
];

const CITY_FILTERS: { label: string; value: CityFilter }[] = [
  { label: 'All Cities', value: 'All' },
  { label: 'Jakarta', value: 'Jakarta' },
  { label: 'Bandung', value: 'Bandung' },
  { label: 'Surabaya', value: 'Surabaya' },
];

interface EventsSectionProps {
  onSelectEvent: (event: CommunityEvent) => void;
}

export function EventsSection({ onSelectEvent }: EventsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const didFilterMount = useRef(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedCity, setSelectedCity] = useState<CityFilter>('All');

  const filteredEvents = COMMUNITY_EVENTS.filter((event) => {
    const matchCategory =
      selectedCategory === 'All' || event.category === selectedCategory;
    const matchCity = selectedCity === 'All' || event.city === selectedCity;
    return matchCategory && matchCity;
  });

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedCity('All');
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.events-header',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.event-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.events-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!didFilterMount.current) {
      didFilterMount.current = true;
      return;
    }
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.event-card',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, section);

    return () => ctx.revert();
  }, [selectedCategory, selectedCity]);

  return (
    <section ref={sectionRef} id="events" className="bg-[#F5F5F5] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="events-header border-b border-slate-200 pb-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2.5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#EF0107]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.16em] text-[#EF0107] uppercase">
                  Nobar · Mini Soccer · Tournaments
                </span>
              </div>
              <h2
                className="font-display text-[#09152E] uppercase"
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.85rem)',
                  lineHeight: 1.05,
                  fontWeight: 800,
                  textWrap: 'balance',
                }}
              >
                Community Events
              </h2>
            </div>

            <p className="max-w-md text-sm text-slate-600">
              Pilih acara sesuai kategori atau kota chapter terdekat, lalu daftar
              langsung melalui WhatsApp admin resmi tanpa ribet.
            </p>
          </div>

          {/* Dual Filter Controls: Event Category + City Chapter */}
          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div
              role="tablist"
              aria-label="Filter kategori event"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-white p-1.5 shadow-2xs"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = selectedCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab.value)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EF0107] ${
                      active
                        ? 'bg-[#EF0107] text-white'
                        : 'text-slate-600 hover:text-[#09152E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Filter kota chapter"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-white p-1.5 shadow-2xs"
            >
              {CITY_FILTERS.map((city) => {
                const active = selectedCity === city.value;
                return (
                  <button
                    key={city.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCity(city.value)}
                    className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EF0107] ${
                      active
                        ? 'bg-[#09152E] text-white'
                        : 'text-slate-600 hover:text-[#09152E]'
                    }`}
                  >
                    {city.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Event Cards Grid */}
        {filteredEvents.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-display text-2xl font-bold text-[#09152E]">
              Belum Ada Event di Kombinasi Filter Ini
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Coba pilih kota lain atau tampilkan semua kategori kegiatan
              komunitas.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-md bg-[#EF0107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C80005]"
            >
              Reset Filter Event
            </button>
          </div>
        ) : (
          <div className="events-grid mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => {
              const whatsappUrl = buildWhatsAppUrl(event.whatsappMessage);
              const slotsPercent = Math.round(
                ((event.totalSlots - event.availableSlots) / event.totalSlots) * 100
              );

              return (
                <article
                  key={event.id}
                  className="event-card group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Card Banner */}
                  <button
                    type="button"
                    onClick={() => onSelectEvent(event)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#09152E] text-left focus-visible:outline-2 focus-visible:outline-[#EF0107]"
                    aria-label={`Lihat detail ${event.title}`}
                  >
                    <ResilientImage
                      src={event.bannerImage}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={event.title}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#09152E]/80 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs font-semibold text-white">
                      <span>{event.city} Chapter</span>
                      <span className="font-mono text-[#D4AF37] tabular-nums">
                        {event.availableSlots} slot tersisa
                      </span>
                    </div>
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="font-semibold text-[#EF0107]">
                          {event.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{event.city}</span>
                      </div>

                      <h3 className="font-display mt-2 text-2xl leading-tight font-bold text-[#09152E]">
                        <button
                          type="button"
                          onClick={() => onSelectEvent(event)}
                          className="text-left transition-colors hover:text-[#EF0107] focus-visible:outline-2 focus-visible:outline-[#EF0107]"
                        >
                          {event.title}
                        </button>
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {event.shortDescription}
                      </p>

                      {/* Key Event Info */}
                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                        <div className="flex items-start gap-2">
                          <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EF0107]" />
                          <span className="tabular-nums">
                            {event.date} · {event.timeWib}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EF0107]" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EF0107]" />
                          <span className="font-semibold text-[#09152E]">
                            {event.priceLabel}
                          </span>
                        </div>
                      </div>

                      {/* Quota Progress Bar */}
                      <div className="mt-4">
                        <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-slate-500 tabular-nums">
                          <span>Kuota Terisi</span>
                          <span>
                            {event.totalSlots - event.availableSlots}/
                            {event.totalSlots} peserta
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full bg-[#EF0107]"
                            style={{ width: `${Math.min(100, slotsPercent)}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectEvent(event)}
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#09152E] whitespace-nowrap transition-colors hover:border-[#09152E] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#EF0107]"
                      >
                        View Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md bg-[#EF0107] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C80005] focus-visible:outline-2 focus-visible:outline-[#EF0107]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {event.ctaLabel}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
