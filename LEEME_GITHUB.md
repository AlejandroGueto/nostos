# Νόστος 3.4.0 · Guárdame el sitio

Alejandro Güeto  
En colaboración con la asociación Asperger-TEA Sevilla

## Uso directo

Abre [Nóstos en el navegador](https://alejandrogueto.github.io/nostos/). Quien solo quiera usar la aplicación puede abrir esa dirección directamente. No tiene que descargar el ZIP ni instalar un APK.

- En la portada, pulsa **Ver el corto** o **Cómo usar Nóstos**. El corto dura 13 min 29 s y la guía dura 8 min. Ninguno empieza solo.
- Para organizar el día, escribe un nombre o apodo y pulsa **Entrar en Nóstos**. La foto es opcional.
- Arrastra el canario con el dedo o enfoca su botón con el teclado y usa Alt y las flechas. Tócalo para abrir el menú. En modo tranquilo, accede desde **Tu espacio → El canario**.
- Prueba «Canario, tengo reunión con la asociación mañana a las seis de la tarde». Revisa la fecha y pulsa **Guardar en Agenda y Calendario**. Para oír la respuesta, activa la lectura local en el asistente. Requiere una voz española instalada. También puedes escribir.
- En **Pedir espacio o compañía**, selecciona una frase, cámbiala y cópiala. Tú decides si la envías.

## Publicar una copia en GitHub Pages

1. Descomprime el ZIP en el ordenador. Conserva los nombres de archivos y carpetas. El archivo principal es `index.html`.
2. Guarda una copia de tu repositorio actual antes de sustituir su contenido. Copia el contenido descomprimido en la carpeta de publicación. Para la raíz del repositorio, `index.html`, `sw.js`, `cine/`, `models/` y `speech/` deben quedar directamente en ella. Incluye también el resto de archivos. No subas el ZIP cerrado.
3. Para enviar todos los archivos juntos, puedes abrir la carpeta del repositorio con GitHub Desktop, revisar los cambios, crear un commit y pulsar **Push origin**.
4. Si publicas desde la rama principal, en **Settings → Pages** elige **Deploy from a branch**, la rama que contiene la web y la carpeta de publicación, por ejemplo **main / (root)**. Guarda y abre la dirección HTTPS que indique Pages. No necesitas instalar dependencias ni compilar el HTML.
5. Comprueba el corto, el salto a una escena, los subtítulos, la guía y el menú del canario. Al actualizar, cierra las pestañas de la versión anterior y vuelve a abrir la dirección. No borres los datos del navegador para actualizar.

Para hacer una prueba en el ordenador, abre una terminal en la carpeta descomprimida, ejecuta `python3 -m http.server 8000` y entra en http://localhost:8000/. Abrir solo el HTML en Drive o en el gestor de archivos puede impedir la carga de las otras carpetas, el vídeo, el micrófono o el almacenamiento sin conexión.

## Privacidad y funcionamiento

Los datos personales se guardan por navegador y dirección web. Antes de cambiar de teléfono o de dominio, exporta la copia de Ajustes y guarda las grabaciones por separado. Nunca incluyas copias personales, claves ni grabaciones en el repositorio. Usa un apodo si compartes el equipo. Las personas con acceso al mismo perfil del navegador pueden ver su contenido.

En la web el corto se carga por partes al abrirlo. Se necesita conexión para verlo. La guía y el resto de ayudas se preparan en la primera carga. La primera transcripción local puede requerir descargar los archivos del modelo desde esta misma web. El dictado y la lectura dependen de los recursos y permisos del equipo. Las alarmas web pueden quedar suspendidas si el navegador se cierra o pasa a segundo plano.

En el móvil puedes añadir la dirección web a la pantalla de inicio. Si el teléfono o un antivirus alerta sobre un instalador, interrumpe la instalación y usa la web. Mantén activas las protecciones del dispositivo.

El montaje Mirada se presenta en cuatro partes consecutivas, con 24 escenas y subtítulos en español e inglés. La segunda parte se conserva en dos bloques binarios, `cine/parte-2.mp4.part0` y `cine/parte-2.mp4.part1`. El navegador los une en memoria en ese orden, sin recodificar. Mantén ambos bloques en la carpeta `cine/`. El código de reproducción está en `sitio.js`, los estilos en `sitio.css` y la ilustración del canario en `cine/canario.webp`. Las licencias de los componentes se detallan en `THIRD_PARTY.txt`.
