# Artificial Dynamics — Sistema de diseño v1.0
Laboratorio latinoamericano de IA deep tech (México y Brasil). "Convierte IA de frontera en resultados industriales medibles." Sitio en español (MX) y portugués (BR, +20% de texto).
**Fuentes:** solo el brief de texto. No se adjuntaron la imagen de layout, el logo ni los logos de producto (GoSharp, Kvanto, Radyus, VIZ, CTRL+): se usan marcadores rotulados. Datos de muestra: provisionales.

## Documento
`Sistema de Diseño.html` — 13 secciones (principios → tabla de tokens).

## Content fundamentals
Español de México, titulares en tipo oración, tono técnico y directo, orientado a resultados con cifras. Sin emoji, sin mayúsculas salvo eyebrows. Productos: GoSharp, Kvanto, Radyus, VIZ, CTRL+. Nunca nombres de cliente.

## Visual foundations
- Claro por defecto (70% claro / 20% azul #27357B / 10% acentos); bandas azules a ancho completo; énfasis en primary-900, nunca negro.
- Acento verde #1F9D55 solo en círculo de flecha, progreso, métricas positivas, éxito.
- Tipografía: Plus Jakarta Sans (500/600) titulares; Inter texto. Titulares de dos tonos solo H1/H2.
- Radios 8/16/24/32/pill; tarjetas con borde 1px #DDE1EC y sombra 1 azul tenue; hover: sube 4 px + sombra 2.
- Malla de líneas onduladas (0.75–1 px, primary-300 → verde azulado, 20–40%): máximo una por pantalla, nunca tras texto largo.
- Imagen: fotografía realista de operaciones, luz de día, fría; sin robots/cerebros/chips.
- Movimiento: 150/250/400/700 ms, ease estándar y de entrada; respeta prefers-reduced-motion. Foco: anillo 2px primary-400 con separación 2px.
- Blur/translucidez solo en tarjeta flotante de producto del hero.

## Iconography
Línea 1.5 px, extremos redondeados, retícula 24 px, estilo Lucide (CDN https://unpkg.com/lucide). Sin emoji ni íconos unicode. **Sustitución:** el set no fue provisto; Lucide es la coincidencia indicada.

## Components
Button, IconButton, Eyebrow, SectionHeading, Tag (components/core); Metric, CaseCard (components/data). Pendientes del brief: navegación, tarjetas de industria/solución/noticias/LinkedIn, formulario, Nosotros, franja de logos, footer, sección de cierre.

## Index
- styles.css → tokens/{fonts,colors,typography,spacing}.css
- components/ · thumbnail.html · SKILL.md
- Fuentes: Google Fonts (@import), sin archivos locales.
