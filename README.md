# LAB — Laboratorio de práctica

Un laboratorio de ciberseguridad **100% simulado** para practicar de forma
legal y controlada. Todo lo que hay en este sitio es falso: usuarios, claves,
archivos y sesiones. Nada de lo que se haga aquí sale de este sitio.

## Para qué es

Quiet Mind Sec enseña ciberseguridad con pruebas de concepto (POCs) y siempre le
preguntan lo mismo: **"¿y yo dónde practico?"**. Este lab es la respuesta:
un sitio normal a primer vistazo donde hay que buscar las fallas y
conseguir las marcas (`FLAG{...}`) que esconden.

## Reglas

- Solo se practica **en este sitio**.
- Nunca contra sitios reales, cuentas ajenas o sistemas que no sean tuyos
  sin un permiso por escrito.
- Todo es simulación en JavaScript del lado del cliente: no hay servidor
  ni base de datos real.

## Retos

El sitio parece una comunidad normal: entrar, buscar, muro, perfiles,
miembros, subir foto, archivos, panel y área restringida. En esas secciones hay
fallas escondidas que dan una marca distinta al explotarlas:

1. Entrar (login)
2. Buscar
3. Muro de comentarios
4. Mi perfil (bio)
5. Perfiles de otros miembros
6. Panel de administración
7. Área restringida
8. Subir foto
9. Archivos
10. Tablón de anuncios (inicio)
11. Archivos escondidos del sitio (`robots.txt`, `backup.txt` y el código fuente)

El marcador de la página principal cuenta las marcas conseguidas (se guarda
en el navegador) y tiene un botón para reiniciar.

## Activar GitHub Pages

1. En el repo: **Settings → Pages**.
2. En **Build and deployment → Source**: elegir **Deploy from a branch**.
3. Branch: **main**, carpeta **/ (root)**. Guardar.
4. El sitio queda en `https://quietmindsec.github.io/lab/`.

## Archivos

- `index.html` — portada, marcador y tablón.
- `login.html`, `buscador.html`, `muro.html`, `perfil.html`, `miembros.html`,
  `subir.html`, `archivos.html`, `admin.html`, `restringida.html` — secciones del sitio.
- `style.css`, `lab.js` — estilos y funciones compartidas.
- `robots.txt`, `backup.txt` — archivos del sitio.
