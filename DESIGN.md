# Design system · Primera-Agenda

## Intent

Primera-Agenda usa una lectura editorial clara para las noticias y una interfaz de trabajo tranquila para la agenda personal. La portada pública explica el producto sin revelar información privada; la agenda se apoya en acciones directas y campos legibles.

## Foundations

- **Color:** azul tinta para lectura y estructura, azul profundo para acciones principales, verde menta para privacidad y confirmación, fondo blanco mineral para reducir fatiga visual.
- **Tipografía:** Manrope para títulos y DM Sans para cuerpo, ambas cargadas desde Google Fonts.
- **Espacio:** página amplia y aireada; listas separadas por líneas, formularios con elevación suave y bordes completos.
- **Accesibilidad:** contraste alto, etiquetas visibles, foco destacado, controles nativos y composición de una columna en móvil.

## Components

- `wordmark`: identidad tipográfica compacta con un guion verde.
- `nav-link`: navegación de dos destinos, con estado activo visible.
- `button`: acción primaria azul; `button-secondary` para copias locales.
- `entry-form`: formulario con títulos, etiquetas directas y agrupación responsive.
- listas de noticias, tareas y ejercicios: información ordenada por prioridad y separada por líneas, sin acumulación de tarjetas.

## Responsive behavior

En escritorio, la agenda combina introducción y formularios en columnas. Por debajo de 760px todos los bloques pasan a una columna, conservando una jerarquía de lectura vertical.
