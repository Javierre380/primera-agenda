# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

HTML, CSS y JavaScript puros.

## Users

Un estudiante de primero de Desarrollo de Aplicaciones Multiplataforma que consulta la web a diario desde móvil u ordenador.

## Product Purpose

Primera-Agenda combina una portada de noticias mundiales con una agenda personal para organizar entregas, exámenes y una rutina de calistenia. El éxito es poder consultar noticias de un vistazo y mantener la planificación personal sin exponerla públicamente.

## Positioning

La información pública y los datos personales conviven sin servidor: las noticias se publican en GitHub Pages, mientras que tareas, exámenes, rutina y seguimiento solo se guardan en el navegador del usuario.

## Operating Context

Uso frecuente, desde teléfono u ordenador. Las noticias se actualizarán con GitHub Actions. La agenda registra título, tipo, fecha y hora límite, y estado pendiente o entregada. La rutina incluye ejercicios, descripción, series, descanso y progreso diario.

## Capabilities and Constraints

- La visita pública solo muestra noticias; no contiene datos personales.
- El panel personal usa `localStorage` y comienza vacío para otros visitantes.
- La primera versión incluye exportación e importación de una copia privada JSON.
- No habrá conexión con Google Calendar, Classroom ni el correo del instituto.
- El contenido y las claves privadas no se incluirán en GitHub.

## Brand Commitments

Nombre: Primera-Agenda. El producto debe sentirse útil y directo para una rutina de estudiante, no como una red social.

## Evidence on Hand

No hay identidad visual ni contenido de noticias real todavía. Las noticias se obtendrán de una API gratuita y la clave se guardará como secreto de GitHub Actions.

## Product Principles

- Noticias primero; planificación personal inmediatamente disponible para su propietario.
- Privacidad por defecto: ningún dato académico ni de progreso se publica.
- Acciones cotidianas claras y rápidas en pantallas pequeñas y grandes.
- Copias manuales sencillas para que los datos puedan conservarse y restaurarse.
