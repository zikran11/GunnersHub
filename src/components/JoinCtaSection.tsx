import { useEffect, useRef } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

export function JoinCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const whatsappJoinUrl = buildWhatsAppUrl(SITE_CONFIG.generalJoinMessage);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.join-cta-box',
        { y: 30, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#09152E] py-20 text-white lg:py-24"
    >
      <div
        className="pointer-events-none absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#EF0107] via-[#D4AF37] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="join-cta-box grid items-center gap-10 rounded-2xl border border-white/10 bg-[#122244]/60 p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D4AF37]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#D4AF37] uppercase">
                Join The Indonesian Gooners Network
              </span>
            </div>

            <h2
              className="font-display text-white uppercase"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                lineHeight: 1.02,
                fontWeight: 800,
                textWrap: 'balance',
              }}
            >
              Once a Gooner, Always a Gooner.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Be part of our growing community. Meet new friends, share your
              passion, and experience every Arsenal moment together.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row xl:justify-end">
            <a
              href={whatsappJoinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#EF0107] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C80005] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4" />
              Join WhatsApp Community
            </a>

            <a
              href="#events"
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Upcoming Events
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
