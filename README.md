# Adrian-CS.github.io

Portfolio personal en ES / EN / 日本語. HTML + CSS + JS, sin build: GitHub Pages lo publica tal cual.

- **Añadir o editar un proyecto:** `projects.js` (instrucciones arriba del archivo).
- **Textos de la interfaz y «Sobre mí»:** objeto `UI` al principio de `app.js`.
- **Capturas:** carpeta `img/`, enlazadas con `img:` en cada proyecto.
- **Probar en local:** `python3 -m http.server` y abrir http://localhost:8000

## Demos y «Ver en acción»

- `demos/kakeibo/`: build estático de Kakeibo (sin tocar su código) más `demo-seed.js`, que siembra datos
  **ficticios** en el navegador del visitante en el idioma del portfolio (`?lang=es|en|ja`).
- `media/<proyecto>/`: capturas y vídeos por idioma (`*-es`, `*-en`, `*-ja`), grabados en local con datos
  de ejemplo. Se enlazan desde `media:` en `projects.js`.
- Peso total: unos 5 MB. GitHub Pages admite hasta 1 GB por sitio y unos 100 GB de tráfico al mes.

### Claves de la demo de Kakeibo

La demo guarda sus datos con el prefijo `kakeibo-demo:` y en la base IndexedDB `kakeibo-demo`, separados de
cualquier otra app del mismo dominio. Si vuelves a generar `demos/kakeibo/`, aplica el mismo cambio al build y
a `demo-seed.js`.

### `.nojekyll`

GitHub Pages pasa la web por Jekyll, que ignora todo lo que empieza por `_` (`_next/` de las demos de
Next.js, `demos/canvas/_kda_strokes.js`). El fichero vacío `.nojekyll` lo desactiva: no lo borres.
