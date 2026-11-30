const fallbackNews = {
  updatedAt: 'Pendiente de conectar una API de noticias.',
  articles: [{
    title: 'Primera-Agenda está lista para recibir noticias reales',
    description: 'Esta noticia de ejemplo será reemplazada automáticamente cuando configuremos la API y GitHub Actions.',
    source: 'Primera-Agenda', url: '#', publishedAt: ''
  }]
};

const dateFormatter = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
document.querySelector('#today').textContent = dateFormatter.format(new Date());

function formatArticleDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? '' : new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
}

function articleMarkup(article, featured = false) {
  const safeUrl = article.url && article.url !== '#' ? article.url : '#';
  const target = safeUrl === '#' ? '' : 'target="_blank" rel="noopener noreferrer"';
  const description = featured && article.description ? `<p class="article-description">${article.description}</p>` : '';
  const time = formatArticleDate(article.publishedAt);
  return `<article><p class="article-meta">${article.source || 'Fuente sin identificar'}</p><h3><a href="${safeUrl}" ${target}>${article.title}</a></h3>${description}${time ? `<time datetime="${article.publishedAt}">${time}</time>` : ''}</article>`;
}

function renderNews(data) {
  const articles = Array.isArray(data.articles) ? data.articles : [];
  const featured = document.querySelector('#featured-news');
  const list = document.querySelector('#news-list');
  document.querySelector('#last-updated').textContent = data.updatedAt ? `Actualizado: ${data.updatedAt}` : 'Actualización pendiente';
  if (!articles.length) {
    document.querySelector('#news-error').hidden = false;
    document.querySelector('#news-error').textContent = 'Hoy no hay noticias disponibles.';
    return;
  }
  featured.innerHTML = articleMarkup(articles[0], true);
  list.innerHTML = articles.slice(1).map(article => `<li>${articleMarkup(article)}</li>`).join('');
}

fetch('data/news.json').then(response => {
  if (!response.ok) throw new Error('No se pudo leer el archivo de noticias.');
  return response.json();
}).then(renderNews).catch(() => {
  renderNews(fallbackNews);
  const error = document.querySelector('#news-error');
  error.hidden = false;
  error.textContent = 'No se han podido cargar las noticias actualizadas.';
});
