# Pasaje a WordPress + Elementor (versión gratis)

La landing está pensada para reconstruirse en **Elementor sin Pro**. Las animaciones no dependen de "Motion Effects" (que es Pro): se activan solo con **clases CSS**, y el campo *Avanzado → Clases CSS* sí está en la versión gratis.

## 1. Base del sitio

| Qué | Dónde | Valor |
|---|---|---|
| Tema | Apariencia → Temas | **Hello Elementor** (liviano, sin estilos que choquen) |
| Plantilla de la página | Página → Plantilla | *Elementor Lienzo* o *Ancho completo* (el header y el footer van dentro de la página) |
| Colores globales | Elementor → Ajustes del sitio → Colores globales | Primario `#284B70`, Secundario `#1A3350`, Texto `#1A3350`, Acento `#8496BD`, más `#FFF9E9`, `#F6ECD2` y `#13263C` |
| Fuentes globales | Ajustes del sitio → Tipografía | Títulos: **DM Serif Display** 400 · Texto: **Lexend** 300/400/500 |
| Ancho de contenido | Ajustes del sitio → Diseño | 1200 px |
| Contenedores | Elementor → Ajustes → Funcionalidades | *Contenedor flexbox* activado |

## 2. CSS

Pegar `assets/css/styles.css` completo en **Apariencia → Personalizar → CSS adicional**. En la versión gratis no hay CSS por widget, así que todo el diseño vive ahí y se aplica por clase.

> El CSS no referencia archivos de imagen: los íconos (check y +) van embebidos como SVG `data:`. Las fotos se cargan desde los widgets de Imagen.

## 3. JavaScript (animaciones)

Al final de la página, agregar un widget **HTML** con:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script>
  /* pegar acá el contenido de assets/js/animations.js */
</script>
```

Otra opción es usar el plugin gratuito **WPCode**: un snippet "HTML" en el *footer*, solo para esta página.

Los datos estructurados (`<script type="application/ld+json">` del `<head>`) van en otro widget HTML o en WPCode, en el *header*.

## 4. Mapa de clases (qué poner en *Avanzado → Clases CSS*)

| Clase | Dónde va | Efecto |
|---|---|---|
| `fa-split` | Widget Título | Las palabras suben una a una |
| `fa-reveal` | Cualquier widget | Fundido + sube |
| `fa-stagger` | Contenedor o lista | Los hijos aparecen en cascada |
| `fa-mask-reveal` | Widget Imagen o contenedor con imagen | La imagen se descubre con máscara |
| `fa-parallax` | Imagen de fondo de la sección "Cabina" | Parallax |
| `fa-parallax-img` | Imagen dentro de un marco (hero, sobre mí) | Parallax interno |
| `fa-scrub-text` | Widget Editor de texto (frase grande) | Se enciende palabra por palabra |
| `fa-draw` | Widget HTML con el `<svg>` de la onda | El trazo se dibuja al scrollear |
| `fa-stack` + `fa-stack__item` | Contenedor de servicios + cada tarjeta | Tarjetas apiladas con `position: sticky` (sin Pro) |
| `fa-float` | Badge del hero | Flota suave |

Las clases de diseño (`fa-hero`, `fa-card`, `fa-card--alt`, `fa-booth`, `fa-faq`, `fa-location`, `fa-cta`, etc.) se ponen en los contenedores equivalentes para heredar los estilos.

## 5. Sección por sección

| Sección | Widgets de Elementor gratis |
|---|---|
| Header | Contenedor (posición fija por CSS `.fa-header`) + Imagen + Título + Menú (widget *Menú de navegación* es Pro → usar **Lista de íconos** horizontal o un widget HTML con los 4 links) + Botón |
| Hero | Contenedor 2 columnas · Título (h1) · Editor de texto · 2 Botones · Lista de íconos (datos) · Imagen · widget HTML para las ondas (`<div class="fa-waves"><span></span>…</div>`) |
| Cinta | Widget HTML (la cinta es CSS puro) |
| Frase | Widget HTML con el SVG + Editor de texto `fa-scrub-text` |
| Servicios | Contenedor `fa-stack` → 4 contenedores `fa-card fa-stack__item` (Imagen + Título + Texto + Lista) |
| Cabina | Contenedor con imagen de fondo · Título · Texto · Lista de íconos · Imagen |
| Pasos | Contenedor de 4 columnas · Título + Texto en cada paso · widget HTML para la línea |
| Sobre mí | Imagen + Título + Texto + Imagen chica del logo |
| Preguntas | Widget **Acordeón** (gratis) o widget HTML con los `<details>` actuales (recomendado: ya tiene el diseño) |
| Ubicación | Título · Texto · Botón · Lista · widget **Google Maps** (gratis) con "Sanatorio San Marcos, Av. Constitución 289, San Vicente, Misiones" |
| CTA y footer | Contenedores + Título + Texto + Botones |
| WhatsApp flotante | Widget HTML con el `<a class="fa-wa">` (posición fija por CSS) |

## 6. Responsive

Los cortes de `styles.css` (1024, 860 y 560 px) coinciden casi exactamente con los de Elementor (1024 tablet / 767 celular). Conviene revisar el orden de columnas en celular: en el hero la foto va **arriba**.

## 7. Checklist final

- [ ] Fotos subidas a Medios en **WebP**, con su texto alternativo (está en el `alt` de cada `<img>` del HTML)
- [ ] Título SEO y metadescripción (Yoast o Rank Math) copiados del `<head>`
- [ ] Favicon: Ajustes del sitio → Identidad del sitio
- [ ] Probar los links de WhatsApp en el celular
- [ ] Revisar las animaciones con *prefers-reduced-motion* (se desactivan solas)
