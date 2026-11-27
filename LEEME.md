# APP CARE · paquete para publicar

Funciona igual que tus otros módulos: se sube tal cual a GitHub Pages (o a cualquier hospedaje con https).

1. En GitHub crea el repositorio `app-care` (Public) y sube **todo** el contenido de esta carpeta, incluidas las carpetas `modulos`, `pipc`, `biblioteca` y el archivo oculto `.nojekyll`.
2. Settings → Pages → Deploy from a branch → `main`, carpeta `/ (root)`.
3. Abre `https://TU-USUARIO.github.io/app-care/` en el teléfono y agrégala a la pantalla de inicio.

En esta versión los datos se guardan en cada dispositivo. Para que todos los usuarios compartan los datos en tiempo real se conecta un servidor (propuesta: Supabase) en `fuente/store.js`, que tiene las mismas funciones list/get/set/del.

- `fuente/`: código editable. `python3 build.py` regenera `index.html` (vista de prueba en Claude) y `standalone.html` (esta versión; cópiala como `index.html`).
- `fuente/bancoeval.js`: banco de reactivos de la Evaluación en campo, versión 1.0 piloto. Cada reactivo debe validarlo un revisor de CARE contra el DOF.
- `biblioteca/`: formatos de la biblioteca, una subcarpeta por división (`obras`, `csh`, `simulacros`; también puedes crear `normas` y `paramedicos`). Para agregar o quitar uno de forma permanente, cambia el archivo aquí y vuelve a correr `python3 fuente/build.py`, luego copia `fuente/standalone.html` como `index.html`. En la versión en la nube el administrador sube y quita formatos desde la app.
