# Jóvenes de Emaús — Landing Page Oficial

![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub__Pages-2ea44f?style=for-the-badge&logo=github)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Manifest-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

> **SOMOS EMAÚS**
>
> *"Nuestro corazón arde."* — Lc 24, 32
>
> **Fe • Amistad • Camino**

---

## Descripción

Sitio web oficial del **Grupo Juvenil "Jóvenes de Emaús"** de la **Parroquia de Nuestra Señora de Guadalupe**.

El proyecto nació de una necesidad real de la parroquia: agilizar la captación de nuevos miembros del grupo juvenil y tender un puente eficiente entre el contacto físico (el flyer o filtro con el encargado de la comunidad) y la integración digital. Esta *landing page* de bienvenida, 100% responsiva y optimizada para dispositivos móviles, centraliza las redes oficiales y el acceso al grupo de comunicación mediante un código QR dinámico, evitando la pérdida de prospectos en el proceso de registro tradicional.

La identidad visual está inspirada en el pasaje del **Camino de Emaús** (Lucas 24, 13-35): caminar juntos al caer la tarde, el corazón que arde y el encuentro con Jesús, tomando como referencia la playera oficial del grupo. La arquitectura se mantiene desacoplada (HTML, CSS y JavaScript puros, sin frameworks ni paso de compilación) para conservar una carga ultrarrápida.

---

## Vista previa / Enlace en vivo

