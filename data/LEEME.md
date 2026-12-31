# Cómo editar el contenido

Todo el contenido está en estos archivos `.json`. Reglas básicas:

1. Antes de editar, `git pull`.
2. Texto entre comillas dobles `"..."`, bloques separados por coma, **sin coma después del último bloque**.
3. Nombres de fotos sin espacios ni tildes: `nombre-apellido.jpg`.
4. Si una sección queda vacía en la página, casi siempre es una coma o comilla mal puesta.

## actividades.json

Copie un bloque al inicio de la lista:

```json
{
  "titulo": "Charla: nombre de la charla",
  "categoria": "Charla",
  "fecha": "28 de agosto de 2026",
  "fechaFin": "2026-08-28",
  "lugar": "Salón 314 JBV, UIS",
  "instructor": "Nombre de quien la dio",
  "descripcion": ["Primer párrafo.", "Segundo párrafo (opcional)."],
  "imagenes": ["assets/img/actividades/2026/nombre-foto.jpg"],
  "videos": [],
  "proyecto": "",
  "enlace": ""
}
```

- `categoria`: Charla, Taller, Curso, Salida de campo, Stand o Apropiación social (los filtros se crean solos).
- `fechaFin` (año-mes-día) ordena la lista y define el año del filtro.
- `videos`: el código de YouTube (lo que va después de `youtu.be/` o `watch?v=`).
- `proyecto`: `cepita-2026` o `los-santos-2025` para que las fotos salgan también en la página de Proyectos.
- Fotos: guárdelas en `assets/img/actividades/AÑO/`, idealmente de máximo 1400 px de ancho.
- **No suba fotos de listas de asistencia** (tienen datos personales).
- Solo actividades públicas; las reuniones de junta no van.

## integrantes.json

Hay dos listas: `docentes` e `integrantes`. Cada estudiante aparece una sola vez, con los años en que ha estado en `periodos`.
Quien tenga el año de `periodoActual` sale en "Integrantes"; los demás no se muestran en la web, pero se conservan en el archivo como registro.

```json
{
  "nombre": "Nombre Apellido",
  "cargo": "Integrante",
  "desde": "2024-1",
  "programa": "Geología",
  "foto": "assets/img/integrantes/nombre-apellido.jpg",
  "descripcion": "Biografía corta (una o dos frases).",
  "linkedin": "https://www.linkedin.com/in/usuario/",
  "email": "",
  "cvlac": "",
  "periodos": ["2025", "2026"]
}
```

`desde` es el semestre de ingreso y sale en la ficha como "Integrante desde 2024-1"; si está vacío, se muestra el primer año de `periodos`.
Si `foto` está vacía se muestran las iniciales; si `linkedin`, `email` o `cvlac` están vacíos, el botón no aparece.
Use fotos cuadradas. Al empezar un año nuevo, cambie `periodoActual` y agregue el año a `periodos` de quienes siguen.

## proyectos.json

Un bloque por proyecto de extensión. `id` es el mismo valor que se pone en `proyecto` de cada actividad.

## material.json

Pósters, tesis y artículos del semillero (página **Material científico**). Copie un bloque al inicio de la lista:

```json
{
  "titulo": "Título del póster",
  "tipo": "Póster",
  "anio": "2026",
  "fecha": "2026-11-12",
  "autores": ["Nombre Apellido", "Nombre Apellido"],
  "director": "",
  "codirector": "",
  "evento": "Nombre del evento, o \"Trabajo de grado, Escuela de Geología UIS\" para una tesis",
  "lugar": "Ciudad",
  "resumen": "Resumen corto (dos o tres frases).",
  "imagen": "assets/img/material/nombre-del-poster.jpg",
  "archivo": "assets/docs/material/nombre-del-poster.pdf",
  "enlace": ""
}
```

