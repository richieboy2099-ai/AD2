# Artificial Dynamics · Especificación del sitio web

Documento de handoff para construir la maqueta funcional en Cursor a partir del diseño hecho en Claude Design.
Versión 1.0 · Octubre 2026 · Sistema de diseño de referencia: AD v1.3 (en validación)

> **Cómo usar este documento en Cursor:** guárdalo en la raíz del proyecto como `SPEC.md` y pídele a Cursor que lo lea antes de cada tarea ("Lee SPEC.md y construye la sección 4 del home"). Construye sección por sección, no todo el sitio de una vez.

---

## 1. Objetivo y alcance

- **Qué es:** el nuevo sitio corporativo de Artificial Dynamics (AD), laboratorio latinoamericano de IA deep tech con operaciones en México y Brasil.
- **Para quién:** directivos de retail y consumo, operaciones logísticas, centros comerciales y ciudades, y áreas de talento y promotoría.
- **Trabajo principal del sitio:** explicar en segundos qué hace AD, mostrar pruebas (casos, cifras, reconocimientos) y llevar al visitante a pedir una demo.
- **Alcance de esta maqueta:** sitio estático navegable, con transiciones y animaciones, publicado en GitHub Pages. Sin CMS ni backend por ahora.
- **Contenido:** todo lo marcado como *Provisional* es texto o dato de relleno. Se reemplaza conforme AD entregue la información real.

### Reglas de contenido que no se negocian

- No nombrar clientes ni mostrar sus logos.
- No publicar datos financieros internos ni detalles del stack tecnológico propietario.
- Mensajes en clave de oportunidad, no de problema.
- Nombres de producto tal como aparecen en sus logos: **GoSharp, Kvanto, Radyus, VIZ, CTRL+**.
- Kvanto nunca se describe como pronóstico o forecasting.

---

## 2. Stack: HTML, CSS y JavaScript puros

**Regla para Cursor:** no usar frameworks (Astro, Next, React, Vue), no ejecutar `npm install` y no crear `package.json` ni `node_modules`. El sitio son archivos `.html`, `.css` y `.js` que se abren directo en el navegador.

| Necesidad | Elección | Cómo se carga |
|---|---|---|
| Estructura | HTML5 semántico, un archivo por página | Archivos `.html` |
| Estilos | CSS con variables (tokens del sistema) | `css/tokens.css`, `css/base.css`, `css/components.css`, `css/motion.css` |
| Animación al hacer scroll | **GSAP + ScrollTrigger** | `<script>` desde cdnjs, sin instalar nada |
| Scroll suave | **Lenis** | `<script>` desde jsDelivr |
| Carruseles | CSS `scroll-snap` + JS propio | Sin librería |
| Íconos | SVG de **Lucide** copiados como archivos | `img/icons/` |
| Fuentes | Google Fonts (Plus Jakarta Sans, Inter) | `<link>` en el `<head>` |
| Idiomas | Carpeta `/pt/` con copia de cada página traducida | Archivos `.html` |
| Hosting | GitHub Pages, publicando la carpeta tal cual | Sin proceso de build |

