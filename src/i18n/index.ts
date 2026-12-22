export type Lang = 'en' | 'id';

export const LANGS: Lang[] = ['en', 'id'];

const en = {
  brand: 'Field notes',
  tagline: 'Personal blog by Kanisius Wahyu',
  switchLang: 'Bahasa Indonesia',
  switchLangAria: 'Read this site in Bahasa Indonesia',
  skipToContent: 'Skip to content',
  footer: 'Written by Kanisius Wahyu in Indonesia.',
  nav: {
    home: 'Home',
    articles: 'Articles',
    primary: 'Main navigation',
  },
  home: {
    eyebrow: 'Personal blog',
    title: 'Notes from work, walks, and the quiet in between.',
    intro:
      'This is my personal corner of the web, where I write down things I notice: lessons from building software, slow mornings, and the places that help me think. Nothing here is on a schedule — just field notes, gathered as I go.',
    aboutTitle: 'About me',
    about: [
      "I'm Kanisius Wahyu, a software developer based in Indonesia. Most of my days go into building web applications, untangling systems, and learning in public.",
      'Outside of work I like early walks, swimming when the water is cold, and keeping a notebook close. This blog is where those two sides meet.',
    ],
    role: 'Software developer based in Indonesia',
    topicsTitle: 'What I write about',
    topics: [
      'Software and the craft of building things',
      'Slow mornings, walks, and time outdoors',
      'Workspaces, habits, and everyday projects',
    ],
    linksTitle: 'Elsewhere',
    latestTitle: 'Latest articles',
    allArticles: 'All articles',
    readArticle: 'Read article',
  },
  articles: {
    eyebrow: 'Archive',
    title: 'Articles',
    intro:
      'Every post, newest first — short notes and longer pieces on software, places, and the habits that shape a working life.',
    back: 'All articles',
    empty: 'No articles yet.',
  },
  article: {
    by: 'By',
    untranslated: 'This article is not yet available in Bahasa Indonesia.',
  },
};

const id: typeof en = {
  brand: 'Catatan lapangan',
  tagline: 'Blog pribadi Kanisius Wahyu',
  switchLang: 'English',
  switchLangAria: 'Baca situs ini dalam bahasa Inggris',
  skipToContent: 'Lewati ke konten',
  footer: 'Ditulis oleh Kanisius Wahyu di Indonesia.',
  nav: {
    home: 'Beranda',
    articles: 'Artikel',
    primary: 'Navigasi utama',
  },
  home: {
    eyebrow: 'Blog pribadi',
    title: 'Catatan dari pekerjaan, perjalanan kaki, dan waktu-waktu tenang di antaranya.',
    intro:
      'Ini sudut pribadi saya di internet, tempat saya menuliskan hal-hal yang saya perhatikan: pelajaran dari membangun perangkat lunak, pagi yang lambat, dan tempat-tempat yang membantu saya berpikir. Tidak ada jadwal tetap di sini — hanya catatan lapangan yang saya kumpulkan sepanjang jalan.',
    aboutTitle: 'Tentang saya',
    about: [
      'Saya Kanisius Wahyu, pengembang perangkat lunak yang berbasis di Indonesia. Sebagian besar hari saya diisi dengan membangun aplikasi web, merapikan sistem, dan belajar secara terbuka.',
      'Di luar pekerjaan, saya suka berjalan pagi, berenang saat air masih dingin, dan selalu menyiapkan buku catatan di dekat saya. Blog ini adalah tempat kedua sisi itu bertemu.',
    ],
    role: 'Pengembang perangkat lunak yang berbasis di Indonesia',
    topicsTitle: 'Yang saya tulis',
    topics: [
      'Perangkat lunak dan seni membangun sesuatu',
      'Pagi yang tenang, jalan kaki, dan waktu di luar ruangan',
      'Ruang kerja, kebiasaan, dan proyek sehari-hari',
    ],
    linksTitle: 'Di tempat lain',
    latestTitle: 'Artikel terbaru',
    allArticles: 'Semua artikel',
    readArticle: 'Baca artikel',
  },
  articles: {
    eyebrow: 'Arsip',
    title: 'Artikel',
    intro:
      'Semua tulisan, dari yang terbaru — catatan singkat dan tulisan panjang tentang perangkat lunak, tempat, dan kebiasaan yang membentuk kehidupan kerja.',
    back: 'Semua artikel',
    empty: 'Belum ada artikel.',
  },
  article: {
    by: 'Oleh',
    untranslated: 'Artikel ini belum tersedia dalam bahasa Inggris.',
  },
};

export const dictionaries: Record<Lang, typeof en> = { en, id };

export function getUI(lang: Lang) {
  return dictionaries[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'id' : 'en';
}

export function homeHref(lang: Lang): string {
  return lang === 'en' ? '/' : '/id/';
}

export function articlesHref(lang: Lang): string {
  return lang === 'en' ? '/articles/' : '/id/artikel/';
}

export function articleHref(lang: Lang, slug: string): string {
  return `${articlesHref(lang)}${slug}/`;
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}
