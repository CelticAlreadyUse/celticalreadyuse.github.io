export type Lang = 'en' | 'id';

export const LANGS: Lang[] = ['en', 'id'];

const en = {
  brand: 'Whayra Interactive',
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
    linksTitle: 'Elsewhere',
    latestTitle: 'Latest articles',
    allArticles: 'All articles',
    readArticle: 'Read article',
  },
  articles: {
    eyebrow: 'Whayra Interactive / Insights',
    title: 'Articles',
    intro:
      'Practical guides to choosing a website, design decisions from my projects and notes on software and AI.',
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
  brand: 'Whayra Interactive',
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
    linksTitle: 'Di tempat lain',
    latestTitle: 'Artikel terbaru',
    allArticles: 'Semua artikel',
    readArticle: 'Baca artikel',
  },
  articles: {
    eyebrow: 'Whayra Interactive / Wawasan',
    title: 'Artikel',
    intro:
      'Panduan memilih website untuk usaha Anda, cerita di balik keputusan desain, serta catatan saya tentang teknologi dan AI.',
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

export function serviceHref(lang: Lang): string {
  return homeHref(lang) + 'service/';
}
