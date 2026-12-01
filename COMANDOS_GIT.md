# Historial de comandos Git

Este documento explica los comandos usados durante el proyecto. No guardes aquí claves de API, contraseñas ni datos de tu agenda.

| Comando | Para qué se usó |
| --- | --- |
| `git init -b main` | Creó el repositorio local y estableció `main` como rama principal. |
| `git add .` | Preparó los archivos iniciales para guardarlos en un commit. |
| `git commit -m "chore: inicializar Primera-Agenda"` | Guardará el punto de partida documentado del proyecto. |
| `node --check app.js` | Comprobó la sintaxis del script de noticias. |
| `node --check agenda.js` | Comprobó la sintaxis del script de agenda privada. |
| `python -m http.server 4173 --bind 127.0.0.1` | Inició una vista previa local temporal para revisar la web en el navegador. |
| `git add .` | Preparará los archivos de la primera interfaz para el segundo commit. |
| `git commit -m "feat: crear portada y agenda local"` | Guardará la portada pública y la agenda privada en el historial. |
| `git commit -m "style: aplicar paleta nocturna"` | Guardará la actualización visual a una paleta mucho más oscura. |
| `git commit -m "style: usar negro y violeta"` | Guardará el cambio a fondo negro con tipografía lavanda y acentos violetas. |
| `git commit -m "style: usar negro y naranja"` | Guardará la paleta final: fondo negro, texto crema y acentos naranjas. |
| `git remote add origin https://github.com/Javierre380/primera-agenda.git` | Conectará este repositorio local con el repositorio público de GitHub. |
| `git push -u origin main` | Subirá los commits locales a GitHub y asociará la rama local `main` con la remota. |
| `git push` | Subirá los cambios posteriores al repositorio remoto ya conectado. |
| `git commit -m "fix: publicar noticias con GitHub Pages"` | Guardará la mejora para que cada actualización de noticias se despliegue automáticamente. |

Los siguientes comandos se irán añadiendo conforme los ejecutemos y los revisaremos antes de subir cambios a GitHub.
