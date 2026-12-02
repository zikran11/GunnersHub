export type GalleryCategory =
  | 'Nobar Arsenal'
  | 'Football Gathering'
  | 'Community Meetups'
  | 'Football Tournament';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  city: string;
  dateLabel: string;
  caption: string;
  image: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Nobar Arsenal',
    city: 'Jakarta',
    dateLabel: 'Nov 2026',
    caption: 'Selebrasi gol kemenangan saat Nobar Derby di Jakarta Selatan bersama lebih dari 80 Gooners.',
    image: '/src/assets/images/event_nobar_party_1796211289958.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'gal-2',
    category: 'Football Gathering',
    city: 'Jakarta',
    dateLabel: 'Nov 2026',
    caption: 'Duel sengit sesi Mini Soccer 7v7 malam hari di bawah lampu sorot lapangan Pancoran.',
    image: '/src/assets/images/event_football_gathering_1796211290203.jpg',
    objectPosition: 'center top',
  },
  {
    id: 'gal-3',
    category: 'Community Meetups',
    city: 'Bandung',
    dateLabel: 'Okt 2026',
    caption: 'Kumpul sore dan foto bersama syal merah-putih menjelang kickoff akhir pekan.',
    image: '/src/assets/images/gallery_supporters_meetup_1796211291897.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'gal-4',
    category: 'Football Tournament',
    city: 'Surabaya',
    dateLabel: 'Okt 2026',
    caption: 'Trofi bergilir GunnersHub Cup yang diperebutkan oleh tim komunitas dari berbagai kota.',
    image: '/src/assets/images/event_tournament_cup_1796211291088.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'gal-5',
    category: 'Nobar Arsenal',
    city: 'Surabaya',
    dateLabel: 'Sep 2026',
    caption: 'Atmosfer tribun Emirates yang selalu menjadi inspirasi nyanyian chant di setiap kota.',
    image: '/src/assets/images/hero_emirates_night_1796211288609.jpg',
    objectPosition: 'center bottom',
  },
  {
    id: 'gal-6',
    category: 'Football Gathering',
    city: 'Bandung',
    dateLabel: 'Sep 2026',
    caption: 'Pemanasan sebelum kickoff sparring persahabatan antar skuad chapter.',
    image: '/src/assets/images/event_tournament_cup_1796211291088.jpg',
    objectPosition: 'right top',
  },
];
