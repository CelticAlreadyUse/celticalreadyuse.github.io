import { money, usdRate } from '../lib/pricing';
import type { Lang } from './index';

export const facebook = 'https://www.facebook.com/people/Whayra-Interactive/61597829203096/';
const whatsapp = '6285254375150';
export const phone = '+62 852-5437-5150';
export const senaraUrl = 'https://senara-livid.vercel.app/';
const prices = [
  ['Essential Landing Page', 2500000],
  ['Business Website', 4000000],
  ['Professional Custom Website', 7500000],
  ['Premium Interactive Website', 12000000],
  ['Cinematic Immersive Experience', 20000000],
] as const;

function chat(lang: Lang, plan?: string) {
  const message = lang === 'id'
    ? 'Halo Whayra Interactive, saya ingin konsultasi tentang ' + (plan ? 'paket ' + plan : 'pembuatan website untuk bisnis saya') + '.'
    : 'Hi Whayra Interactive, I’d like to discuss ' + (plan ? 'the ' + plan + ' package' : 'a website for my business') + '.';
  return 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(message);
}

const copy = {
  en: {
    serviceTitle: 'Find your', serviceFocus: 'package',
    serviceIntro: 'Compare five packages with first-year hosting, a standard .com domain, SSL, SEO and optimisation for AI search (GEO).',
    title: 'Websites that help customers', emphasis: 'choose you',
    intro: 'I’m Kanisius Wahyu. I design and build websites where customers can explore your work, compare services and come to you with a clear idea of what they need.',
    packages: 'Website packages', browse: 'Compare packages', more: 'All services', contact: 'Chat on WhatsApp',
    featured: 'Concept project', project: 'Architecture studio', detail: 'View project', visit: 'Visit SENARA',
    projectIntro: 'For this architecture studio concept, visitors can walk through a villa in 3D, change its finishes and bring their choices into a consultation brief. The site is available in English, Indonesian and Arabic.',
    shots: ['Homepage','Interactive villa','Studio profile'],
    caption: 'Select a screenshot to enlarge it.', close: 'Close', preview: 'Enlarge screenshot',
    from: 'From', chat: 'Ask on WhatsApp', included: 'Included in every package',
    basics: 'One language plus a standard .com domain, hosting and SSL for the first year. Every site adapts to mobile and desktop screens.',
    terms: 'Renewals are billed separately from year two. The final quote depends on content, features and integrations.',
    geoTitle: 'SEO and visibility in AI search',
    geoBody: 'Search engine optimisation (SEO) helps search engines find and understand your website. Generative engine optimisation (GEO) makes your business information and answers easier for AI search tools to reference.',
    geoLimit: 'Google AI Overviews and ChatGPT Search decide which sources to show. Inclusion and rankings cannot be guaranteed.',
    scope: [
      ['Promote a single offer or campaign.', 'One responsive landing page', 'Offer highlights and FAQs', 'Direct WhatsApp enquiries', 'Optimised images and on-page SEO', 'GEO basics and crawler access checks'],
      ['Introduce your business and its work.', 'Home, about and service pages', 'Portfolio and contact page', 'Enquiry form and WhatsApp', 'Page titles and internal links', 'GEO with structured business information'],
      ['Manage a portfolio that changes regularly.', 'Custom visual design', 'Editable content with a CMS', 'Reusable project templates', 'Enquiry analytics', 'Technical SEO and GEO with service FAQs'],
      ['Help customers explore and compare options.', 'Guided product comparisons', 'Custom animations', 'Calculator, booking flow or interactive catalogue', 'Tailored enquiry form', 'SEO and GEO with readable product details'],
      ['Show a property, design or product in 3D.', 'Art direction and cinematic motion', 'Custom interactive 3D scene', 'Guided tour and material choices', 'Project consultation flow', 'SEO and GEO with text descriptions of the 3D experience'],
    ],
    cta: 'What should customers be able to do on your site?', prompt: 'Send me your business name, a typical customer question and your preferred launch date on WhatsApp. I’ll help you decide which pages and features to start with.',
  },
  id: {
    serviceTitle: 'Pilih paket', serviceFocus: 'website',
    serviceIntro: 'Bandingkan lima paket dengan domain .com standar, hosting dan SSL tahun pertama, SEO, serta optimasi pencarian AI (GEO).',
    title: 'Website yang membantu pelanggan', emphasis: 'memilih Anda',
    intro: 'Saya Kanisius Wahyu. Saya merancang website agar calon pelanggan bisa melihat hasil kerja Anda, membandingkan layanan, dan tahu apa yang perlu ditanyakan saat menghubungi Anda.',
    packages: 'Paket website', browse: 'Bandingkan paket', more: 'Semua layanan', contact: 'Chat WhatsApp',
    featured: 'Proyek konsep', project: 'Studio arsitektur', detail: 'Lihat proyek', visit: 'Kunjungi SENARA',
    projectIntro: 'Dalam proyek konsep studio arsitektur ini, pengunjung bisa menjelajahi vila dalam 3D, mengganti material, dan membawa pilihannya ke ringkasan konsultasi. Situs tersedia dalam bahasa Indonesia, Inggris, dan Arab.',
    shots: ['Beranda','Vila interaktif','Profil studio'],
    caption: 'Pilih tangkapan layar untuk memperbesar.', close: 'Tutup', preview: 'Perbesar tangkapan layar',
    from: 'Mulai', chat: 'Tanya via WhatsApp', included: 'Termasuk di semua paket',
    basics: 'Satu bahasa serta domain .com standar, hosting, dan SSL untuk tahun pertama. Tampilan website menyesuaikan layar HP dan desktop.',
    terms: 'Mulai tahun kedua, biaya perpanjangan ditagih terpisah. Harga akhir mengikuti kebutuhan konten, fitur, dan integrasi.',
    geoTitle: 'SEO dan visibilitas di pencarian AI',
    geoBody: 'SEO membantu mesin pencari menemukan dan memahami website Anda. Dengan Generative Engine Optimization (GEO), saya menyusun informasi bisnis dan jawaban atas pertanyaan pelanggan agar lebih mudah dirujuk dalam pencarian AI.',
    geoLimit: 'Google AI Overviews dan ChatGPT Search menentukan sendiri sumber yang ditampilkan. Saya tidak menjamin peringkat atau kemunculan di jawaban AI.',
    scope: [
      ['Untuk promosi satu produk atau kampanye.', 'Satu halaman promosi responsif', 'Manfaat produk dan tanya jawab', 'Tombol kontak WhatsApp', 'Optimasi gambar dan SEO halaman', 'GEO dasar dan pemeriksaan akses mesin pencari'],
      ['Untuk memperkenalkan bisnis dan karya Anda.', 'Beranda, profil, dan layanan', 'Halaman portofolio dan kontak', 'Formulir pertanyaan dan WhatsApp', 'Optimasi judul dan tautan internal', 'GEO dengan data bisnis terstruktur'],
      ['Untuk portofolio yang rutin diperbarui.', 'Desain khusus sesuai identitas bisnis', 'Pengelolaan konten lewat CMS', 'Templat halaman proyek', 'Analitik permintaan pelanggan', 'SEO teknis dan GEO dengan tanya jawab layanan'],
      ['Untuk pelanggan yang perlu membandingkan pilihan.', 'Perbandingan produk terpandu', 'Animasi khusus', 'Pilihan kalkulator, reservasi, atau katalog interaktif', 'Formulir sesuai alur bisnis', 'SEO dan GEO untuk detail produk dalam teks'],
      ['Untuk menampilkan properti, desain, atau produk dalam 3D.', 'Arahan visual dan animasi sinematik', 'Adegan 3D interaktif khusus', 'Tur terpandu dan pilihan material', 'Alur konsultasi proyek', 'SEO dan GEO dengan deskripsi teks untuk konten 3D'],
    ],
    cta: 'Apa yang ingin pelanggan Anda lakukan di website?', prompt: 'Kirim nama usaha, contoh pertanyaan yang sering masuk, dan target peluncuran lewat WhatsApp. Saya akan bantu memilih halaman dan fitur yang perlu didahulukan.',
  },
};

export function getService(lang: Lang) {
  const ui = copy[lang];
  return {
    ...ui,
    whatsapp: chat(lang),
    plans: prices.map(([name, cost], index) => ({
      name, cost, whatsapp: chat(lang, name),
      price: lang === 'id' ? 'Rp' + (cost / 1e6).toLocaleString('id-ID') + ' juta'
        : money(lang, cost),
      amount: lang === 'id' ? cost : cost / usdRate,
      currency: lang === 'id' ? 'IDR' : 'USD',
      intro: ui.scope[index][0], features: ui.scope[index].slice(1),
    })),
  };
}
