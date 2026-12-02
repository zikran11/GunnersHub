import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';
import {
  MATCH_FIXTURES,
  type CompetitionType,
  type MatchFixture,
} from '../data/matchesData';
import { ClubCrest } from './ClubCrest';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

type CompetitionFilter = 'All' | CompetitionType;

const COMPETITION_FILTERS: { label: string; value: CompetitionFilter }[] = [
  { label: 'All Competitions', value: 'All' },
  { label: 'Premier League', value: 'Premier League' },
  { label: 'Champions League', value: 'UEFA Champions League' },
  { label: 'FA Cup', value: 'FA Cup' },
];

interface MatchesSectionProps {
  onOpenLinkedEvent: (eventId: string) => void;
}

export function MatchesSection({ onOpenLinkedEvent }: MatchesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const didFilterMount = useRef(false);
  const [selectedCompetition, setSelectedCompetition] =
    useState<CompetitionFilter>('All');

  const filteredFixtures =
    selectedCompetition === 'All'
      ? MATCH_FIXTURES
      : MATCH_FIXTURES.filter((m) => m.competition === selectedCompetition);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.matches-header',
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
        '.match-row',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.matches-list',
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
        '.match-row',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, section);

    return () => ctx.revert();
  }, [selectedCompetition]);

  return (
    <section ref={sectionRef} id="matches" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="matches-header flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2.5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#EF0107]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#EF0107] uppercase">
                Fixtures &amp; Kickoff WIB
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
              Arsenal Match Schedule
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              Jadwal contoh (sample matchday slate) yang siap diperbarui manual
              sesuai kalender resmi klub.
            </p>
          </div>

          {/* Segmented Competition Filter */}
          <div
            role="tablist"
            aria-label="Filter kompetisi"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F5F5F5] p-1.5"
          >
            {COMPETITION_FILTERS.map((item) => {
              const active = selectedCompetition === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCompetition(item.value)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EF0107] ${
                    active
                      ? 'bg-[#09152E] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#09152E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fixtures List */}
        <div className="matches-list mt-8 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {filteredFixtures.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-medium text-slate-600">
                Belum ada jadwal pertandingan untuk kategori kompetisi ini.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCompetition('All')}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-[#09152E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#122244]"
              >
                Tampilkan Semua Kompetisi
              </button>
            </div>
          ) : (
            filteredFixtures.map((match: MatchFixture) => (
              <div
                key={match.id}
                className="match-row grid items-center gap-4 px-5 py-5 transition-colors duration-150 hover:bg-[#F5F5F5]/70 sm:px-6 lg:grid-cols-12 lg:gap-6"
              >
                {/* Competition & Date */}
                <div className="lg:col-span-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#EF0107]">
                      {match.competition}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span
                      className={`font-semibold ${
                        match.status === 'Matchday'
                          ? 'text-[#09152E]'
                          : match.status === 'Completed'
                            ? 'text-slate-500'
                            : 'text-[#B58900]'
                      }`}
                    >
                      {match.status}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-sm font-medium text-[#09152E]">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span className="tabular-nums">{match.date}</span>
                  </div>
                </div>

                {/* Matchup: Home vs Away with Custom SVG Crests */}
                <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-5 lg:col-span-5">
                  <div className="flex min-w-0 flex-1 items-center justify-end gap-3 text-right">
                    <span
                      className={`truncate text-sm font-bold sm:text-base ${
                        match.homeTeam === 'Arsenal'
                          ? 'text-[#09152E]'
                          : 'text-slate-700'
                      }`}
                    >
                      {match.homeTeam}
                    </span>
                    <ClubCrest crest={match.homeCrest} label={match.homeTeam} size="sm" />
                  </div>

                  <div className="flex shrink-0 flex-col items-center justify-center px-2">
                    {match.status === 'Completed' && match.score ? (
                      <span className="font-mono text-base font-bold text-[#09152E] tabular-nums">
                        {match.score}
                      </span>
                    ) : (
                      <span className="font-mono text-xs font-bold tracking-wider text-slate-400 uppercase">
                        VS
                      </span>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 items-center gap-3 text-left">
                    <ClubCrest crest={match.awayCrest} label={match.awayTeam} size="sm" />
                    <span
                      className={`truncate text-sm font-bold sm:text-base ${
                        match.awayTeam === 'Arsenal'
                          ? 'text-[#09152E]'
                          : 'text-slate-700'
                      }`}
                    >
                      {match.awayTeam}
                    </span>
                  </div>
                </div>

                {/* Kickoff Time, Stadium & Action */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3 lg:col-span-4 lg:border-t-0 lg:pt-0">
                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5 font-mono font-semibold text-[#09152E] tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#EF0107]" />
                      {match.kickoffWib}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span>{match.venue}</span>
                    </div>
                  </div>

                  {match.linkedEventId ? (
                    <button
                      type="button"
                      onClick={() => onOpenLinkedEvent(match.linkedEventId!)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#EF0107] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C80005] focus-visible:outline-2 focus-visible:outline-[#EF0107]"
                    >
                      <Ticket className="h-3.5 w-3.5" />
                      Info Nobar
                    </button>
                  ) : (
                    <span className="text-xs font-medium text-slate-400">
                      {match.status === 'Completed' ? 'Full Time' : 'TV / Streaming'}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
