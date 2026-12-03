# Landing · Lic. Facundo Arlettaz – Fonoaudiólogo

Landing page de una sola página para Facundo Arlettaz (M.P.N 0186), San Vicente, Misiones.
HTML + CSS + JS sin build: se abre `index.html` y funciona.

```
web-facundo/
├── index.html              ← estructura y textos
├── assets/css/styles.css   ← diseño (prefijo fa-, variables de color arriba de todo)
├── assets/js/animations.js ← animaciones de scroll (GSAP + ScrollTrigger + Lenis)
├── assets/img/             ← fotos optimizadas (webp)
├── originales/             ← material que envió el cliente (logo, tarjeta, fotos)
└── ELEMENTOR.md            ← cómo pasarla a WordPress con Elementor gratis
```

## Ver en local

```bash
cd web-facundo && python3 -m http.server 8000
```

y abrir http://localhost:8000

## Identidad

| Token | Color | Uso |
|---|---|---|
| `--fa-navy` | `#284B70` | Azul del logo: botones, títulos destacados |
| `--fa-navy-deep` | `#1A3350` | Texto principal |
| `--fa-navy-ink` | `#13263C` | Fondos oscuros (cabina, CTA, footer) |
| `--fa-cream` | `#FFF9E9` | Fondo general (crema de la tarjeta) |
| `--fa-lilac` | `#8496BD` | Línea lavanda de la tarjeta, detalles |
| `--fa-lilac-light` | `#B9C6E6` | Lavanda sobre fondos oscuros |
| `--fa-teal` | `#5FC4BD` | Guiño al ambo, solo decorativo |

Tipografías (Google Fonts): **DM Serif Display** para títulos (la misma familia que "Fonoaudiólogo" en la tarjeta) y **Lexend** para el texto, pensada para que la lectura sea fácil.

## Secciones

1. Header fijo (logo, menú, "Pedir turno")
2. Hero: "Escuchar bien cambia todo", foto en arco con ondas de sonido
3. Cinta con los estudios
4. Frase que se "enciende" al hacer scroll, con una onda que se dibuja
5. Servicios en tarjetas apiladas (OEA, audiometría por juego, audiometría tonal y logoaudiometría, terapia del lenguaje)
6. Cabina sonoamortiguada y equipamiento (parallax)
7. Cómo es la consulta (4 pasos con línea de progreso)
8. Sobre mí
9. Preguntas frecuentes
10. Ubicación: Sanatorio San Marcos, mapa y localidades cercanas
11. CTA final y footer
12. Botón flotante de WhatsApp

SEO local: title, descripción y Open Graph, más los datos estructurados `MedicalBusiness` con `areaServed` (San Vicente, Dos de Mayo, San Pedro, El Soberbio y Aristóbulo del Valle).

## Fotos

| Archivo | Origen | Licencia |
|---|---|---|
| `facundo*.webp`, `cabina-ventana.webp`, `audiometro.webp`, `logo-circulo.webp` | Material del cliente | Uso propio |
| `bebe.webp` | [Wikimedia Commons – "Newborn baby sleeps in a basket"](https://commons.wikimedia.org/wiki/File:Newborn_baby_sleeps_in_a_basket.jpg), autora: Elizabeth | CC0 |
| `adulta.webp` | [Wikimedia Commons – "Smiling senior woman with curly hair portrait"](https://commons.wikimedia.org/wiki/File:Smiling_senior_woman_with_curly_hair_portrait.jpg), autor: Shixart1985 | **CC BY 2.0: requiere crédito** (ya está en el footer) |
| `otoscopia.webp` | [Wikimedia Commons – "Otoscope exam"](https://commons.wikimedia.org/wiki/File:Otoscope_exam.JPG) | Dominio público |
| `ninos-juego.webp` | StockSnap – "Children Playing" (G02Q6IVO8J) | CC0 |
| `ninos-camino.webp` | StockSnap – "People Kids" (NY963ZH6T2) | CC0 |

## Pendiente de confirmar con Facundo

- Sección "Sobre mí": dónde se formó, hace cuánto ejerce y por qué eligió la profesión. El formulario no lo respondió y el texto actual usa solo datos confirmados.
- Si para los estudios hace falta **pedido médico** o alguna preparación previa.
- Días y horarios de atención.
- El mail aparece como `fono.facuarlettaz@gmail.com` (tarjeta) y como `fonofacuarlettaz@gmail.com` (formulario). En Gmail los puntos no cuentan, así que es la misma casilla, pero conviene confirmarlo.
