# Primera-Agenda

Una web personal para consultar noticias internacionales y organizar una agenda privada de estudios y calistenia.

## Privacidad

La versión pública mostrará noticias. Las tareas, exámenes, rutina y seguimiento se guardarán únicamente en el navegador mediante `localStorage`; no se escribirán en archivos del repositorio ni se subirán a GitHub.

## Próximos pasos

1. Definir la interfaz responsive con la skill de diseño.
2. Crear la web estática con HTML, CSS y JavaScript.
3. Añadir el panel personal y su almacenamiento local.
4. Configurar noticias con GitHub Actions y un secreto de API.
5. Publicar con GitHub Pages.

## Noticias automáticas

El flujo `.github/workflows/update-news.yml` se ejecuta cada hora y también puede iniciarse manualmente desde la pestaña **Actions** de GitHub. Descarga noticias, actualiza el archivo público y publica de inmediato la nueva versión con GitHub Pages. Antes de activarlo con noticias reales, crea una clave gratuita en GNews y guárdala en GitHub como el secreto `GNEWS_API_KEY` (Settings → Secrets and variables → Actions). La clave nunca debe incluirse en un archivo ni en un commit.

## Aprendizaje de Git

El archivo [COMANDOS_GIT.md](COMANDOS_GIT.md) documenta los comandos aplicados al proyecto y su propósito.
