import { useEffect, useRef } from 'react';
import { ResilientImage } from './ResilientImage';
import { SITE_CONFIG } from '../data/siteConfig';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const COMMUNITY_PILLARS = [
  {
    index: '01',
    title: 'United by Passion',
    description:
      'Menyatukan Gooners dari berbagai latar belakang di Jakarta, Bandung, dan Surabaya dalam satu rumah yang merayakan identitas merah-putih.',
  },
  {
    index: '02',
    title: 'Matchday Together',
    description:
      'Setiap pertandingan besar terasa seperti di tribun Emirates—lengkap dengan nobar resmi, chant bersama, dan diskusi taktik hangat.',
  },
  {
    index: '03',
    title: 'Beyond the Game',
    description:
      'Lebih dari sekadar menonton laga: kami rutin menggelar mini soccer 7v7, fun futsal, turnamen komunitas, hingga aksi solidaritas sosial.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-left',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-pillar',
        { x: 24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.about-pillars-list',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-metric',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.about-metrics-row',
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Narrative + Editorial Photo */}
          <div className="about-left flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#EF0107]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.16em] text-[#EF0107] uppercase">
                  About Our Community
                </span>
              </div>

              <h2
                className="font-display text-[#09152E] uppercase"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                  lineHeight: 1.02,
                  fontWeight: 800,
                  letterSpacing: '-0.015em',
                  textWrap: 'balance',
                }}
              >
                More Than Just Football.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-slate-600">
                We are a community of Arsenal supporters who share the same
                passion, excitement, and love for the club. From watching
                matches together to playing football and organizing exciting
                events, we bring Gooners closer.
              </p>

              <p className="mt-4 text-sm font-medium text-[#09152E]">
                Active Chapters:{' '}
                <span className="text-slate-600">
                  {SITE_CONFIG.chapters.join(' · ')}
                </span>
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src="/src/assets/images/gallery_supporters_meetup_1796211291897.jpg"
                  alt="Suporter GunnersHub berkumpul mengenakan syal dan jersey merah-putih"
                  className="h-full w-full object-cover"
                  fallbackTitle="GunnersHub Indonesia Meetup"
                />
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600">
                <span className="font-semibold text-[#09152E]">
                  Community Meetup &amp; Scarf Day
                </span>
                <span className="font-mono tabular-nums text-slate-500">
                  Jakarta · Bandung · Surabaya
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Three Structured Editorial Highlights */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="about-pillars-list divide-y divide-slate-200 border-y border-slate-200">
              {COMMUNITY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="about-pillar py-8 first:pt-6 last:pb-6"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-sm font-bold text-[#EF0107] tabular-nums">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#09152E] uppercase sm:text-[26px]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Adjacent Claim-to-Proof Metrics Row */}
            <div className="about-metrics-row mt-8 grid grid-cols-3 gap-6 rounded-xl bg-[#F5F5F5] p-6">
              <div className="about-metric">
                <p className="font-display text-3xl font-extrabold text-[#09152E] tabular-nums">
                  1,800+
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Anggota aktif lintas chapter
                </p>
              </div>
              <div className="about-metric">
                <p className="font-display text-3xl font-extrabold text-[#EF0107] tabular-nums">
                  45+
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Nobar &amp; gathering per musim
                </p>
              </div>
              <div className="about-metric">
                <p className="font-display text-3xl font-extrabold text-[#09152E] tabular-nums">
                  3 Kota
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Koordinator resmi aktif
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