Scripts en el `<head>` de cada página (antes de `js/motion.js`):

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="/js/motion.js" defer></script>
```

**Partes repetidas (navegación y footer):** para no copiarlas a mano en cada página, `js/includes.js` las inserta desde `partials/nav.html` y `partials/footer.html`. Ojo: eso solo funciona con un servidor local. Para previsualizar, usar la extensión **Live Server** de Cursor/VS Code (clic derecho en `index.html` → *Open with Live Server*), no abrir el archivo con doble clic.

### Estructura de carpetas

```
/index.html
/soluciones/index.html
/soluciones/gosharp.html  kvanto.html  radyus.html  viz.html  ctrl-plus.html
/industrias/index.html  retail-trade.html  logistica.html  ciudades.html  talento.html
/casos/index.html
/nosotros.html
/insights/index.html
/contacto.html
/aviso-de-privacidad.html  /terminos.html  /codigo-de-etica.html
/pt/...                    mismas páginas en portugués
/partials   nav.html, footer.html (y sus versiones -pt)
/css        tokens.css, base.css, components.css, motion.css
/js         includes.js, motion.js, carousel.js, mesh.js, form.js
/video      hero-loop.mp4, hero-loop.webm, hero-poster.jpg
/img        imágenes optimizadas (WebP), /icons
/logos      SVG de AD y de los 5 productos (versión color y blanca)
```

---

## 3. Tokens del sistema de diseño

Copiar tal cual a `css/tokens.css`. Los valores vienen del sistema AD v1.2, con los ajustes de la v1.3 marcados.

```css
:root {
  /* Escala primaria (#27357B es el color de marca, tono 600) */
  --color-primary-50:  #F4F6FB;
  --color-primary-100: #E8EBF7;
  --color-primary-200: #C9D0EC;
  --color-primary-300: #9AA6D8;
  --color-primary-400: #6474BC;
  --color-primary-500: #3B4A99;
  --color-primary-600: #27357B; /* marca */
  --color-primary-700: #1F2A63;
  --color-primary-800: #18204D;
  --color-primary-900: #121838; /* secciones de énfasis, nunca negro */

  /* Neutros */
  --color-ink: #0F1530;
  --color-text-2: #5A6178;
  --color-text-3: #8A90A6;
  --color-border: #DDE1EC;
  --color-surface: #FFFFFF;
  --color-surface-alt: #F5F6FA;

  /* Semánticos (v1.3: el verde ya no es acento de botones, solo éxito) */
  --color-success: #1F9D55;
  --color-warning: #C98A0B;
  --color-error: #C2363B;
  --color-info: #27357B;

  /* v1.3 · Espectro AD y firmas de producto (valores aproximados, confirmar con la PPT del director) */
  --gradient-spectrum: linear-gradient(90deg, #E8622A 0%, #E8B931 25%, #5DB760 50%, #3A86D4 75%, #6A3FE0 100%);
  --gradient-viz:     linear-gradient(90deg, #3BB273, #3A9FC9);
  --gradient-kvanto:  linear-gradient(90deg, #C2309F, #7B3FE4);
  --gradient-gosharp: var(--gradient-spectrum);
  --gradient-radyus:  linear-gradient(90deg, #2E8B57, #3FA66A);
  --gradient-ctrl:    linear-gradient(90deg, #3A3F4B, #8A90A6);

  /* Tipografía */
  --font-display: "Plus Jakarta Sans", system-ui, sans-serif; /* 500, 600 */
  --font-body: "Inter", system-ui, sans-serif;                 /* 400, 500, 600 */

  /* Escala desktop: tamaño / interlineado */
  --fs-display: 72px;  --lh-display: 80px;
  --fs-h1: 56px;       --lh-h1: 64px;
  --fs-h2: 40px;       --lh-h2: 48px;
  --fs-h3: 28px;       --lh-h3: 36px;
  --fs-h4: 20px;       --lh-h4: 28px;
  --fs-body-l: 18px;   --lh-body-l: 28px;
  --fs-body: 16px;     --lh-body: 26px;
  --fs-small: 14px;    --lh-small: 20px;
  --fs-caption: 12px;  --lh-caption: 16px;
  --tracking-eyebrow: 0.08em;

  /* Espaciado (base 8) */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --space-24: 96px; --space-32: 128px; --space-40: 160px;

  /* Retícula */
  --container-max: 1280px;
  --grid-gutter: 24px;
  --margin-x: 80px;          /* 40px en tablet, 20px en móvil */
  --section-gap: 128px;      /* 80px en móvil */

  /* Radios */
  --radius-sm: 8px; --radius-md: 16px; --radius-lg: 24px; --radius-xl: 32px; --radius-pill: 999px;

  /* Sombras con tinte de marca */
  --shadow-1: 0 1px 2px rgba(39,53,123,.04), 0 8px 24px rgba(39,53,123,.06);
  --shadow-2: 0 2px 4px rgba(39,53,123,.06), 0 16px 40px rgba(39,53,123,.12);

  /* Foco */
  --focus-ring: 0 0 0 2px var(--color-surface), 0 0 0 4px var(--color-primary-400);

  /* Movimiento */
  --duration-fast: 150ms;     /* hover de color */
  --duration-base: 250ms;     /* botones, tarjetas, navegación */
  --duration-medium: 400ms;   /* menús, pestañas */
  --duration-carousel: 500ms;
  --duration-slow: 700ms;     /* entradas de sección */
  --duration-count: 1200ms;   /* conteo de cifras */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);

  /* Malla firma */
  --mesh-stroke: 0.9px;
  --mesh-opacity-light: 0.45;  /* rango 0.35–0.60 */
  --mesh-opacity-dark: 0.35;   /* rango 0.25–0.45 */
  --mesh-cycle: 25s;

  /* Capas */
  --z-base: 0; --z-overlay: 10; --z-nav: 100; --z-dropdown: 110; --z-modal: 200;
}

@media (max-width: 767px) {
  :root {
    --fs-display: 44px; --lh-display: 50px;
    --fs-h1: 36px;      --lh-h1: 42px;
    --fs-h2: 28px;      --lh-h2: 34px;
    --fs-h3: 22px;      --lh-h3: 28px;
    --fs-h4: 18px;      --lh-h4: 26px;
    --fs-body-l: 17px;  --lh-body-l: 26px;
    --lh-body: 24px;
    --margin-x: 20px;
    --section-gap: 80px;
  }
}
@media (min-width: 768px) and (max-width: 1023px) {
  :root { --margin-x: 40px; }
}
```

**Breakpoints:** 390 · 768 · 1024 · 1440.

### Reglas visuales clave

- **Proporción de color por página:** 70% claro, 20% azul #27357B, menos de 10% de color. El espectro AD, menos del 5%.
- **Espectro AD:** máximo una aparición por pantalla. Solo en el subrayado de la palabra clave de un titular, barras de progreso y la malla del hero a baja opacidad. Nunca como fondo ni en textos.
- **Color de producto:** solo donde aparece ese producto (línea de 4 px sobre su nombre, borde superior de su tarjeta activa, su página interior).
- **Texto:** siempre alineado a la izquierda, nunca justificado. Párrafos de 68 caracteres como máximo. Titulares en tipo oración.
- **Fondos oscuros:** usar `--color-primary-900`, nunca `#000`.
- **Botones (v1.3):** el círculo de la flecha deja de ser verde.
  - Primario: píldora `#27357B`, texto blanco, círculo blanco con flecha azul.
  - Inverso (sobre azul u oscuro): píldora blanca, texto azul, círculo azul con flecha blanca.
  - Secundario: píldora con borde, círculo azul con flecha blanca.
  - Terciario: texto con flecha.

---

## 4. Mapa del sitio

```
/                         Inicio
/soluciones/              Hub de soluciones
/soluciones/gosharp/      Página de producto (× 5: gosharp, kvanto, radyus, viz, ctrl-plus)
/industrias/              Hub de industrias
/industrias/retail-trade/ Página de industria (× 4)
/casos/                   Listado de casos de éxito
/casos/[slug]/            Detalle de caso
/nosotros/                Nosotros
/insights/                Blog, noticias y eventos
/insights/[slug]/         Artículo
/contacto/                Contacto con formulario por tipo de solicitud
/aviso-de-privacidad/  /terminos/  /codigo-de-etica/
/pt/...                   Las mismas rutas en portugués
```

### Navegación principal

Logo AD · Soluciones ▾ · Industrias ▾ · Casos · Nosotros · Insights · selector ES / PT · botón primario **Contacto**.

- **Soluciones ▾:** las 5 plataformas con su logo (columna fija de 132 px) y descripción corta, más "Ver todas las soluciones".
- **Industrias ▾:** Retail y Trade · Logística y distribución · Ciudades y espacios públicos · Talento y promotoría, con ícono y una línea de descripción.
- **Variantes:** transparente con textos blancos sobre el hero; sólida blanca con `--shadow-1` al salir del hero.
- **Móvil:** barra con logo, botón Contacto compacto e ícono de menú. Menú a pantalla completa sobre `#27357B` con acordeones.

### Productos: textos oficiales

| Producto | Descriptor | Descripción corta | Descripción larga |
|---|---|---|---|
| GoSharp | AI — Trade | Toda tu operación de ventas en una vista, con decisiones guiadas por IA. | Centraliza la operación de ventas en una sola herramienta y apoya la toma de decisiones con un motor de inteligencia artificial. |
| Kvanto | AI — Sales | Tu fuerza de campo y el punto de venta, monitoreados en tiempo real. | Ejecución y monitoreo en tiempo real del desempeño de tu fuerza de campo y del punto de venta, con cumplimiento de visitas y comunicación. |
| Radyus | AI — Logistics | Rutas y entregas bajo control, de la base al punto final. | Asigna rutas al personal, supervisa y controla el estado de las entregas, y garantiza la ejecución desde la base de operaciones hasta el punto final. |
| VIZ | AI Vision | El comportamiento del shopper en tienda, analizado en tiempo real. | Captura y enriquece los datos del shopper y su experiencia en la tienda, y los analiza en tiempo real con redes neuronales para generar insights. |
| CTRL+ | AI — Workforce *(por confirmar; antes "RH")* | Gestión de personal de promotoría, rápida y verificada. | Integra las mejores prácticas de gestión de personal de promotoría, con expedientes digitales verificados y contrataciones en tiempo récord. |

---

## 5. Página de inicio, sección por sección

Cada sección indica contenido, layout y su transición al hacer scroll. Los detalles de las animaciones están en la sección 7.

### 5.1 Hero

- **Fondo:** video en loop (20–30 s, sin audio) dentro de un contenedor con `--radius-lg` y margen lateral, altura `100svh` con mínimo 720 px. Escenas: centro de distribución, camionetas, anaquel, centro comercial, cruce urbano, promotoría y analistas, con trazos de ruta azules.
- **Capas, de abajo hacia arriba:** video → degradado animado (opcional, ver 6.2) → capa de contraste `--color-primary-900` desde la esquina inferior izquierda → grano sutil → contenido.
- **Contenido abajo a la izquierda:**
  - Eyebrow: "We are future ready."
  - Titular Display blanco: "IA de frontera, resultados medibles."
  - Subtítulo Body L: "Somos el laboratorio latinoamericano de inteligencia artificial que lleva la IA a la operación de retail, ventas de campo, logística y talento."
  - Botón inverso: "Conoce las soluciones".
- **Abajo a la derecha:** tarjeta flotante de producto (280 px, fondo `primary-900` al 70% con `backdrop-filter: blur(16px)`), rota entre los 5 productos cada 5 s, pausa con el cursor encima, paginación de 5 puntos.
- **Móvil:** titular sobre el video; tarjeta flotante debajo a ancho completo. En móvil usar la imagen de póster en lugar del video si la conexión es lenta (ver 8).
- **Transiciones:**
  - Al cargar: el video aparece con fundido de 600 ms; eyebrow, titular, subtítulo y botón entran con desplazamiento de 24 px hacia arriba y escalonado de 80 ms; la tarjeta flotante entra 200 ms después desde la derecha.
  - Al hacer scroll: el contenedor del video escala de 1 a 0.94 y redondea más sus esquinas mientras el texto sube con parallax ligero (velocidad 0.85) y se desvanece. La navegación pasa a sólida al salir del hero.

### 5.2 Introducción y cifras (fondo blanco)

- **Izquierda:** eyebrow "Quiénes somos", H2 en dos tonos: "Más de una década **convirtiendo datos en decisiones.**" (la segunda parte en `--color-primary-300`).
- **Derecha:** párrafo Body L: "Desde México y Brasil, diseñamos plataformas de IA que ya operan en miles de puntos de venta, rutas y equipos de campo. Combinamos investigación de frontera con conocimiento profundo de la operación de nuestros clientes." Botón secundario "Conoce las soluciones" y terciario "Ver video".
- **Cifras (Provisional):** +10 años de experiencia · +40 clientes · +4 países · +30 mil usuarios mensuales. Display en `#27357B`, separadas por línea.
- **Móvil:** todo apilado; cifras en cuadrícula de 2 × 2.
- **Transiciones:** el titular se revela por líneas (máscara de abajo hacia arriba, 700 ms, escalonado 100 ms). Las cifras cuentan de 0 a su valor en 1.2 s al entrar al 80% del viewport, una sola vez. Las líneas separadoras se dibujan de izquierda a derecha con `scaleX`.

### 5.3 Franja de productos (fondo blanco)

- Los 5 productos en fila, como en la lámina del director: línea de firma de 4 px arriba, nombre en mayúsculas (Plus Jakarta Sans 600) y descriptor debajo. Orden: VIZ · Kvanto · GoSharp · Radyus · CTRL+.
- Cada bloque enlaza a su página de producto.
- **Móvil:** carrusel deslizable o cuadrícula de 2 columnas.
- **Transiciones:** las líneas de firma se dibujan de izquierda a derecha en secuencia (escalonado 120 ms); nombre y descriptor entran con fundido justo después. En hover, la línea pasa de 4 a 6 px.

### 5.4 Industrias (fondo blanco)

- Eyebrow "Industrias", H2 "IA aplicada donde ocurre la operación." y terciario "Ver todas las industrias".
- Carrusel horizontal de 4 tarjetas 4:5 que sale del borde derecho de la pantalla: Retail y Trade · Logística y distribución · Ciudades y espacios públicos · Talento y promotoría. Imagen a todo el alto, degradado inferior `primary-900` al 80%, nombre en H4 blanco, una línea de descripción y botón circular con flecha.
- **Móvil:** se ve una tarjeta y media, deslizable.
- **Transiciones:**
  - Desktop: sección fijada (pin) mientras el scroll vertical desplaza el carrusel horizontalmente. Duración del pin igual al ancho extra del carrusel. Solo en ≥1024 px.
  - Las tarjetas entran escalonadas (fundido + 32 px desde la derecha). Imagen con parallax interno (se desplaza 8% más lento que la tarjeta).
  - Hover: la tarjeta sube 4 px, pasa a `--shadow-2` y la imagen escala a 103%.

### 5.5 Casos de éxito (banda azul #27357B a todo lo ancho)

- Eyebrow "Casos de éxito", H2 blanco "Resultados que se miden."
- Carrusel de tarjetas horizontales. Paginación de 4 puntos y flechas en versión para fondo azul. Sin nombres de clientes.
- Tarjeta 02, entre "Ciencia aplicada" y "A la medida". ES: chips "Del piloto a la operación" · "GoSharp"; cifra "+900K" (cuenta de 0 a 900 y muestra "+900K"); "Rutas planeadas y ejecutadas por año."; línea secundaria "Plataformas en producción, operando todos los días con equipos de campo reales."; enlace "Ver soluciones →". PT: chips "Do piloto à operação" · "GoSharp"; "+900K"; "Rotas planejadas e executadas por ano."; "Plataformas em produção, operando todos os dias com equipes de campo reais."; enlace "Ver soluções →". Imagen `img/porque/02-operacion.webp`, la misma en el fondo de la banda y en la miniatura. Fuente: AD Deck Curto PT, lámina 7.
- Fila discreta de reconocimientos en texto blanco: Global AI Solution Innovation Award · Huawei Connect, Shanghái 2023 · Startup más innovadora de LATAM · Mundo Ejecutivo 2017.
- **Transiciones:**
  - La banda azul se expande al entrar: empieza con márgenes laterales y `--radius-xl`, y llega a ancho completo sin radio cuando la sección ocupa el viewport (`clip-path: inset()` animado con el scroll).
  - Las métricas de las tarjetas cuentan de 0 a su valor al hacerse visibles.
  - El fondo del `body` cambia suavemente de blanco a azul al entrar y regresa al salir, para que la transición no se sienta como un corte.

### 5.6 Soluciones (bloque dividido sobre fondo blanco, `--radius-xl`)

- **Panel izquierdo azul:** eyebrow "Soluciones", H2 blanco "Cinco plataformas. Un mismo laboratorio.", párrafo y botón inverso "Ver todas las soluciones".
- **Panel derecho en `--color-surface-alt`:** carrusel apilado con los 5 productos (logo, descripción larga, "Conoce [producto]"), contador "1 / 5", barra de progreso con el espectro AD y flechas.
- **Móvil:** panel azul arriba, carrusel debajo.
- **Transiciones:**
  - Desktop: el panel izquierdo queda fijo (sticky) mientras el scroll avanza las tarjetas del carrusel apilado: cada tarjeta sube, la anterior se escala a 0.94 y baja su opacidad, como una pila de cartas. El contador y la barra de progreso avanzan con el scroll.
  - El borde superior de la tarjeta activa toma la firma de color de su producto (3 px).
  - En móvil, carrusel deslizable normal, sin pin.

### 5.7 Insights (fondo blanco)

- Eyebrow "Insights", H2 "Lo último de Artificial Dynamics." y pestañas Todo · Blog · Noticias · Eventos.
- Tarjeta destacada (8 columnas) + dos compactas apiladas (4 columnas). Terciario "Ver todos los insights".
- **Transiciones:** la destacada entra con revelado de imagen (`clip-path` de abajo hacia arriba, 800 ms); las compactas, con fundido escalonado. Al cambiar de pestaña, las tarjetas salen y entran con fundido cruzado de 400 ms.

### 5.8 LinkedIn (fondo `--color-surface-alt`)

- H3 "Síguenos en LinkedIn" y secundario "Ver perfil".
- 4 tarjetas de publicación (2 con botón de reproducción). Contenido curado a mano en un JSON, no un widget de terceros.
- **Móvil:** carrusel deslizable.
- **Transiciones:** entrada escalonada simple (fundido + 16 px, 80 ms entre tarjetas).

### 5.9 Cierre (fondo `--color-primary-900` con la malla firma)

- Titular Display blanco centrado: "Llevemos la IA a tu operación."
- Párrafo: "Cuéntanos tu reto y te mostramos cómo resolverlo con datos."
- Botón inverso "Hablemos" y terciario blanco "Trabaja con nosotros".
- **Transiciones:** la malla firma deriva lentamente (ciclo de 25 s) y reacciona al scroll con un ligero cambio de fase. El titular se revela palabra por palabra (escalonado 60 ms).

### 5.10 Footer (fondo #27357B)

- En el home empieza directo en las columnas (el cierre ya cumple la función de llamado). En las páginas interiores lleva arriba "Hablemos de tu operación." y botón inverso "Contacto".
- Columnas: Soluciones · Industrias · Compañía (Nosotros, Casos, Insights, Trabaja con nosotros) · Contacto (oficinas México y Brasil, correo, teléfonos: Provisional).
- Fila inferior: logo blanco, LinkedIn y correo, Términos y condiciones · Aviso de privacidad · Código de ética, selector ES / PT, "© 2026 Artificial Dynamics".
- **Móvil:** columnas en acordeón.

---

## 6. Elementos especiales

### 6.1 Video del hero

- 4 a 6 clips de 4 a 6 s, fundidos cruzados de 1 s, el último fotograma enlazado con el primero.
- Capa de contraste `#121838` entre 35% y 50%, más intensa abajo a la izquierda (puede ir horneada en el video o en CSS).
- Exportar: `hero-loop.webm` (VP9) y `hero-loop.mp4` (H.264), 1080p, sin audio, **menos de 6–8 MB en total**. Póster `hero-poster.jpg` (AVIF/WebP también).

```html
<video class="hero-video" autoplay muted loop playsinline preload="metadata"
       poster="/video/hero-poster.jpg" aria-hidden="true">
  <source src="/video/hero-loop.webm" type="video/webm">
  <source src="/video/hero-loop.mp4" type="video/mp4">
</video>
```

- Pausar el video cuando el hero sale del viewport (IntersectionObserver) para ahorrar batería.
- Con `prefers-reduced-motion: reduce`, mostrar solo el póster.

### 6.2 Degradado animado (en prueba con el director)

- Capa de 4 manchas difusas sobre el video, con `mix-blend-mode: soft-light`, animadas solo con `transform` en ciclos de 18–32 s alternados.
- La paleta, intensidad y velocidad se definen en el **Laboratorio de degradados** (artifact del proyecto): copiar de ahí el CSS final.
- Dejarlo detrás de un flag (`data-gradient="on"` en el hero) para poder mostrar versiones con y sin degradado.

### 6.3 Malla firma

- Superficie tridimensional de alambre: retícula de 34 × 22 deformada por suma de senoidales, rotación de 26°, perspectiva y densidad variable donde se curva.
- Color: degradado `--color-primary-300` → `--color-primary-500` → azul verdoso `#6FB7B8` en extremos (`#8FC3C4` sobre oscuro).
- Implementar en `<canvas>`: `z = Σ sin(k·x + φ·t)`, avanzando φ con `requestAnimationFrame` a 20 fps como máximo y solo mientras esté en el viewport.
- Máximo una malla por pantalla, nunca detrás de texto largo. Usos: borde del hero, transición entre secciones y fondo del cierre.
- Con `prefers-reduced-motion`, dibujar un solo cuadro estático.

### 6.4 Subrayado con espectro

```css
.underline-spectrum { position: relative; }
.underline-spectrum::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: -8px;
  height: 4px; border-radius: 4px; background: var(--gradient-spectrum);
  transform: scaleX(0); transform-origin: left;
  transition: transform var(--duration-slow) var(--ease-enter);
}
.underline-spectrum.is-visible::after { transform: scaleX(1); }
```

---

## 7. Movimiento y transiciones con el scroll

### 7.1 Principios

- El movimiento acompaña la lectura, nunca la interrumpe. Nada debe tardar más de 800 ms en quedar legible.
- Solo animar `transform`, `opacity` y `clip-path` (60 fps).
- Cada animación de entrada ocurre **una sola vez**. Al regresar con scroll, el contenido ya está visible.
- **El contenido debe ser visible sin JavaScript.** Ocultar elementos para animarlos solo cuando el script ya cargó (clase `.js` en `<html>`), para no dejar la página en blanco si falla.
- Con `prefers-reduced-motion: reduce`: sin scroll suave, sin pines, sin parallax ni conteos; todo aparece en su estado final.

### 7.2 Configuración base

```ts
// js/motion.js  (gsap, ScrollTrigger y Lenis llegan como globales desde el CDN)
gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

if (!reduce) {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

gsap.defaults({ ease: "expo.out", duration: 0.7 }); // equivale a --ease-enter
```

### 7.3 Catálogo de patrones

Usar atributos `data-` para que cualquier componente adopte un patrón sin código extra.

| Patrón | Atributo | Comportamiento | Valores |
|---|---|---|---|
| Aparición | `data-reveal` | Fundido + sube 24 px | 700 ms, `--ease-enter`, inicia al 85% del viewport |
| Escalonado | `data-reveal-stagger` en el contenedor | Hijos con aparición en secuencia | 60–80 ms entre hijos |
| Titular por líneas | `data-reveal-lines` | Cada línea sube desde una máscara | 700 ms, 100 ms entre líneas |
| Titular por palabras | `data-reveal-words` | Cada palabra con fundido + 12 px | 60 ms entre palabras |
| Línea que se dibuja | `data-draw` | `scaleX` de 0 a 1 desde la izquierda | 700 ms |
| Conteo | `data-count="40" data-prefix="+"` | Cuenta de 0 al valor | 1.2 s, `power2.out`, una vez |
| Revelado de imagen | `data-reveal-image` | `clip-path: inset(100% 0 0 0)` → `inset(0)` + escala 1.08 → 1 | 800 ms |
| Parallax | `data-parallax="0.85"` | Se desplaza más lento que el scroll | `scrub: true` |
| Expansión de banda | `data-expand` | `clip-path` con márgenes y radio → ancho completo | `scrub: 0.5` |
| Cambio de fondo | `data-bg="#27357B"` | El `body` interpola su color al entrar la sección | 400 ms |

Ejemplo del patrón de aparición:

```ts
const show = (el: Element) => el.classList.add("is-visible");
gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
  if (reduce) return show(el);
  gsap.from(el, {
    y: 24, autoAlpha: 0,
    scrollTrigger: { trigger: el, start: "top 85%", once: true, onEnter: () => show(el) },
  });
});
```

### 7.4 Secuencias especiales del home

| Sección | Técnica | Solo en |
|---|---|---|
| Hero | Escala 1 → 0.94 del contenedor + parallax del texto con `scrub` | Todas las pantallas |
| Industrias | `pin` de la sección + desplazamiento horizontal del carrusel con `scrub` | ≥1024 px |
| Casos | `data-expand` + cambio de fondo del body a azul | Todas |
| Soluciones | Panel izquierdo `sticky` + pila de cartas avanzando con el scroll | ≥1024 px |
| Cierre | Malla con deriva + titular por palabras | Todas |

Usar `ScrollTrigger.matchMedia()` (o `gsap.matchMedia()`) para activar pines y scroll horizontal solo en desktop, y limpiarlos al cambiar de tamaño.

### 7.5 Microinteracciones

- **Botón:** la flecha se desplaza 4 px a la derecha en hover (250 ms).
- **Tarjeta:** sube 4 px y pasa de `--shadow-1` a `--shadow-2` (250 ms).
- **Enlaces del menú:** subrayado que crece desde la izquierda (250 ms).
- **Desplegables:** fundido + 8 px hacia abajo (400 ms).
- **Navegación:** transparente → sólida en 250 ms al salir del hero; se oculta al bajar y reaparece al subir el scroll (solo después del hero).
- **Carruseles:** transición de 500 ms, arrastre con inercia en móvil.
- **Transición entre páginas:** CSS `@view-transition { navigation: auto; }` con fundido de 300 ms; el logo y la navegación permanecen fijos. En navegadores sin soporte, la página carga normal.

---

## 8. Rendimiento

- **Metas (Lighthouse móvil):** Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95. LCP < 2.5 s, CLS < 0.1.
- **Peso de la página inicial:** menos de 3 MB sin contar el video. Video total < 8 MB, cargado después del póster.
- **Imágenes:** AVIF con respaldo WebP, `srcset` por breakpoint, `loading="lazy"` excepto en el hero, dimensiones declaradas para evitar saltos.
- **Fuentes:** solo Plus Jakarta Sans 500/600 e Inter 400/500/600, autoalojadas en `woff2`, `font-display: swap`, precarga de la fuente del titular.
- **Video en móvil:** si `navigator.connection.saveData` es verdadero o la conexión es 2G/3G, mostrar solo el póster.
- **JavaScript:** cargar GSAP y Lenis solo en páginas que los usen. La malla en canvas se pausa fuera del viewport.
- **Recordatorio:** el demo anterior pesaba más de 150 MB. GitHub Pages tiene límites de tamaño por sitio y por archivo: nunca subir videos sin comprimir al repositorio.

---

## 9. Accesibilidad

- Contraste WCAG AA en todo par texto/fondo (4.5:1 texto normal, 3:1 texto grande e íconos).
- Anillo de foco visible (`--focus-ring`) en todo elemento interactivo.
- Navegación completa con teclado: menús desplegables con `Esc` para cerrar, carruseles con flechas y botones con `aria-label`.
- Áreas táctiles de 44 × 44 px mínimo en móvil.
- Texto sobre imagen o video siempre con capa de contraste.
- Videos y mallas decorativas con `aria-hidden="true"`. Tarjeta flotante rotativa con botón de pausa y `aria-live="polite"`.
- Respetar `prefers-reduced-motion` en todo (ver 7.1).
- `lang="es-MX"` en español y `lang="pt-BR"` en portugués.

---

## 10. SEO y metadatos

- Cada página con `<title>` único, `meta description`, Open Graph y Twitter Card, en su idioma.
- `hreflang` entre ES y PT, URL canónica por página.
- Imagen Open Graph de 1200 × 630 por sección principal.
- `sitemap.xml` y `robots.txt` escritos a mano en la raíz.
- Datos estructurados JSON-LD: `Organization` (nombre, logo, oficinas, redes) y `Product` en las páginas de producto.
- Encabezados en orden: un solo H1 por página.

---

## 11. Idiomas

- Español de México por defecto en `/`; portugués de Brasil en `/pt/`.
- Cada página en español tiene su copia traducida en `/pt/` con la misma estructura. Cuando cambie un texto, actualizar ambas versiones.
- Prever textos hasta 20% más largos en portugués: ningún botón o titular con ancho fijo.
- El selector ES / PT lleva a la misma página en el otro idioma, no al inicio.

---

## 12. Formulario de contacto

- Selector de tipo de solicitud en píldoras: **Quiero una demo · Prensa · Alianzas · Trabaja con nosotros**. Cada tipo cambia los campos.
- **Quiero una demo:** nombre, correo corporativo, empresa, cargo, país (México, Brasil, otro), producto de interés (5 productos + "No estoy seguro"), mensaje (área de texto de 4 líneas), aceptación del aviso de privacidad.
- **Trabaja con nosotros:** nombre, correo, área de interés, enlace a LinkedIn, CV en PDF de 5 MB máximo.
- Estados de campo: vacío, enfocado, completo, error con mensaje y deshabilitado. Mensaje de éxito: "Solicitud enviada. Te responderemos en 1 a 2 días hábiles."
- Validación en el cliente. Como el sitio es estático, el envío va a un servicio de formularios (Formspree, Basin o un endpoint de AD). **Pendiente definir con AD**; mientras tanto, el envío solo muestra el estado de éxito.
- Bloque lateral con oficinas de México y Brasil (Provisional).

---

## 13. Páginas interiores (plantillas)

| Plantilla | Secciones |
|---|---|
| Hub de soluciones | Hero corto con titular + franja de productos · bloque por producto alternando imagen y texto · casos relacionados · cierre |
| Producto | Hero con logo, descriptor y captura de la interfaz · problema que resuelve (en clave de oportunidad) · 3–4 capacidades con ícono · capturas del dashboard · métricas · industrias donde aplica · caso relacionado · cierre. La firma de color del producto aparece solo en esta página. |
| Industria | Hero fotográfico · retos de la industria · productos que aplican · caso · cierre |
| Casos | Filtro por industria y producto · tarjetas de caso · detalle con reto, solución, resultado (métrica grande) y producto usado |
| Nosotros | Propósito y posicionamiento · equipo directivo (fotos con encuadre uniforme; si falta foto, iniciales sobre `primary-100`, nunca recuadro gris) · reconocimientos · línea de tiempo (2011 Nace GoSharp · 2017 Startup más innovadora de LATAM · 2021 Nace Artificial Dynamics · 2024 Alianza con Grupo Somos Uno y llegada de CTRL+) · oficinas · cierre |
| Insights | Pestañas Todo / Blog / Noticias / Eventos · destacada + listado · artículo con tiempo de lectura y relacionados |
| Contacto | Formulario (sección 12) + oficinas |

Las animaciones de las páginas interiores usan los patrones de la sección 7.3, sin pines ni scroll horizontal.

---

## 14. Publicación en GitHub Pages

1. Subir la carpeta del sitio a un repositorio de GitHub, con `index.html` en la raíz.
2. En *Settings → Pages*, elegir la rama `main` y la carpeta raíz. No hace falta ningún proceso de build.
3. Si se usa dominio propio, archivo `public/CNAME`.
4. Videos y archivos grandes: comprimir antes de subir. Si superan el límite de GitHub, alojarlos en un CDN externo.

---

## 15. Pendientes de AD

- [ ] Confirmar los hexadecimales del espectro y de las firmas de producto (PPT del director).
- [ ] Confirmar "AI — Workforce" para CTRL+ y su color de firma (gris o naranja del logo).
- [ ] Aprobar o descartar el degradado animado del hero.
- [ ] Posicionamiento oficial y titular final del hero.
- [ ] Cifras, casos de éxito y reconocimientos publicables.
- [ ] Fotos del equipo directivo.
- [ ] Datos de contacto reales de México y Brasil.
- [ ] Servicio de envío del formulario.
- [ ] Dominio y acceso al repositorio.

---

## 16. Orden de construcción sugerido para Cursor

1. Estructura de carpetas, `css/tokens.css`, fuentes y una página base con `<head>` completo.
2. Componentes base: botones, navegación, footer, encabezado de sección.
3. `js/motion.js` con Lenis y los patrones de la sección 7.3.
4. Home, una sección a la vez (5.1 → 5.10), revisando cada una en desktop y móvil.
5. Secuencias especiales del home (7.4).
6. Plantillas interiores.
7. Versión en portugués.
8. Rendimiento, accesibilidad y SEO; auditoría con Lighthouse.
9. Publicación en GitHub Pages.
