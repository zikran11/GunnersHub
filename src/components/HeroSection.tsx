import { useEffect, useRef } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const whatsappJoinUrl = buildWhatsAppUrl(SITE_CONFIG.generalJoinMessage);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-stagger',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          clearProps: 'transform',
        }
      )
        .fromTo(
          '.hero-slash-line',
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            transformOrigin: 'top center',
            ease: 'power2.out',
          },
          '-=0.55'
        )
        .fromTo(
          '.hero-1886',
          { x: 32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.65'
        );

      // Subtle scroll-triggered parallax on backdrop & 1886 mark
      gsap.to('.hero-backdrop', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-1886-wrap', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#09152E] text-white"
    >
      {/* Full-bleed Emirates Stadium Atmosphere Backdrop */}
      <div className="hero-backdrop absolute inset-0 scale-105 will-change-transform">
        <img
          src={SITE_CONFIG.heroImage}
          alt="Atmosfer stadion malam hari dengan sorot lampu dan tribun merah-putih"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#09152E] via-[#09152E]/88 to-[#09152E]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#09152E] via-transparent to-[#09152E]/65"
          aria-hidden="true"
        />
      </div>

      {/* Diagonal Arsenal Red & Gold Architectural Lines */}
      <div
        className="pointer-events-none absolute inset-y-0 right-[14%] z-10 hidden sm:block"
        aria-hidden="true"
      >
        <div
          className="hero-slash-line h-[140%] w-[5px] -translate-y-[15%] rotate-[14deg] bg-[#EF0107] shadow-[0_0_24px_rgba(239,1,7,0.45)]"
        />
        <div
          className="hero-slash-line absolute top-0 left-12 h-[140%] w-[1px] -translate-y-[15%] rotate-[14deg] bg-[#D4AF37]/75"
        />
      </div>

      {/* Outlined 1886 Heritage Numeral at Bottom Right */}
      <div
        className="hero-1886-wrap pointer-events-none absolute right-4 bottom-2 z-10 select-none sm:right-10 sm:bottom-4 lg:right-14"
        aria-hidden="true"
      >
        <span
          className="hero-1886 block font-sans text-[110px] leading-none font-extrabold tracking-tighter text-transparent tabular-nums sm:text-[175px] lg:text-[220px]"
          style={{
            WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.26)',
          }}
        >
          1886
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1200px] px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Vertical Red Accent + Kicker */}
          <div className="hero-stagger mb-5 flex items-center gap-3">
            <span className="h-4 w-[3px] bg-[#EF0107]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              THE HOME OF GOONERS
            </p>
          </div>

          {/* Display Headline */}
          <h1
            className="hero-stagger font-display text-white"
            style={{
              fontSize: 'clamp(2.75rem, 5.5vw, 4.5rem)',
              lineHeight: 0.98,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              textWrap: 'balance',
            }}
          >
            One Club. One Passion.{' '}
            <span className="text-[#EF0107]">One Community.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Connect with fellow Gooners, follow every match, and be part of
            exciting football experiences together.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#events"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#EF0107] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C80005] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Events
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={whatsappJoinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/30 bg-[#09152E]/60 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors duration-150 hover:border-white/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4 text-white" />
              Join Our Community
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
