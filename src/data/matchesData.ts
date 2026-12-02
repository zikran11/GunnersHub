export type CompetitionType =
  | 'Premier League'
  | 'UEFA Champions League'
  | 'FA Cup';

export type MatchStatus = 'Upcoming' | 'Matchday' | 'Completed';

export type ClubCrestKey =
  | 'arsenal'
  | 'chelsea'
  | 'liverpool'
  | 'bayern'
  | 'aston-villa'
  | 'newcastle'
  | 'brighton';

export interface MatchFixture {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeCrest: ClubCrestKey;
  awayCrest: ClubCrestKey;
  date: string;
  kickoffWib: string;
  competition: CompetitionType;
  venue: string;
  status: MatchStatus;
  score?: string;
  linkedEventId?: string;
}

// Catatan: Data di bawah adalah jadwal contoh (sample matchday slate) yang mudah diperbarui secara manual.
export const MATCH_FIXTURES: MatchFixture[] = [
  {
    id: 'fix-ars-che',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    homeCrest: 'arsenal',
    awayCrest: 'chelsea',
    date: 'Minggu, 06 Des 2026',
    kickoffWib: '23:30 WIB',
    competition: 'Premier League',
    venue: 'Emirates Stadium',
    status: 'Matchday',
    linkedEventId: 'evt-nobar-jakarta',
  },
  {
    id: 'fix-ars-ucl',
    homeTeam: 'Arsenal',
    awayTeam: 'Bayern Munich',
    homeCrest: 'arsenal',
    awayCrest: 'bayern',
    date: 'Kamis, 10 Des 2026',
    kickoffWib: '03:00 WIB',
    competition: 'UEFA Champions League',
    venue: 'Emirates Stadium',
    status: 'Upcoming',
    linkedEventId: 'evt-nobar-surabaya',
  },
  {
    id: 'fix-liv-ars',
    homeTeam: 'Liverpool',
    awayTeam: 'Arsenal',
    homeCrest: 'liverpool',
    awayCrest: 'arsenal',
    date: 'Sabtu, 12 Des 2026',
    kickoffWib: '22:00 WIB',
    competition: 'Premier League',
    venue: 'Anfield',
    status: 'Upcoming',
    linkedEventId: 'evt-nobar-bandung',
  },
  {
    id: 'fix-ars-new',
    homeTeam: 'Arsenal',
    awayTeam: 'Newcastle United',
    homeCrest: 'arsenal',
    awayCrest: 'newcastle',
    date: 'Minggu, 20 Des 2026',
    kickoffWib: '21:00 WIB',
    competition: 'FA Cup',
    venue: 'Emirates Stadium',
    status: 'Upcoming',
  },
  {
    id: 'fix-avl-ars',
    homeTeam: 'Aston Villa',
    awayTeam: 'Arsenal',
    homeCrest: 'aston-villa',
    awayCrest: 'arsenal',
    date: 'Sabtu, 26 Des 2026',
    kickoffWib: '19:30 WIB',
    competition: 'Premier League',
    venue: 'Villa Park',
    status: 'Upcoming',
  },
  {
    id: 'fix-ars-bha',
    homeTeam: 'Arsenal',
    awayTeam: 'Brighton',
    homeCrest: 'arsenal',
    awayCrest: 'brighton',
    date: 'Sabtu, 28 Nov 2026',
    kickoffWib: '22:00 WIB',
    competition: 'Premier League',
    venue: 'Emirates Stadium',
    status: 'Completed',
    score: '2 - 0',
  },
];
