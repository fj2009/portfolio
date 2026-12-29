# Portafolio · ItoxCard

Portafolio personal de **ItoxCard** (`fj2009`): ciberseguridad, electrónica, criptografía aplicada, automatización con IA y desarrollo web.

- **URL:** https://fj2009.github.io/portfolio/
- **Stack:** HTML + CSS + JavaScript puro, sin build ni CDN.
- **Idiomas:** ES / EN (conmutable y persistente).
- **Tema:** oscuro / claro (respeta `prefers-color-scheme`).
- **Offline:** fuentes Inter, iconos y avatar autoalojados.

## Estructura

```
index.html          Secciones: hero, sobre mí, tecnologías, enfoque, proyectos, contacto
css/styles.css      Tema claro/oscuro, animaciones y responsive
js/icons.js         Iconos de marcas (simple-icons) y de trazo propios
js/main.js          i18n ES/EN, tema, navbar, menú móvil y marquee
assets/             Avatar, fuentes, favicons y og.png
```

## Uso local

```bash
python3 -m http.server -d . 8000
# http://localhost:8000
```

## Notas de edición

- Las traducciones viven en el diccionario `EN` de `js/main.js`; cada clave debe existir como `data-i18n` en `index.html`.
- Los iconos del marquee se referencian en `TECH` (`js/main.js`) y deben existir en `js/icons.js`.
- Si se cambia la URL de despliegue, actualizar `og:url`, `og:image` y `canonical` en `index.html`.

© 2026 ItoxCard · fj2009
