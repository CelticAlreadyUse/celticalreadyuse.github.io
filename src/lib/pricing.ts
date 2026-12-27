import type { Lang } from '../i18n';

export const usdRate = 16000;
export const money = (lang: Lang, rupiah: number) => lang === 'id'
  ? 'Rp' + rupiah.toLocaleString('id-ID')
  : 'US$' + (rupiah / usdRate).toLocaleString('en-US', {
      minimumFractionDigits: rupiah % usdRate ? 2 : 0, maximumFractionDigits: 2,
    });

export const extras = [
  { key: 'language', unit: 750000, multiple: true,
    id: ['Bahasa tambahan', 'Per bahasa, termasuk pemilih bahasa dan alamat halaman terpisah. Teks terjemahan dari Anda.'],
    en: ['Additional language', 'Per language, including a switcher and translated page URLs. You supply the translations.'] },
  { key: 'page', unit: 500000, multiple: true,
    id: ['Halaman tambahan', 'Per halaman dengan desain yang sudah disepakati, misalnya profil tim atau FAQ.'],
    en: ['Additional page', 'Per page using the agreed design, such as a team profile or FAQ.'] },
  { key: 'cms', unit: 2500000, multiple: false,
    id: ['Pengelola konten (CMS)', 'Perbarui teks, foto, dan proyek tanpa mengedit kode.'],
    en: ['Content management (CMS)', 'Edit text, photos and projects without touching code.'] },
  { key: 'booking', unit: 2000000, multiple: false,
    id: ['Reservasi online', 'Pengunjung memilih jadwal dan mengirim permintaan reservasi.'],
    en: ['Online booking', 'Visitors select a time and send a booking request.'] },
  { key: 'calculator', unit: 1500000, multiple: false,
    id: ['Kalkulator harga', 'Estimasi otomatis dari pilihan pengunjung dan rumus harga Anda.'],
    en: ['Price calculator', 'Live estimates based on visitor choices and your pricing rules.'] },
  { key: 'payment', unit: 3000000, multiple: false,
    id: ['Integrasi pembayaran', 'Hubungkan satu penyedia pembayaran. Biaya transaksi terpisah.'],
    en: ['Payment integration', 'Connect one payment provider. Transaction fees are separate.'] },
] as const;

export type ExtraKey = typeof extras[number]['key'];
export type Selection = Record<ExtraKey, number>;

export function estimate(plan: number, base: number, selected: Selection) {
  // Premium includes one interactive tool. Credit the higher-priced choice if both are requested.
  const included = plan === 4 ? (selected.booking ? 'booking' : selected.calculator ? 'calculator' : null) : plan === 3 ? 'cms' : null;
  const lines = extras.map(extra => {
    const free = extra.key === included;
    const count = free ? 1 : selected[extra.key];
    return { extra, count, free, cost: free ? 0 : extra.unit * count };
  }).filter(line => line.count > 0);
  return { lines, total: lines.reduce((sum, line) => sum + line.cost, base) };
}
