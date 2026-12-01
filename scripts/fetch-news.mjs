import { writeFile } from 'node:fs/promises';

const apiKey = process.env.GNEWS_API_KEY;

if (!apiKey) {
  console.log('GNEWS_API_KEY no está configurada; se conserva data/news.json.');
  process.exit(0);
}

const endpoint = new URL('https://gnews.io/api/v4/top-headlines');
endpoint.search = new URLSearchParams({
  lang: 'es',
  max: '10',
  apikey: apiKey,
}).toString();

const response = await fetch(endpoint);
if (!response.ok) throw new Error(`La API de noticias respondió ${response.status}.`);

const payload = await response.json();
const articles = (payload.articles ?? []).map(article => ({
  title: article.title,
  description: article.description,
  source: article.source?.name ?? 'Fuente sin identificar',
  url: article.url,
  publishedAt: article.publishedAt,
}));

if (!articles.length) throw new Error('La API no devolvió artículos.');

await writeFile('data/news.json', `${JSON.stringify({
  updatedAt: new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Madrid' }).format(new Date()),
  articles,
}, null, 2)}\n`);

console.log(`Actualizadas ${articles.length} noticias.`);
