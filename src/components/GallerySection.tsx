import { useEffect, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/galleryData';
import { ResilientImage } from './ResilientImage';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

type GalleryFilter = 'All' | GalleryCategory;

const GALLERY_FILTERS: { label: string; value: GalleryFilter }[] = [
  { label: 'All Moments', value: 'All' },
  { label: 'Nobar Arsenal', value: 'Nobar Arsenal' },
  { label: 'Football Gathering', value: 'Football Gathering' },
  { label: 'Community Meetups', value: 'Community Meetups' },
  { label: 'Football Tournament', value: 'Football Tournament' },
];

interface GallerySectionProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const didFilterMount = useRef(false);
  const [selectedFilter, setSelectedFilter] = useState<GalleryFilter>('All');

  const visibleItems =
    selectedFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedFilter);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-header',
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
        '.gallery-tile',
        { y: 24, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 85%',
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
        '.gallery-tile',
        { y: 16, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, section);

    return () => ctx.revert();
  }, [selectedFilter]);

  return (
    <section ref={sectionRef} id="gallery" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="gallery-header flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2.5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#EF0107]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#EF0107] uppercase">
                Community Archive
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
              Moments From The Community
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter galeri kegiatan"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F5F5F5] p-1.5"
          >
            {GALLERY_FILTERS.map((filter) => {
              const active = selectedFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter.value)}
                  className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EF0107] ${
                    active
                      ? 'bg-[#09152E] text-white'
                      : 'text-slate-600 hover:text-[#09152E]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Image Grid */}
        <div className="gallery-grid mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(visibleItems, idx)}
              className="gallery-tile group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#09152E] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF0107]"
            >
              <ResilientImage
                src={item.image}
                alt={item.caption}
                objectPosition={item.objectPosition}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                fallbackTitle={item.category}
              />

              {/* Contrast Scrim */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#09152E]/90 via-[#09152E]/25 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Expand Affordance */}
              <span
                className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-4 w-4" />
              </span>

              {/* Caption */}
              <div className="absolute right-5 bottom-4 left-5">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#D4AF37]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.city}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.dateLabel}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm font-medium text-white">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
