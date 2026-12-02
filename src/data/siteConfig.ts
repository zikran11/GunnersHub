export const SITE_CONFIG = {
  brandName: 'GunnersHub',
  brandTagline: 'Arsenal Fans Community Indonesia',
  logoPath: '/assets/aistudio/Red_and_White_Cannon_G_Emblem_3cc0fce7.png',
  heroImage: '/src/assets/images/hero_emirates_night_1796211288609.jpg',
  // Ganti nomor WhatsApp admin di bawah ini (gunakan kode negara tanpa '+' atau '0' di depan, misal 62812...)
  whatsappAdminNumber: '6281234567890',
  whatsappDisplayNumber: '+62 812-3456-7890',
  email: 'halo@gunnershub.id',
  chapters: ['Jakarta', 'Bandung', 'Surabaya'] as const,
  generalJoinMessage:
    'Halo Admin GunnersHub, saya ingin bergabung dengan komunitas resmi Gooners Indonesia dan mendapatkan info jadwal nobar serta event terbaru.',
  socialLinks: [
    { label: 'Instagram', handle: '@gunnershub.id', url: 'https://instagram.com' },
    { label: 'X / Twitter', handle: '@gunnershub_id', url: 'https://x.com' },
    { label: 'TikTok', handle: '@gunnershub.id', url: 'https://tiktok.com' },
    { label: 'YouTube', handle: 'GunnersHub TV', url: 'https://youtube.com' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = SITE_CONFIG.whatsappAdminNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
