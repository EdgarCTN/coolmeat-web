# Pagina de descarga de CoolMeat

Sitio estatico (HTML, CSS y JS sin dependencias de compilacion) para repartir el APK.

## Publicar

1. Crea un repositorio **publico** en tu cuenta, por ejemplo `coolmeat-app`.
2. Sube todo el contenido de esta carpeta a la raiz del repositorio (incluido `.nojekyll`).
3. En el repositorio: **Releases > Draft a new release**. Tag `v1.0.0`, adjunta el APK y publica.
4. Edita `config.js` y cambia `TU_USUARIO/coolmeat-app` por tu usuario y repositorio reales.
5. **Settings > Pages**: Source "Deploy from a branch", rama `main`, carpeta `/ (root)`.
6. En uno o dos minutos la pagina queda en `https://TU_USUARIO.github.io/coolmeat-app/`.

## Actualizar la app

Crea una Release nueva con el APK nuevo. La pagina toma sola la ultima version, su peso y su fecha. No hay que tocar nada mas.

## Ver la pagina en tu PC

Abre `index.html` con doble clic, o desde esta carpeta ejecuta `python3 -m http.server 8000` y entra a http://localhost:8000.
