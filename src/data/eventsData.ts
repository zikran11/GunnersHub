export type EventCategory =
  | 'Watch Party'
  | 'Football Gathering'
  | 'Competition';

export type ChapterCity = 'Jakarta' | 'Bandung' | 'Surabaya';

export interface CommunityEvent {
  id: string;
  category: EventCategory;
  city: ChapterCity;
  title: string;
  bannerImage: string;
  date: string;
  timeWib: string;
  location: string;
  priceLabel: string;
  availableSlots: number;
  totalSlots: number;
  ctaLabel: string;
  shortDescription: string;
  fullDescription: string;
  highlightsTitle: string;
  highlights: string[];
  registrationInfo: string;
  whatsappMessage: string;
}

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'evt-nobar-jakarta',
    category: 'Watch Party',
    city: 'Jakarta',
    title: 'Nobar Arsenal vs Chelsea – North London Matchday',
    bannerImage: '/src/assets/images/event_nobar_party_1796211289958.jpg',
    date: 'Minggu, 06 Desember 2026',
    timeWib: '22:30 WIB (Open Gate) · Kick-off 23:30 WIB',
    location: 'Kemang Sports Lounge, Jakarta Selatan',
    priceLabel: 'Rp 65.000 (Termasuk First Drink & Stiker)',
    availableSlots: 18,
    totalSlots: 80,
    ctaLabel: 'Booking via WhatsApp',
    shortDescription:
      'Nobar big match bersama ratusan Gooners Jakarta dengan layar LED besar, chant section, dan kuis half-time berhadiah merchandise.',
    fullDescription:
      'Rayakan atmosfer Derby London langsung bersama Chapter Jakarta di Kemang Sports Lounge. Area khusus suporter dilengkapi dua layar LED utama, sound system bertenaga, serta sesi pre-match talk sebelum kick-off. Dresscode dianjurkan menggunakan jersey atau atribut merah-putih kebanggaan.',
    highlightsTitle: 'Fasilitas & Agenda Acara',
    highlights: [
      'Layar LED HD 4x2,5 meter dengan audio studio',
      'Voucher minuman dingin/panas & stiker eksklusif GunnersHub',
      'Doorprize jersey dan syal komunitas saat jeda babak pertama',
      'Area parkir luas dan ramah untuk anggota baru',
    ],
    registrationInfo:
      'Konfirmasi slot melalui WhatsApp Admin Jakarta paling lambat 3 jam sebelum open gate. Pembayaran via QRIS atau transfer bank setelah slot terkonfirmasi.',
    whatsappMessage:
      'Halo Admin GunnersHub, saya tertarik untuk mengikuti event Nobar Arsenal vs Chelsea – North London Matchday (Jakarta, 06 Desember 2026). Boleh minta informasi lebih lanjut mengenai pendaftaran dan pembayaran?',
  },
  {
    id: 'evt-gathering-jakarta',
    category: 'Football Gathering',
    city: 'Jakarta',
    title: 'GunnersHub Mini Soccer Gathering 7v7',
    bannerImage: '/src/assets/images/event_football_gathering_1796211290203.jpg',
    date: 'Rabu, 09 Desember 2026',
    timeWib: '19:30 – 21:30 WIB',
    location: 'Pancoran Soccer Field (Lapangan B), Jakarta Selatan',
    priceLabel: 'Rp 95.000 / Peserta',
    availableSlots: 6,
    totalSlots: 28,
    ctaLabel: 'Join Event',
    shortDescription:
      'Main bola bareng 7v7 lapangan sintetis standar FIFA, format rotasi tim adil, lengkap dengan fotografer aksi dan air mineral.',
    fullDescription:
      'Sesi olahraga rutin Chapter Jakarta untuk menjaga kebugaran sekaligus mempererat persaudaraan antar Gooners di lapangan hijau. Semua level kemampuan dipersilakan ikut—pembagian tim dilakukan secara seimbang oleh koordinator lapangan.',
    highlightsTitle: 'Fasilitas Lapangan Termasuk',
    highlights: [
      'Sewa lapangan rumput sintetis premium durasi 2 jam',
      'Rompi tim, bola pertandingan resmi, dan wasit pemimpin laga',
      'Air mineral & minuman isotonik di pinggir lapangan',
      'Dokumentasi foto aksi beresolusi tinggi untuk seluruh peserta',
    ],
    registrationInfo:
      'Wajib mengenakan sepatu turf/TF atau sepatu bola pul karet (dilarang pul besi). Slot dikunci setelah konfirmasi ke Admin via WhatsApp.',
    whatsappMessage:
      'Halo Admin GunnersHub, saya ingin daftar Football Gathering: GunnersHub Mini Soccer Gathering 7v7 (Jakarta, 09 Desember 2026). Apakah slot pemain masih tersedia?',
  },
  {
    id: 'evt-nobar-bandung',
    category: 'Watch Party',
    city: 'Bandung',
    title: 'Nobar Big Match: Liverpool vs Arsenal',
    bannerImage: '/src/assets/images/event_nobar_party_1796211289958.jpg',
    date: 'Sabtu, 12 Desember 2026',
    timeWib: '21:00 WIB (Open Gate) · Kick-off 22:00 WIB',
    location: 'Dago Terrace Cafe & Screen, Kota Bandung',
    priceLabel: 'Rp 50.000 (HTM + Minuman Hangat)',
    availableSlots: 14,
    totalSlots: 60,
    ctaLabel: 'Booking via WhatsApp',
    shortDescription:
      'Malam minggu penuh tensi di udara sejuk Dago. Kumpul bareng Gooners Bandung nonton duel klasik di Anfield dengan proyektor 4K.',
    fullDescription:
      'Chapter Bandung kembali menggelar nobar akhir pekan di Dago Terrace Cafe. Suasana semi-outdoor yang hangat dipadukan dengan chant bersama dan sesi tebak skor berhadiah voucher ngopi komunitas.',
    highlightsTitle: 'Detail Nobar Chapter Bandung',
    highlights: [
      'Proyektor 4K indoor & layar pendamping area teras',
      'Gratis 1 minuman pilihan (kopi susu / teh hangat)',
      'Sesi kuis trivia sejarah Arsenal sebelum pertandingan',
      'Merchandise booth resmi chapter Bandung',
    ],
    registrationInfo:
      'Kuota kursi terbatas untuk menjaga kenyamanan pandangan layar. Reservasi cepat melalui tombol WhatsApp di bawah.',
    whatsappMessage:
      'Halo Admin GunnersHub, saya tertarik untuk mengikuti event Nobar Big Match: Liverpool vs Arsenal (Bandung, 12 Desember 2026). Boleh minta informasi pemesanan tiketnya?',
  },
  {
    id: 'evt-gathering-bandung',
    category: 'Football Gathering',
    city: 'Bandung',
    title: 'Fun Futsal & Sparring Session Chapter Bandung',
    bannerImage: '/src/assets/images/event_football_gathering_1796211290203.jpg',
    date: 'Jumat, 18 Desember 2026',
    timeWib: '20:00 – 22:00 WIB',
    location: 'Queen Futsal Katamso, Kota Bandung',
    priceLabel: 'Rp 45.000 / Peserta',
    availableSlots: 8,
    totalSlots: 20,
    ctaLabel: 'Join Event',
    shortDescription:
      'Fun futsal santai setiap Jumat malam untuk Gooners Bandung dan sekitarnya. Terbuka untuk pemain reguler maupun anggota baru.',
    fullDescription:
      'Agenda mingguan paling dinanti oleh Gooners Kota Kembang. Bermain dalam atmosfer fun futsal 4 tim dengan rotasi 10 menit per game, dilanjutkan dengan ngobrol santai membahas persiapan matchday akhir pekan.',
    highlightsTitle: 'Fasilitas Peserta',
    highlights: [
      'Lapangan vinyl standar nasional bebas debu',
      'Rompi warna, bola futsal match, dan air minum bersama',
      'Kiper bergantian atau slot kiper khusus bebas biaya sewa',
      'Foto bersama & highlight video singkat untuk Instagram chapter',
    ],
    registrationInfo:
      'Gunakan sepatu futsal non-marking. Hubungi admin untuk mengamankan slot posisi pemain atau kiper.',
    whatsappMessage:
      'Halo Admin GunnersHub, saya ingin bergabung di Fun Futsal & Sparring Session Chapter Bandung (18 Desember 2026). Mohon info ketersediaan slotnya ya Min!',
  },
  {
    id: 'evt-nobar-surabaya',
    category: 'Watch Party',
    city: 'Surabaya',
    title: 'Nobar Champions Night: Arsenal vs Bayern Munich',
    bannerImage: '/src/assets/images/hero_emirates_night_1796211288609.jpg',
    date: 'Kamis, 10 Desember 2026',
    timeWib: '02:00 WIB (Open Gate) · Kick-off 03:00 WIB',
    location: 'Tunjungan Football Hub, Surabaya Pusat',
    priceLabel: 'Rp 55.000 (Termasuk Kopi & Snack Dini Hari)',
    availableSlots: 21,
    totalSlots: 50,
    ctaLabel: 'Booking via WhatsApp',
    shortDescription:
      'Laga Eropa dini hari terasa makin hidup bersama Gooners Surabaya! Tersedia paket kopi dan camilan hangat sepanjang pertandingan.',
    fullDescription:
      'Jangan begadang sendirian saat laga Liga Champions berlangsung. Chapter Surabaya membuka Tunjungan Football Hub sejak pukul 02:00 WIB dengan sajian kopi tubruk, snack hangat, dan atmosfer nobar solid hingga peluit panjang.',
    highlightsTitle: 'Keunggulan Lokasi & Paket',
    highlights: [
      'Ruang AC nyaman dengan tempat duduk bertingkat',
      'Paket 1 kopi/teh + 1 porsi camilan hangat sudah termasuk HTM',
      'Keamanan parkir motor & mobil hingga subuh',
      'Tebak pencetak gol pertama berhadiah gantungan kunci logam',
    ],
    registrationInfo:
      'Konfirmasi kehadiran H-1 agar panitia dapat menyiapkan porsi konsumsi dini hari.',
    whatsappMessage:
      'Halo Admin GunnersHub, saya mau reservasi Nobar Champions Night: Arsenal vs Bayern Munich (Surabaya, 10 Desember 2026). Mohon info pembayaran HTM-nya.',
  },
  {
    id: 'evt-competition-surabaya',
    category: 'Competition',
    city: 'Surabaya',
    title: 'GunnersHub Indonesia Cup 2026 (Mini Soccer & EA FC)',
    bannerImage: '/src/assets/images/event_tournament_cup_1796211291088.jpg',
    date: 'Sabtu – Minggu, 19–20 Desember 2026',
    timeWib: '08:00 – 17:00 WIB',
    location: 'Surabaya Sports Arena & Lounge, Surabaya Barat',
    priceLabel: 'Tim Mini Soccer Rp 450.000 · EA FC Rp 50.000',
    availableSlots: 5,
    totalSlots: 16,
    ctaLabel: 'Register via WhatsApp',
    shortDescription:
      'Turnamen tahunan bergengsi antar chapter & komunitas Gooners se-Indonesia! Memperebutkan trofi bergilir dan total hadiah Rp 7.500.000.',
    fullDescription:
      'Tunjukkan kekompakan tim chapter atau skuad tongkronganmu di GunnersHub Indonesia Cup 2026. Turnamen dua hari ini mempertandingkan cabang Mini Soccer 7v7 (maksimal 16 tim) dan Turnamen EA FC 1v1 di area lounge dengan atmosfer festival suporter.',
    highlightsTitle: 'Hadiah, Periode & Syarat Ketentuan',
    highlights: [
      'Total hadiah pembinaan Rp 7.500.000 + Trofi Juara & Jersey Original',
      'Periode pendaftaran dibuka hingga 15 Desember 2026 (atau kuota penuh)',
      'Maksimal 12 pemain terdaftar per tim Mini Soccer (wajib jersey seragam)',
      'Menjunjung tinggi fair play, bebas pemain profesional aktif Liga 1/2',
    ],
    registrationInfo:
      'Kirimkan nama tim, kota asal, dan pilihan kategori lomba melalui WhatsApp Panitia Turnamen untuk mendapatkan formulir roster resmi.',
    whatsappMessage:
      'Halo Admin GunnersHub, saya ingin mendaftar kompetisi GunnersHub Indonesia Cup 2026 di Surabaya (19–20 Desember 2026). Boleh minta syarat lengkap dan form pendaftaran tim?',
  },
];
