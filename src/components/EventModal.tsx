import { useEffect } from 'react';
import {
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  Tag,
  Users,
  X,
} from 'lucide-react';
import type { CommunityEvent } from '../data/eventsData';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface EventModalProps {
  event: CommunityEvent | null;
  onClose: () => void;
}

export function EventModal({ event, onClose }: EventModalProps) {
  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [event, onClose]);

  if (!event) return null;

  const whatsappUrl = buildWhatsAppUrl(event.whatsappMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152E]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail event"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#09152E]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#EF0107] focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Banner */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#09152E]">
          <ResilientImage
            src={event.bannerImage}
            alt={event.title}
            className="h-full w-full object-cover"
            fallbackTitle={event.title}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#09152E]/90 via-[#09152E]/30 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute right-6 bottom-5 left-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#D4AF37]">
              <span>{event.category}</span>
              <span aria-hidden="true">·</span>
              <span>{event.city} Chapter</span>
            </div>
            <h2
              id="event-modal-title"
              className="font-display mt-1.5 text-2xl leading-tight font-extrabold text-white sm:text-3xl"
            >
              {event.title}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 p-6 sm:p-8">
          {/* Structured Metadata Grid */}
          <div className="grid gap-4 rounded-xl bg-[#F5F5F5] p-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#EF0107]" />
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Date &amp; Time
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#09152E] tabular-nums">
                  {event.date}
                </p>
                <p className="text-xs text-slate-600 tabular-nums">
                  {event.timeWib}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EF0107]" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Location</p>
                <p className="mt-0.5 text-sm font-semibold text-[#09152E]">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#EF0107]" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Price / HTM</p>
                <p className="mt-0.5 text-sm font-semibold text-[#09152E]">
                  {event.priceLabel}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#EF0107]" />
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Available Slots
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#09152E] tabular-nums">
                  {event.availableSlots} dari {event.totalSlots} kuota tersisa
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-display text-lg font-bold tracking-wide text-[#09152E] uppercase">
              Tentang Acara
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {event.fullDescription}
            </p>
          </div>

          {/* Highlights / Facilities / Terms */}
          <div>
            <h3 className="font-display text-lg font-bold tracking-wide text-[#09152E] uppercase">
              {event.highlightsTitle}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {event.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EF0107]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Registration Info */}
          <div className="border-t border-slate-200 pt-5">
            <h3 className="font-display text-base font-bold tracking-wide text-[#09152E] uppercase">
              Informasi Pendaftaran
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {event.registrationInfo}
            </p>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Tutup
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#EF0107] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C80005] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF0107]"
            >
              <MessageCircle className="h-4 w-4" />
              Book Now via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
