export type NewsCategory =
  | 'Team News'
  | 'Match Preview'
  | 'Community Updates'
  | 'Football News';

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  image?: string;
  editorialMotif: 'tactical' | 'matchday' | 'community' | 'heritage';
  excerpt: string;
  contentParagraphs: string[];
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-north-london-build-up',
    title: 'North London Intensity: Preparing for the Big Weekend Clash',
    category: 'Match Preview',
    publishedAt: '2 Dec 2026',
    readTime: '4 min read',
    author: 'Redaksi GunnersHub',
    image: '/src/assets/images/hero_emirates_night_1796211288609.jpg',
    editorialMotif: 'matchday',
    excerpt:
      'Menjelang laga krusial akhir pekan, seluruh chapter GunnersHub di Jakarta, Bandung, dan Surabaya bersiap menggelar nobar serentak dengan atmosfer Emirates.',
    contentParagraphs: [
      'Akhir pekan ini menjadi momentum penting bagi skuad Meriam London untuk menjaga konsistensi di papan atas. Disiplin lini tengah dan transisi cepat dari sektor sayap kembali menjadi sorotan utama dalam persiapan tim.',
      'Di Indonesia, antusiasme Gooners sudah terasa sejak awal pekan. Chapter Jakarta, Bandung, dan Surabaya telah menyiapkan titik kumpul nobar resmi dengan layar besar, sistem audio jernih, serta sesi pre-match banter bersama sesama anggota.',
      'Bagi anggota baru yang baru pertama kali hadir, panitia chapter menyediakan sesi perkenalan 30 menit sebelum kick-off agar suasana tetap hangat dan inklusif bagi semua kalangan suporter.',
    ],
  },
  {
    id: 'news-jakarta-bandung-gathering-recap',
    title: 'Recap Mini Soccer & Fun Gathering Chapter Jakarta–Bandung',
    category: 'Community Updates',
    publishedAt: '28 Nov 2026',
    readTime: '3 min read',
    author: 'Tim Chapter Jabodetabek',
    image: '/src/assets/images/event_football_gathering_1796211290203.jpg',
    editorialMotif: 'community',
    excerpt:
      'Lebih dari 50 Gooners berkumpul di lapangan hijau akhir pekan lalu untuk pertandingan persahabatan 7v7, coaching clinic ringan, dan silaturahmi lintas kota.',
    contentParagraphs: [
      'Gelaran Football Gathering gabungan antara chapter Jakarta dan Bandung berlangsung meriah di bawah sorot lampu lapangan mini soccer. Empat tim internal bertanding dalam format round-robin yang menjunjung tinggi sportivitas dan kebersamaan.',
      'Selain laga persahabatan, kegiatan ini juga menjadi ajang tukar jersey klasik Arsenal serta penggalangan dana sosial komunitas untuk program pembinaan sepak bola usia muda lokal.',
      'Agenda mini soccer rutin akan kembali dibuka minggu depan di Pancoran dan Katamso Bandung. Pantau bagian Events untuk mendaftarkan slot Anda lebih awal melalui WhatsApp admin.',
    ],
  },
  {
    id: 'news-tactical-midfield-evolution',
    title: 'Tactical Focus: Control, Pressing & Set-Piece Precision',
    category: 'Team News',
    publishedAt: '24 Nov 2026',
    readTime: '5 min read',
    author: 'Analis Komunitas GunnersHub',
    editorialMotif: 'tactical',
    excerpt:
      'Bedah pola permainan modern The Gunners: bagaimana struktur pressing tinggi dan variasi bola mati menjadi senjata utama sepanjang musim berjalan.',
    contentParagraphs: [
      'Salah satu ciri paling menonjol dari permainan Arsenal modern adalah keseimbangan antara kontrol penguasaan bola dan efektivitas eksekusi bola mati. Setiap pergerakan pemain di kotak penalti lawan dirancang dengan detail tinggi.',
      'Kombinasi full-back yang mampu masuk ke ruang tengah membantu menciptakan superioritas jumlah pemain saat membangun serangan dari belakang, sekaligus mempercepat pemulihan bola ketika transisi bertahan.',
      'Diskusi taktik mingguan seperti ini rutin dibahas dalam forum WhatsApp Community GunnersHub setiap selesai pertandingan sebagai ruang berbagi sudut pandang antar suporter.',
    ],
  },
  {
    id: 'news-gunnershub-cup-announcement',
    title: 'GunnersHub Indonesia Cup 2026 Officially Open for Registration',
    category: 'Football News',
    publishedAt: '19 Nov 2026',
    readTime: '3 min read',
    author: 'Panitia Turnamen Surabaya',
    image: '/src/assets/images/event_tournament_cup_1796211291088.jpg',
    editorialMotif: 'heritage',
    excerpt:
      'Turnamen tahunan komunitas penggemar Arsenal se-Indonesia resmi dibuka di Surabaya dengan kategori Mini Soccer 7v7 dan kompetisi EA FC.',
    contentParagraphs: [
      'Setelah sukses pada edisi sebelumnya, GunnersHub Indonesia Cup kembali hadir mempertemukan tim-tim regional dan komunitas chapter dalam atmosfer kompetisi yang kompetitif namun tetap penuh persaudaraan.',
      'Tahun ini, tuan rumah Surabaya menyiapkan dua kategori utama: Turnamen Mini Soccer 7v7 untuk 16 tim komunitas serta Turnamen EA FC untuk 32 peserta individu di area lounge.',
      'Total hadiah pembinaan senilai Rp 7.500.000 beserta trofi bergilir dan jersey original menanti para pemenang. Pendaftaran tim dapat langsung dilakukan melalui tombol WhatsApp pada detail event.',
    ],
  },
];
