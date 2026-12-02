import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'News', href: '#news' },
  { label: 'Matches', href: '#matches' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [manualExpanded, setManualExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const expandedScrollYRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const pastThreshold = y > 90;
      setIsScrolled(pastThreshold);

      if (!pastThreshold) {
        setManualExpanded(false);
      } else if (
        manualExpanded &&
        Math.abs(y - expandedScrollYRef.current) > 100
      ) {
        setManualExpanded(false);
        setMobileOpen(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [manualExpanded]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setManualExpanded(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isCollapsed = isScrolled && !manualExpanded;
  const whatsappJoinUrl = buildWhatsAppUrl(SITE_CONFIG.generalJoinMessage);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isCollapsed) {
      e.preventDefault();
      expandedScrollYRef.current = window.scrollY;
      setManualExpanded(true);
      return;
    }
    if (isScrolled && manualExpanded) {
      setManualExpanded(false);
    }
  };

  const handleNavClick = () => {
    setMobileOpen(false);
    if (isScrolled) {
      setManualExpanded(false);
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div
          className={`pointer-events-auto relative w-full overflow-hidden border border-white/25 bg-[#09152E]/68 text-white shadow-[0_12px_36px_rgba(9,21,46,0.32),inset_0_1px_1px_rgba(255,255,255,0.35)] backdrop-blur-2xl backdrop-saturate-150 transition-[max-width,border-radius,transform,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCollapsed
              ? 'max-w-[56px] rounded-[28px] hover:scale-105 hover:border-white/45'
              : 'max-w-[1200px] rounded-2xl'
          }`}
        >
          {/* Specular Liquid Glass Sheen */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/18 via-white/5 to-transparent"
            aria-hidden="true"
          />

          <div
            className={`relative z-10 flex h-14 items-center justify-between transition-[padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isCollapsed ? 'px-3' : 'gap-6 px-4 sm:px-6'
            }`}
          >
            {/* Zone 1: Cannon G Emblem (Always Visible) + Wordmark (Smoothly Collapses) */}
            <a
              href="#home"
              onClick={handleLogoClick}
              aria-label={
                isCollapsed
                  ? 'Buka menu navigasi GunnersHub'
                  : 'GunnersHub Home'
              }
              title={isCollapsed ? 'Klik untuk membuka menu' : undefined}
              className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF0107]"
            >
              <img
                src={SITE_CONFIG.logoPath}
                alt="GunnersHub Cannon G Emblem"
                className={`shrink-0 object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCollapsed ? 'h-8 w-8' : 'h-9 w-9'
                }`}
              />
              <span
                aria-hidden={isCollapsed}
                className={`font-display overflow-hidden text-2xl font-bold tracking-tight text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCollapsed
                    ? 'ml-0 max-w-0 opacity-0'
                    : 'ml-3 max-w-[180px] opacity-100'
                }`}
              >
                {SITE_CONFIG.brandName}
              </span>
            </a>

            {/* Zone 2: Concise Single-Line Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              aria-hidden={isCollapsed}
              className={`hidden items-center gap-7 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex ${
                isCollapsed
                  ? 'pointer-events-none max-w-0 opacity-0'
                  : 'max-w-[700px] opacity-100'
              }`}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={isCollapsed ? -1 : undefined}
                  onClick={handleNavClick}
                  className="relative py-1 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#EF0107] after:transition-all after:duration-150 hover:text-white hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF0107]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
            <div
              aria-hidden={isCollapsed}
              className={`flex shrink-0 items-center gap-3 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCollapsed
                  ? 'pointer-events-none max-w-0 opacity-0'
                  : 'max-w-[240px] opacity-100'
              }`}
            >
              <a
                href={whatsappJoinUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isCollapsed ? -1 : undefined}
                className="hidden min-h-[40px] items-center justify-center rounded-xl bg-[#EF0107] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-colors duration-150 hover:bg-[#C80005] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
              >
                Join Community
              </a>

              <button
                type="button"
                tabIndex={isCollapsed ? -1 : undefined}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={
                  mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
                }
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/15 lg:hidden focus-visible:outline-2 focus-visible:outline-[#EF0107]"
              >
                {mobileOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Responsive Mobile Navigation Drawer inside Liquid Glass */}
          {!isCollapsed && mobileOpen && (
            <div className="relative z-10 border-t border-white/15 px-4 pt-3 pb-5 lg:hidden">
              <nav
                className="flex flex-col space-y-1"
                aria-label="Mobile Navigation"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-100 transition-colors hover:bg-white/12 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-3">
                  <a
                    href={whatsappJoinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#EF0107] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C80005]"
                  >
                    Join Community via WhatsApp
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
