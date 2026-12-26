import type { Lang } from './index';

export const linkedin = 'https://www.linkedin.com/in/kanisius-wahyu-1703122a1/';
export const senaraUrl = 'https://senara-livid.vercel.app/';
const prices = [
  ['Essential Landing Page', '1–2'],
  ['Business Website', '2.5–5'],
  ['Professional Custom Website', '5–10'],
  ['Premium Interactive Website', '10–20'],
  ['Cinematic Immersive Experience', '20+'],
];

const copy = {
  en: {
    serviceTitle: 'Find your', serviceFocus: 'package',
    serviceIntro: 'Start with what visitors should be able to do. Explore five options, from a single campaign page to a guided 3D experience.',
    title: 'Web design &', emphasis: 'development',
    intro: 'I’m Kanisius Wahyu. Through Whayra Studio, I design and build websites that help customers explore your work, compare services and get in touch.',
    packages: 'Website packages', browse: 'Compare packages', more: 'All services', contact: 'Discuss a project',
    featured: 'Top project', project: 'Architecture studio', detail: 'View project', visit: 'Visit SENARA',
    projectIntro: 'For this architecture studio concept, visitors can walk through a villa in 3D, change its finishes and bring their choices into a consultation brief. The site is available in English, Indonesian and Arabic.',
    shots: ['Homepage','Interactive villa','Studio profile'],
    caption: 'Select a screenshot to enlarge it.', close: 'Close', preview: 'Enlarge screenshot',
    estimate: 'Prices are estimates in Indonesian rupiah. The final quote depends on content, features and integrations.',
    scope: [
      ['A single page for one offer or campaign.', 'Mobile layout, key benefits, FAQs and a direct enquiry button. Includes basic on-page SEO and image optimisation.'],
      ['A company profile that helps customers understand your business.', 'A homepage, services, company story, selected work and a contact page, with navigation and enquiry forms.'],
      ['A custom site for a brand with a growing portfolio.', 'A tailored visual system, editable content, project templates and analytics for tracking enquiries.'],
      ['An interactive site for products or services that need a closer look.', 'Guided comparisons, motion and a custom enquiry flow. Choose a calculator, booking flow or interactive catalogue to suit your business.'],
      ['An immersive showcase for architecture, property or premium products.', 'Art direction, cinematic motion and a custom interactive scene. SENARA demonstrates a 3D walkthrough with material choices and a consultation flow.'],
    ],
    cta: 'Have a project in mind?', prompt: 'Send me your business name, the goal of the website and your preferred launch date on LinkedIn.',
  },
  id: {
    serviceTitle: 'Pilih paket', serviceFocus: 'website',
    serviceIntro: 'Apa yang perlu dilakukan pengunjung di website Anda? Bandingkan lima pilihan, dari halaman promosi hingga tur interaktif 3D.',
    title: 'Jasa pembuatan', emphasis: 'website',
    intro: 'Saya Kanisius Wahyu. Lewat Whayra Studio, saya merancang dan membangun website agar calon pelanggan bisa melihat karya Anda, membandingkan layanan, dan menghubungi Anda.',
    packages: 'Paket website', browse: 'Bandingkan paket', more: 'Semua layanan', contact: 'Diskusikan proyek',
    featured: 'Top project', project: 'Studio arsitektur', detail: 'Lihat proyek', visit: 'Kunjungi SENARA',
    projectIntro: 'Dalam proyek konsep studio arsitektur ini, pengunjung bisa menjelajahi vila dalam 3D, mengganti material, dan membawa pilihannya ke ringkasan konsultasi. Situs tersedia dalam bahasa Indonesia, Inggris, dan Arab.',
    shots: ['Beranda','Vila interaktif','Profil studio'],
    caption: 'Pilih tangkapan layar untuk memperbesar.', close: 'Tutup', preview: 'Perbesar tangkapan layar',
    estimate: 'Harga berupa perkiraan. Penawaran akhir mengikuti kebutuhan konten, fitur, dan integrasi.',
    scope: [
      ['Satu halaman untuk satu penawaran atau kampanye.', 'Tampilan responsif, manfaat utama, tanya jawab, dan tombol untuk menghubungi bisnis Anda. Termasuk SEO dasar dan optimasi gambar.'],
      ['Profil perusahaan yang memperkenalkan bisnis Anda.', 'Beranda, layanan, cerita perusahaan, portofolio pilihan, dan halaman kontak, lengkap dengan navigasi dan formulir pertanyaan.'],
      ['Website khusus untuk bisnis dengan portofolio yang terus berkembang.', 'Identitas visual yang disesuaikan, konten yang bisa Anda kelola, templat proyek, dan analitik untuk melacak permintaan pelanggan.'],
      ['Website interaktif untuk produk atau layanan yang perlu dilihat lebih dekat.', 'Perbandingan produk, animasi, dan alur permintaan khusus. Pilih kalkulator, alur reservasi, atau katalog interaktif sesuai kebutuhan.'],
      ['Presentasi imersif untuk arsitektur, properti, atau produk premium.', 'Arahan visual, animasi sinematik, dan pengalaman interaktif khusus. SENARA mencontohkan tur 3D, pilihan material, dan alur konsultasi.'],
    ],
    cta: 'Punya rencana proyek?', prompt: 'Ceritakan nama bisnis, tujuan website, dan target peluncuran Anda lewat LinkedIn.',
  },
};

export function getService(lang: Lang) {
  const ui = copy[lang];
  return {
    ...ui,
    plans: prices.map(([name, cost], index) => ({
      name,
      price: lang === 'id' ? 'Rp' + cost.replace('.', ',').replace('+', '') + ' juta' + (cost.endsWith('+') ? '+' : '')
        : 'IDR ' + cost.replace('+', '') + ' million' + (cost.endsWith('+') ? '+' : ''),
      intro: ui.scope[index][0], detail: ui.scope[index][1],
    })),
  };
}