🌐 **Despliegue en producción:** [https://bryanlr29.github.io/landing-parroquia-guadalupe/](https://bryanlr29.github.io/landing-parroquia-guadalupe/)

También puedes abrir `index.html` localmente o servir la carpeta con cualquier servidor estático.

---

## Identidad y Diseño

### Lema y pilares

- **Nombre oficial:** Jóvenes de Emaús
- **Grito / identidad:** SOMOS EMAÚS
- **Lema:** *"Nuestro corazón arde."* (Lc 24, 32)
- **Pilares:** Fe • Amistad • Camino
- **Versículo base:** *"¿No estaba ardiendo nuestro corazón dentro de nosotros cuando nos hablaba en el camino?"* — Lucas 24, 32

### Paleta oficial — Armonía Arena & Fuego de Emaús

| Rol | Uso | Hex |
| --- | --- | --- |
| Arena / pergamino cálido | Textos principales, badges y superficies | `#E8D7BE` / `#F5EDE0` |
| Tierra / carbón profundo | Fondo y contraste del glassmorphism | `#171310` / `#241D18` |
| Vino / terracota Emaús | Fuego del corazón y acentos | `#8B1E1E` / `#B83227` |
| Dorado atardecer / ámbar | Destellos, bordes y brillos | `#D4A24C` / `#F2C97D` |

### Tipografías y elementos visuales

- **Cinzel** para la identidad y títulos; **Cormorant Garamond** en itálica para el lema y la cita bíblica; **Plus Jakarta Sans** para lectura limpia (Google Fonts).
- **Estética glassmorphic cálida:** tarjetas con `backdrop-filter: blur(16px)`, bordes arena translúcidos, orbes de atardecer y partículas de brasas/destellos en `<canvas>`.
- **Logo circular:** `assets/logo-emaus.jpeg` dentro de un medallón con anillo dorado (`object-fit: cover`), con fallback de ícono si la imagen falta.
- **QR estilizado:** generado con **`qr-code-styling`** (corrección `H`, puntos `extra-rounded` con degradado vino/tierra, esquinas vino, puntos dorados, fondo arena) e **ícono central vectorial SVG** (sol dorado, colina con cruz y sendero con huellas). El marco incluye detalles sutiles: estrellas, ramita de olivo y huellas.
- **PWA:** `manifest.json` con colores de marca e ícono del grupo, además de metadatos Open Graph y `theme-color`.

---

## Estructura del Proyecto

```text
.
├── index.html        # Estructura semántica, fuentes, metadatos (Open Graph, manifest) y contenedores
├── config.js         # Fuente única de verdad: textos, pilares, enlaces, versículo, logo y QR
├── script.js         # Lógica: inyección desde config, QR estilizado, acordeón, tilt 3D y partículas
├── style.css         # Paleta Arena & Fuego, glassmorphism, animaciones y diseño responsive
├── manifest.json     # Manifiesto PWA: nombre, colores arena/tierra e íconos
├── assets/
│   └── logo-emaus.jpeg   # Logo oficial del grupo (926×929)
└── README.md
```

### `index.html`

- Badge superior: **"SOMOS EMAÚS • Parroquia de Nuestra Señora de Guadalupe"**.
- Logo en marco circular iluminado con `onerror` elegante para evitar imágenes rotas.
- Lema, pilares interactivos (**Fe • Amistad • Camino**) y acordeón **"¿Qué es Emaús? ✨"** con la cita de Lucas 24, 32 y la descripción de lo que se vive en el grupo.
- Tarjeta protagonista del **QR dinámico** con botones **Copiar enlace** y **Descargar QR**.
- Botones de **Facebook** e **Instagram** oficiales.
- Etiquetas Open Graph (`og:title`, `og:description`, `og:image`), `theme-color`, favicon y `manifest.json`.

> **Regla de contacto:** el sitio no muestra números de teléfono ni botones de contacto directo por WhatsApp; la invitación se realiza únicamente mediante el código QR dinámico y las redes sociales oficiales.

### `config.js`

Centraliza toda la configuración del sitio para editarlo sin tocar HTML, CSS ni JS:

| Clave | Contenido |
| --- | --- |
| `group` | Nombre del grupo, identidad ("SOMOS EMAÚS") y parroquia. |
| `motto` | Lema y referencia bíblica. |
| `intro` | Texto de bienvenida bajo el lema. |
| `pillars` | Nombre, frase e ícono de Font Awesome de cada pilar. |
| `groupUrl` | URL oficial del grupo que alimenta el QR dinámico y el botón Copiar enlace. |
| `social` | Enlaces y etiquetas de Facebook e Instagram oficiales. |
| `emaus` | Título, cita, referencia y descripción del acordeón. |
| `qr` | API de respaldo, tamaño y nombre de archivo al descargar. |
| `logo` | Ruta (`assets/logo-emaus.jpeg`) y texto alternativo del logo. |

### `script.js`

- **Inyección dinámica:** lee `window.EMAUS_CONFIG` y actualiza textos, pilares, enlaces y el QR.
- **QR estilizado:** usa `qr-code-styling` desde CDN y `createEmausQrIcon()` para construir el ícono SVG en `data:image/svg+xml`. Renderiza el canvas a **1024×1024** para descargas en alta calidad con `qrInstance.download({ name, extension: 'png' })` usando el nombre de `config.qr.fileName`. Si el CDN falla, muestra una imagen QR de respaldo generada por API.
- **Acordeón accesible:** `aria-expanded` y transiciones suaves de `grid-template-rows`.
- **Tilt 3D:** efecto de paralaje con `mousemove` solo en dispositivos de puntero fino (`pointer: fine`); se desactiva en táctiles (`maxTouchPoints` / `pointer: coarse`) y con `prefers-reduced-motion`.
- **Partículas optimizadas:** brasas y destellos en canvas con sprites pre-renderizados, `requestAnimationFrame`, `dt` independiente del framerate, pausa al ocultar la pestaña y menor densidad en móvil.

### `style.css`

- Variables `:root` con la paleta Arena & Fuego y tipografías.
- Glassmorphism cálido sobre fondo tierra oscura con resplandores ambientales.
- Micro-interacciones en botones, pilares, acordeón y marco del QR (`scale(1.02)` y brillo dorado).
- Diseño mobile-first con *media queries* para móvil, tablet y escritorio.
- Respeto a `prefers-reduced-motion`.

### `assets/`

Contiene el logo oficial `logo-emaus.jpeg`. Se usa en el encabezado, el manifiesto PWA y las etiquetas Open Graph. El ícono central del QR es un SVG vectorial independiente, por lo que el código QR no depende de la foto del logo.

---

## Personalización en `config.js`

Para cambiar textos, enlaces, pilares o el destino del QR solo edita `window.EMAUS_CONFIG` al inicio del proyecto:

```js
window.EMAUS_CONFIG = {
    group: {
        name: 'Jóvenes de Emaús',
        identity: 'SOMOS EMAÚS',
        parish: 'Parroquia de Nuestra Señora de Guadalupe',
    },
    motto: {
        text: 'Nuestro corazón arde.',
        reference: 'Lc 24, 32',
    },
    groupUrl: 'https://wa.me/...', // Enlace oficial del grupo (QR y Copiar enlace)
    social: {
        facebook: 'https://www.facebook.com/PastoralJuvenilNraSraGuadalupe',
        instagram: 'https://www.instagram.com/parroquialntrasradeguadalupe',
    },
    logo: {
        src: 'assets/logo-emaus.jpeg',
        alt: 'Logo Jóvenes de Emaús',
    },
};
```

- **Cambiar el enlace de invitación:** actualiza únicamente `groupUrl`; el QR y el botón Copiar enlace se regeneran automáticamente.
- **Cambiar o agregar el logo:** reemplaza `assets/logo-emaus.jpeg` y actualiza `logo.src` si cambia el nombre o la extensión.
- **Redes oficiales:**
  - Facebook: [PastoralJuvenilNraSraGuadalupe](https://www.facebook.com/PastoralJuvenilNraSraGuadalupe)
  - Instagram: [parroquialntrasradeguadalupe](https://www.instagram.com/parroquialntrasradeguadalupe?igsh=MWpicmppNW10MGgwMw==)

---

## Uso local

Abre `index.html` directamente en el navegador o sirve la carpeta con cualquier servidor estático (por ejemplo, `npx serve` o la extensión Live Server de VS Code).

> Para que el botón **Copiar enlace** use la Clipboard API se recomienda `https://` o `localhost`; en `file://` se usa un fallback automático. La descarga del QR y la carga del logo funcionan mejor sobre HTTP/HTTPS.

---

## Despliegue en GitHub Pages

El sitio está publicado con **GitHub Pages** desde la rama `main`:

- **URL pública:** [https://bryanlr29.github.io/landing-parroquia-guadalupe/](https://bryanlr29.github.io/landing-parroquia-guadalupe/)
- **Flujo de trabajo:** edita los archivos → verifica los cambios en local → haz *commit* y *push* a `main`. GitHub Pages publica automáticamente la nueva versión (no requiere build ni dependencias).
- **Configuración:** en el repositorio, `Settings → Pages`, la fuente debe apuntar a la rama `main` y a la carpeta raíz (`/`).
- **Rutas relativas:** todas las referencias (`style.css`, `config.js`, `script.js`, `manifest.json`, `assets/logo-emaus.jpeg`) son relativas, por lo que funcionan tanto en local como en el subdirectorio de GitHub Pages.
- **Caché:** si los cambios no se reflejan de inmediato, recarga forzada (`Ctrl + F5`) o revisa la pestaña **Actions** del repositorio.

---

## Notas técnicas

- Proyecto estático sin dependencias de compilación; las únicas cargas externas son Google Fonts, Font Awesome y `qr-code-styling` vía CDN.
- El QR tiene corrección de errores **H** para escanear sin fallos en cualquier celular, incluso con el ícono central.
- Si el CDN de `qr-code-styling` o la imagen del logo no cargan, el sitio aplica respaldos elegantes (QR por API e ícono de iglesia) sin romper la interfaz.
- Se recomienda mantener actualizado el año del footer y el enlace `groupUrl` cuando cambie la invitación del grupo.
