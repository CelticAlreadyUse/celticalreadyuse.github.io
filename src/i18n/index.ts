export type Lang = 'en' | 'id';

export const LANGS: Lang[] = ['en', 'id'];

const en = {
  brand: 'Field notes',
  tagline: 'Personal blog by Kanisius Wahyu',
  switchLang: 'Bahasa Indonesia',
  switchLangAria: 'Read this site in Bahasa Indonesia',
  skipToContent: 'Skip to content',
  themeToggle: 'Dark mode',
  footer: 'Written by Kanisius Wahyu in Indonesia.',
  nav: {
    home: 'Home',
    articles: 'Articles',
    primary: 'Main navigation',
  },
  home: {
    kicker: 'Software developer · Indonesia',
    statement: 'I turn messy workflows into clear, dependable web tools.',
    intro:
      "I'm Kanisius Wahyu, a software developer who takes tangled processes — spreadsheets held together by habit, tools that don't talk to each other — and shapes them into one calm, useful application. This is my field notebook: notes on the work, and the slow mornings around it.",
    ctaPrimary: 'Read the field notes',
    ctaSecondary: 'What I can solve',
    visualLabels: ['Slow mornings', 'Morning light', 'Clean systems'],
    strip: ['Web applications', 'Internal tools', 'Workflow automation', 'Interface design'],
    problemLabel: 'The problem I solve',
    problemLead: 'Work gets stuck between people, spreadsheets, and five different tools.',
    problemBody:
      'My biggest focus is taking that tangled, manual process, stripping away the unnecessary steps, and building a web application that holds the whole workflow in one place — clear to use, reliable as it grows, and easy to maintain.',
    focusLabel: 'How I can help',
    focusTitle: 'Three ways I make work lighter.',
    focus: [
      {
        icon: 'map',
        title: 'Make it clear',
        body: 'I map the real process and turn it into a simple flow everyone understands — no guessing, no hidden steps.',
      },
      {
        icon: 'build',
        title: 'Build it properly',
        body: 'Fast, accessible web applications with interfaces that feel obvious and systems that stay steady under pressure.',
      },
      {
        icon: 'grow',
        title: 'Make it last',
        body: 'Clean code, sensible automation and documentation your team can actually use after I hand it over.',
      },
    ],
    aboutTitle: 'About me',
    about: [
      "I'm Kanisius Wahyu, a software developer based in Indonesia. Most of my days go into building web applications, untangling systems, and learning in public.",
      'Outside of work I like early walks, swimming when the water is cold, and keeping a notebook close. This blog is where those two sides meet.',
    ],
    role: 'Software developer based in Indonesia',
    facts: [
      { label: 'Based in', value: 'Indonesia' },
      { label: 'Focus', value: 'Web apps & internal tools' },
      { label: 'Off the clock', value: 'Walks, water, notebooks' },
    ],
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
  themeToggle: 'Mode gelap',
  footer: 'Ditulis oleh Kanisius Wahyu di Indonesia.',
  nav: {
    home: 'Beranda',
    articles: 'Artikel',
    primary: 'Navigasi utama',
  },
  home: {
    kicker: 'Pengembang perangkat lunak · Indonesia',
    statement: 'Saya ubah alur kerja yang berantakan jadi aplikasi web yang jelas dan andal.',
    intro:
      'Saya Kanisius Wahyu, pengembang perangkat lunak yang suka merapikan proses kusut — spreadsheet yang ditahan kebiasaan, alat yang tidak saling terhubung — lalu membentuknya jadi satu aplikasi yang tenang dan berguna. Ini buku catatan lapangan saya: tulisan tentang pekerjaan itu, dan pagi-pagi pelan di sekitarnya.',
    ctaPrimary: 'Baca catatan lapangan',
    ctaSecondary: 'Yang bisa saya pecahkan',
    visualLabels: ['Pagi yang tenang', 'Cahaya pagi', 'Sistem rapi'],
    strip: ['Aplikasi web', 'Alat internal', 'Otomasi alur kerja', 'Desain antarmuka'],
    problemLabel: 'Masalah yang saya pecahkan',
    problemLead: 'Pekerjaan tersendat di antara orang, spreadsheet, dan lima alat yang berbeda.',
    problemBody:
      'Fokus terbesar saya: mengambil proses manual yang kusut itu, membuang langkah yang tidak perlu, lalu membangun aplikasi web yang menampung seluruh alur kerja di satu tempat — jelas dipakai, andal saat berkembang, dan mudah dirawat.',
    focusLabel: 'Cara saya membantu',
    focusTitle: 'Tiga cara saya meringankan pekerjaan.',
    focus: [
      {
        icon: 'map',
        title: 'Buat jelas',
        body: 'Saya petakan proses yang sebenarnya dan mengubahnya jadi alur sederhana yang dipahami semua orang — tanpa menebak, tanpa langkah tersembunyi.',
      },
      {
        icon: 'build',
        title: 'Bangun dengan benar',
        body: 'Aplikasi web yang cepat dan aksesibel, dengan antarmuka yang terasa jelas dan sistem yang tetap stabil saat beban datang.',
      },
      {
        icon: 'grow',
        title: 'Agar bertahan lama',
        body: 'Kode bersih, otomasi yang masuk akal, dan dokumentasi yang benar-benar bisa dipakai tim setelah saya serahkan.',
      },
    ],
    aboutTitle: 'Tentang saya',
    about: [
      'Saya Kanisius Wahyu, pengembang perangkat lunak yang berbasis di Indonesia. Sebagian besar hari saya diisi dengan membangun aplikasi web, merapikan sistem, dan belajar secara terbuka.',
      'Di luar pekerjaan, saya suka berjalan pagi, berenang saat air masih dingin, dan menjaga buku catatan tetap dekat. Blog ini adalah tempat kedua sisi itu bertemu.',
    ],
    role: 'Pengembang perangkat lunak yang berbasis di Indonesia',
    facts: [
      { label: 'Berbasis di', value: 'Indonesia' },
      { label: 'Fokus', value: 'Aplikasi web & alat internal' },
      { label: 'Di luar jam kerja', value: 'Jalan kaki, air, buku catatan' },
    ],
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
