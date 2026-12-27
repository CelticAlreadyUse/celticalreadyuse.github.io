import type { APIRoute } from 'astro';
import { LANGS, articleHref, articlesHref, homeHref, serviceHref } from '../i18n';
import { getPosts } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const paths = await Promise.all(LANGS.map(async lang => [
    homeHref(lang), serviceHref(lang), articlesHref(lang),
    ...(await getPosts(lang)).map(post => articleHref(lang, post.data.translationKey)),
  ]));
  const urls = paths.flat().map(path => {
    const loc = new URL(path, site).href.replaceAll('&', '&amp;');
    return `<url><loc>${loc}</loc></url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    {headers: {'Content-Type':'application/xml'}});
};
