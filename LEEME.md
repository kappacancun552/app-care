# APP CARE · paquete para publicar

Funciona igual que tus otros módulos: se sube tal cual a GitHub Pages (o a cualquier hospedaje con https).

1. En GitHub crea el repositorio `app-care` (Public) y sube **todo** el contenido de esta carpeta, incluidas las carpetas `modulos`, `pipc`, `biblioteca` y el archivo oculto `.nojekyll`.
2. Settings → Pages → Deploy from a branch → `main`, carpeta `/ (root)`.
3. Abre `https://TU-USUARIO.github.io/app-care/` en el teléfono y agrégala a la pantalla de inicio.

En esta versión los datos se guardan en cada dispositivo. Para que todos los usuarios compartan los datos en tiempo real se conecta un servidor (propuesta: Supabase) en `fuente/store.js`, que tiene las mismas funciones list/get/set/del.

- `fuente/`: código editable. `python3 build.py` regenera `index.html` (vista de prueba en Claude) y `standalone.html` (esta versión; cópiala como `index.html`).
- `fuente/bancoeval.js`: banco de reactivos de la Evaluación en campo, versión 2.0 (78 reactivos; se conserva el 1.0 para abrir evaluaciones anteriores). Cada reactivo debe validarlo un revisor de CARE contra el DOF.
- `biblioteca/`: formatos de la biblioteca, una subcarpeta por división (`obras`, `csh`, `simulacros`; también puedes crear `normas` y `paramedicos`). Para agregar o quitar uno de forma permanente, cambia el archivo aquí y vuelve a correr `python3 fuente/build.py`, luego copia `fuente/standalone.html` como `index.html`. En la versión en la nube el administrador sube y quita formatos desde la app.

## Servidor (Supabase)

Desde el 27 nov 2026 esta versión guarda los datos en el servidor Supabase del proyecto `app-care`
(datos compartidos entre todos los celulares, cuentas reales con correo y contraseña, hora del servidor en asistencia).

- `supabase/appcare.sql`: tablas, permisos por rol y funciones. Se corre una vez en Supabase › SQL Editor (se puede repetir sin perder datos).
- `fuente/supabase.json`: dirección del proyecto y clave pública (publishable). Si se borra, `build.py` genera la versión que guarda solo en el celular.
- Sin señal, lo capturado queda en una bandeja de salida del celular y se envía al volver la conexión.

## Actualización del 28 nov 2026

- `supabase/actualizacion-2026-11-28.sql`: agrega las funciones para que el administrador cambie contraseñas y elimine cuentas. Se corre una vez en Supabase › SQL Editor.
- Administración: eliminar usuario, proyecto y ambulancia (pide confirmar dos veces); asignar contraseña nueva con opción de verla mientras se escribe.
- Fotos: la app ya no fuerza la cámara; el celular ofrece cámara o galería.
- Firma: el recuadro responde mejor al dedo en iPhone y Android.
- Evaluación en campo: banco 2.0, el resultado no se muestra en pantalla; el PDF se descarga con la clave `Care2026` (está en el código de la app). Hoja 1 con el formato "25 EVALUACION".
- Inventario general: descarga en PDF y Excel, general o por proyecto (incluye sus ambulancias).

## Correcciones de seguridad (28 nov 2026)

Ver `CAMBIOS-SEGURIDAD-2026-11-28.md`. Para publicar: correr `supabase/actualizacion-2026-11-28.sql` en Supabase y subir `index.html`, `sw.js` y la carpeta `lib`. En una instalación nueva basta `supabase/appcare.sql`, que ya incluye todo.
