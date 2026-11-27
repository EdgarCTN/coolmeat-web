# Página de descarga de CoolMeat Thermal AI

Sitio estático (HTML, CSS y JS, sin compilación) para repartir el APK de Android desde GitHub Pages.

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Contenido de la página |
| `styles.css` | Diseño (modo claro y oscuro automáticos) |
| `app.js` | Lee la última Release de GitHub y actualiza el botón, la versión, el peso y la fecha |
| `config.js` | **Único archivo de configuración**: `usuario/repositorio` donde está la Release |
| `assets/` | Termogramas de ejemplo de la app e imagen para compartir en redes (`og-image.png`) |
| `favicon.svg` | Icono del sitio |
| `.nojekyll` | Evita que GitHub Pages procese el sitio con Jekyll |

## Publicar

1. Sube todo el contenido de esta carpeta a la raíz del repositorio (incluido `.nojekyll`).
2. En el repositorio: **Releases > Draft a new release**. Tag `v1.0.0`, adjunta el APK y publica.
   - El APK puede tener cualquier nombre que termine en `.apk`. Si la API de GitHub falla, la página usa de respaldo `releases/latest/download/coolmeat.apk`, así que lo más seguro es llamarlo `coolmeat.apk`.
3. Revisa que `config.js` tenga tu usuario y repositorio reales.
4. **Settings > Pages**: Source «Deploy from a branch», rama `main`, carpeta `/ (root)`.
5. En uno o dos minutos la página queda en `https://edgarctn.github.io/coolmeat-web/`.

## Actualizar la app

Crea una Release nueva con el APK nuevo. La página toma sola la última versión, su peso y su fecha. No hay que tocar nada más.

## Ver la página en tu PC

Desde esta carpeta ejecuta `python3 -m http.server 8000` y entra a http://localhost:8000. (Con doble clic en `index.html` también se ve, pero sin datos de la Release.)
