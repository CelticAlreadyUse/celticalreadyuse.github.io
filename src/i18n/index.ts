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
    statement: 'I replace manual workflows with reliable web applications.',
    intro:
      "I'm Kanisius Wahyu, a software developer in Indonesia. I build web applications that replace spreadsheets, disconnected tools, and manual handoffs. I write here about software, automation, and what I learn while I build projects.",
    ctaPrimary: 'Read the articles',
    ctaSecondary: 'What I solve',
    visualLabels: ['Lake in the morning', 'Coast at sunrise', 'Studio after the rebuild'],
    strip: ['Web applications', 'Internal tools', 'Workflow automation', 'Interface design'],
    problemLabel: 'The problem I solve',
    problemLead: 'Work stalls between people, spreadsheets, and disconnected tools.',
    problemBody:
      'I map the current process, remove steps that add no value, and build a web application that keeps the whole workflow in one place. The application replaces manual handoffs, records each case, and shows where work is waiting.',
    focusLabel: 'How I work',
    focusTitle: 'I map the process, build the app, and help your team run it.',
    focus: [
      {
        icon: 'map',
        title: 'Map the process',
        body: 'I record who does what, which data moves where, and where requests get stuck.',
      },
      {
        icon: 'build',
        title: 'Build the application',
        body: 'I build a web application with accessible interfaces, clear error messages, and automated tests for the steps that matter.',
      },
      {
        icon: 'grow',
        title: 'Keep it maintainable',
        body: 'I write documentation, set up deployment scripts, and train your team so they can change the application after I hand it over.',
      },
    ],
    aboutTitle: 'About me',
    about: [
      "I'm Kanisius Wahyu, a software developer based in Indonesia. I build web applications, maintain backend systems, and write about the decisions I make while building them.",
      'Outside work I walk in the morning, swim when the water is cold, and carry a notebook. I write about software here, and about the places where I think through a problem.',
    ],
    role: 'Software developer based in Indonesia',
    facts: [
      { label: 'Based in', value: 'Indonesia' },
      { label: 'Focus', value: 'Web applications and internal tools' },
      { label: 'Outside work', value: 'Morning walks, swimming, notebooks' },
    ],
    topicsTitle: 'What I write about',
    topics: [
      'Web development and the decisions behind it',
      'Automation and AI agents at work',
      'Morning walks and time outdoors',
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
      'Every article, newest first. I write about software development, automation, and the tools I use at work.',
    back: 'All articles',
    empty: 'No articles yet.',
  },
  article: {
    by: 'By',
    toc: 'On this page',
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
    statement: 'Saya ganti alur kerja manual dengan aplikasi web yang andal.',
    intro:
      'Saya Kanisius Wahyu, pengembang perangkat lunak di Indonesia. Saya membangun aplikasi web untuk menggantikan spreadsheet, alat yang terpisah, dan serah terima manual. Di sini saya menulis tentang perangkat lunak, otomasi, dan hal yang saya pelajari saat mengerjakan proyek.',
    ctaPrimary: 'Baca artikel',
    ctaSecondary: 'Yang saya selesaikan',
    visualLabels: ['Danau pagi hari', 'Pesisir saat matahari terbit', 'Studio setelah dibangun ulang'],
    strip: ['Aplikasi web', 'Alat internal', 'Otomasi alur kerja', 'Desain antarmuka'],
    problemLabel: 'Masalah yang saya selesaikan',
    problemLead: 'Pekerjaan tersendat di antara orang, spreadsheet, dan alat yang tidak saling terhubung.',
    problemBody:
      'Saya petakan proses yang berjalan sekarang, buang langkah yang tidak memberi nilai, lalu bangun aplikasi web yang menyimpan seluruh alur kerja di satu tempat. Aplikasi itu menggantikan serah terima manual, mencatat setiap kasus, dan menunjukkan di mana pekerjaan sedang menunggu.',
    focusLabel: 'Cara saya bekerja',
    focusTitle: 'Saya petakan prosesnya, bangun aplikasinya, lalu bantu tim Anda menjalankannya.',
    focus: [
      {
        icon: 'map',
        title: 'Petakan prosesnya',
        body: 'Saya catat siapa mengerjakan apa, data apa yang berpindah ke mana, dan di titik mana permintaan tersendat.',
      },
      {
        icon: 'build',
        title: 'Bangun aplikasinya',
        body: 'Saya bangun aplikasi web dengan antarmuka yang aksesibel, pesan kesalahan yang jelas, dan pengujian otomatis untuk langkah penting.',
      },
      {
        icon: 'grow',
        title: 'Jaga agar mudah dirawat',
        body: 'Saya tulis dokumentasi, siapkan skrip deployment, dan latih tim Anda agar bisa mengubah aplikasi setelah serah terima.',
      },
    ],
    aboutTitle: 'Tentang saya',
    about: [
      'Saya Kanisius Wahyu, pengembang perangkat lunak yang berbasis di Indonesia. Saya membangun aplikasi web, merawat sistem backend, dan menulis tentang keputusan yang saya ambil sepanjang prosesnya.',
      'Di luar pekerjaan, saya berjalan pagi, berenang saat air masih dingin, dan membawa buku catatan. Di sini saya menulis tentang perangkat lunak dan tempat-tempat yang membantu saya memikirkan masalah.',
    ],
    role: 'Pengembang perangkat lunak yang berbasis di Indonesia',
    facts: [
      { label: 'Berbasis di', value: 'Indonesia' },
      { label: 'Fokus', value: 'Aplikasi web dan alat internal' },
      { label: 'Di luar pekerjaan', value: 'Jalan pagi, berenang, buku catatan' },
    ],
    topicsTitle: 'Yang saya tulis',
    topics: [
      'Pengembangan web dan keputusan di baliknya',
      'Otomasi dan AI agent di pekerjaan',
      'Jalan pagi dan waktu di luar ruangan',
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
      'Semua artikel, dari yang terbaru. Saya menulis tentang pengembangan perangkat lunak, otomasi, dan alat yang saya pakai di pekerjaan.',
    back: 'Semua artikel',
    empty: 'Belum ada artikel.',
  },
  article: {
    by: 'Oleh',
    toc: 'Isi halaman',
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
