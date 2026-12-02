import { ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Community', href: '#about' },
  { label: 'Latest News', href: '#news' },
  { label: 'Match Schedule', href: '#matches' },
  { label: 'Community Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
];

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.generalJoinMessage);

  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#09152E] pt-16 pb-10 text-slate-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={SITE_CONFIG.logoPath}
                alt="GunnersHub Cannon G Emblem"
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Pusat informasi, jadwal nobar, football gathering, dan turnamen
              resmi komunitas penggemar Arsenal FC di Indonesia.
            </p>

            <p className="mt-4 text-xs font-medium text-[#D4AF37]">
              Chapters: {SITE_CONFIG.chapters.join(' · ')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-widest text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-widest text-white uppercase">
              Social Media
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-widest text-white uppercase">
              WhatsApp Contact
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Pendaftaran event, info nobar chapter, atau kerjasama komunitas:
            </p>

            <div className="mt-4 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#EF0107] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C80005]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Admin ({SITE_CONFIG.whatsappDisplayNumber})
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-xs text-slate-400 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} – Arsenal Fans
            Community Indonesia. All rights reserved.
          </p>
          <p>Independent supporter community · Not affiliated with Arsenal FC.</p>
        </div>
      </div>
    </footer>
  );
}
