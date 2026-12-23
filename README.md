# Jóvenes de Emaús — Landing Page Oficial

Sitio web oficial del **Grupo Juvenil "Jóvenes de Emaús"** de la **Parroquia de Nuestra Señora de Guadalupe**.

> **SOMOS EMAÚS**
>
> *"Nuestro corazón arde."* — Lc 24, 32
>
> **Fe • Amistad • Camino**

La identidad visual está inspirada en el pasaje del Camino de Emaús (Lucas 24, 13-35): caminar juntos al caer la tarde, el corazón que arde y el encuentro con Jesús, tomando como referencia la playera oficial del grupo.

## Paleta oficial — Armonía Arena & Fuego de Emaús

| Rol | Color | Hex |
| --- | --- | --- |
| Arena / pergamino cálido | Textos principales, badges y superficies | `#E8D7BE` / `#F5EDE0` |
| Tierra / carbón profundo | Fondo y contraste del glassmorphism | `#171310` / `#241D18` |
| Vino / terracota Emaús | Fuego del corazón y acentos | `#8B1E1E` / `#B83227` |
| Dorado atardecer / ámbar | Destellos, bordes y brillos | `#D4A24C` / `#F2C97D` |

## Arquitectura modular

```
.
├── index.html        # Estructura semántica, fuentes y metadatos (Open Graph, manifest)
├── config.js         # Configuración central: textos, pilares, enlaces, versículo y QR
├── script.js         # Lógica: inyección desde config, QR, acordeón, tilt 3D y partículas
├── style.css         # Paleta Arena & Fuego, glassmorphism, responsive y animaciones
├── manifest.json     # PWA: colores de marca e íconos
├── assets/
│   └── logo-emaus.jpeg  # Logo oficial del grupo
└── README.md
```

### `config.js`

Fuente única de verdad. Para actualizar el sitio sin tocar HTML/CSS/JS edita `window.EMAUS_CONFIG`:

- `group`: nombre, identidad ("SOMOS EMAÚS") y parroquia.
- `motto`: lema y referencia bíblica.
- `pillars`: pilares con nombre, frase e ícono de Font Awesome.
- `groupUrl`: enlace oficial del grupo que alimenta el **QR dinámico** y el botón **Copiar enlace**. Si cambia el enlace de invitación, solo se actualiza esta línea.
- `social`: Facebook e Instagram oficiales.
- `emaus`: cita de Lucas 24, 32, referencia y descripción del grupo.
- `qr`: API generadora, tamaño y nombre de archivo al descargar.
- `logo`: ruta y texto alternativo del logo.

### `index.html`

- Tipografías Google Fonts: **Cinzel** (identidad), **Cormorant Garamond** itálica (lema y cita) y **Plus Jakarta Sans** (lectura).
- Badge superior "SOMOS EMAÚS • Parroquia de Nuestra Señora de Guadalupe".
- Logo en marco circular iluminado (`object-fit: cover`) con fallback elegante si falta `assets/logo-emaus.jpeg`.
- Lema, pilares interactivos y acordeón "¿Qué es Emaús? ✨" con Lucas 24, 32.
- Tarjeta protagonista del **QR dinámico** con botones para copiar el enlace o descargar el QR.
- Botones de **Facebook** e **Instagram** oficiales.
- Metadatos Open Graph (`og:title`, `og:description`, `og:image`), `theme-color` y `manifest.json`.

> Nota: el sitio **no** muestra números de teléfono ni botones de contacto directo por WhatsApp; la invitación se realiza únicamente a través del QR dinámico y las redes sociales oficiales.

### `script.js`

- Inyecta textos, pilares, enlaces y QR desde `config.js`.
- Genera el QR estilizado con **`qr-code-styling`** (CDN): corrección `H`, puntos degradados vino/tierra, esquinas vino, puntos dorados, fondo arena e ícono central vectorial SVG (sol, colina con cruz y sendero con huellas) sin depender de la foto del logo.
- Usa `qrInstance.download({ name, extension: 'png' })` con el nombre de `config.qr.fileName` en el botón **Descargar QR** (canvas 1024×1024), con respaldo a imagen básica si el CDN no carga.
- Acordeón accesible con `aria-expanded` y transición fluida.
- **Tilt 3D** con `mousemove` únicamente en dispositivos de puntero fino (`pointer: fine`), desactivado en táctiles (`maxTouchPoints` / `pointer: coarse`) y con `prefers-reduced-motion`.
- Partículas de brasas y destellos en `<canvas>` con sprites pre-renderizados, `requestAnimationFrame`, `dt` independiente del framerate, pausa al ocultar la pestaña y menos partículas en móvil.

### `assets/`

El logo oficial vive en `assets/logo-emaus.jpeg` y se usa en el encabezado, el ícono central del QR, el manifiesto y las etiquetas Open Graph. Mientras no exista, el encabezado muestra un ícono de iglesia como fallback y el QR se genera sin logo central.

## Uso local

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático. Para que el botón **Copiar enlace** use la Clipboard API se recomienda `https://` o `localhost`; en `file://` se usa un fallback automático.