- `tipo`: escriba exactamente `Póster`, `Tesis` o `Artículo`. `Tesis` sale en la página como "Trabajos de grado". En el menú, Material científico tiene una opción para cada tipo y la página muestra solo los del tipo elegido.
- `anio`: los botones de año se crean solos con los años de la pestaña elegida (aparecen cuando hay trabajos de dos años o más).
- `fecha`: fecha en que se presentó o publicó (`AAAA-MM-DD`, o `AAAA-MM` si no se sabe el día). La página ordena siempre del más reciente al más antiguo, sin importar en qué lugar de la lista se copie el bloque. Si falta, ordena por `anio`.
- `imagen`: foto o vista previa del póster o de la portada. Guárdela en `assets/img/material/`. Si está vacía se muestra un ícono de documento.
- `archivo`: el PDF. Guárdelo en `assets/docs/material/` o pegue un enlace de Google Drive. Si está vacío, no aparece el botón de descarga.
- `enlace`: opcional, por ejemplo el DOI del artículo o el repositorio de la UIS.
- `director` y `codirector`: solo para tesis. Cada uno sale en su propia línea de la ficha.
- `estado`: solo para tesis. Escriba `"En desarrollo"` si la tesis aún no se ha terminado; la tarjeta muestra una etiqueta "En desarrollo", sale primero y en Trabajos de grado aparecen los botones Todos / Terminados / En desarrollo. En `anio` ponga el año en que empezó. Para una tesis terminada, borre el campo o déjelo vacío.
- Los bloques que tienen `"ejemplo": true` **no se muestran** en la página. Sirven de plantilla; para verlos abra `material.html?ejemplos`. Bórrelos cuando agregue trabajos reales.
- Mientras no haya trabajos reales, la página muestra "Muy pronto".
- Para enlazar directo a un tipo use `material.html#posters`, `material.html#tesis` o `material.html#articulos`. Sin nada al final, la página muestra los pósters.

## eventos.json

Aviso de **próximo evento** en la portada (debajo de la foto principal). Copie un bloque en la lista:

```json
{
  "titulo": "Charla: título de la charla",
  "tipo": "Charla",
  "fecha": "2027-02-18",
  "hora": "4:00 p. m.",
  "lugar": "Salón 314, edificio JBV, UIS",
  "ponente": "Nombre del ponente",
  "descripcion": "Una o dos frases sobre el evento.",
  "imagen": "assets/img/eventos/flyer-charla.jpg",
  "enlace": "https://www.instagram.com/p/...",
  "textoEnlace": "Ver en Instagram"
}
```

- `fecha`: año-mes-día. La portada muestra el evento más cercano que todavía no haya pasado, con un aviso de cuántos días faltan. Al día siguiente de la fecha deja de mostrarse solo.
- Si no hay eventos próximos, la sección no aparece.
- `imagen`: el flyer que se publica en Instagram (cuadrado). Guárdelo en `assets/img/eventos/`.
- `enlace`: opcional, por ejemplo la publicación de Instagram o el formulario de inscripción. `textoEnlace` es el texto del botón.
- `hora`, `lugar`, `ponente` y `descripcion` son opcionales: si están vacíos no se muestran.
- Los bloques con `"ejemplo": true` no se muestran; para verlos abra `index.html?ejemplos`.

## noticias.json

Enlaces de publicaciones de Instagram, las más recientes primero (se muestran 3 en la portada).
Si la lista está vacía, la portada muestra un botón hacia @seget.uis.

## que-hacemos.json

Las tres secciones de "Qué hacemos" en la portada (Formación, Campo y Apropiación social). Al tocar una sección se muestran sus fotos, que cambian solas cada 4 segundos.

- Las fotos van en `assets/img/que-hacemos/`. Se pueden poner las que se quieran por sección.
- Cada foto lleva `alt`: una descripción corta de lo que se ve, para quien no puede ver la imagen.

```json
{ "src": "assets/img/que-hacemos/campo-5.jpg", "alt": "Integrantes midiendo una falla en la vía a Zapatoca" }
```
