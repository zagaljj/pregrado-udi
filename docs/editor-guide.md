# Guía para editores — Pages CMS

Esta guía es para las personas que van a cargar y actualizar contenido del
sitio (eventos, productos de UDIStore y carreras) sin tocar código.

## 1. ¿Qué es Pages CMS?

Es un panel web donde podés editar el contenido del sitio con formularios,
sin necesidad de saber programar. Cada vez que guardás un cambio, el sitio
se actualiza solo en 1-2 minutos.

**URL**: https://app.pagescms.org

## 2. Cómo entrar

1. Andá a https://app.pagescms.org.
2. Iniciá sesión con tu cuenta de GitHub (botón "Sign in with GitHub").
   No necesitás crear una cuenta aparte de Pages CMS: se usa tu cuenta de
   GitHub para entrar.
3. Si es la primera vez, necesitás que te hayan invitado antes como
   colaborador del repositorio del sitio. Si no podés entrar o no ves el
   sitio en la lista, avisale a la persona encargada (el owner del
   proyecto) para que revise la invitación.
4. Una vez adentro, vas a ver el sitio `pregrado-udi` con tres secciones
   (colecciones): **Eventos**, **Productos UDIStore** y **Carreras**.

## 3. Las 3 colecciones

### Eventos

Cada evento tiene estos campos:

- **Slug**: el identificador único del evento (minúsculas y guiones, ej.
  `feria-2026`). No lo cambies después de creado, porque es parte de la
  dirección web del evento.
- **Título**: el nombre del evento.
- **Resumen**: una descripción corta.
- **Cuerpo (párrafos)**: el texto completo, puede tener varios párrafos.
- **Imagen**: una foto opcional (ver reglas de imágenes más abajo).
- **Fecha**: formato `AAAA-MM-DD` (ej. `2026-11-15`). Ponela solo si ya hay
  fecha exacta confirmada.
- **Fecha para mostrar**: un texto libre como "Próximamente" o "Noviembre
  2026". Es obligatorio completarlo si todavía no tenés la fecha exacta.
- **Lugar**: opcional.

### Productos UDIStore

- **Identificador**: minúsculas y guiones, no lo cambies después de creado.
- **Orden**: un número; el más chico aparece primero en la tienda.
- **Nombre** y **Descripción**: obligatorios.
- **Imagen**: opcional.

También hay un archivo aparte, **"Texto de introducción de UDIStore"**, que
es el párrafo que aparece arriba de la lista de productos.

### Carreras

Acá vas a ver menos campos que en una carrera completa: eso es a propósito,
no es un error. Los campos que ves y podés editar son:

- **Identificador**: minúsculas y guiones. No lo cambies en una carrera ya
  publicada, porque rompería el enlace a esa página.
- **Nombre**: el nombre de la carrera.
- **Escuela**: un menú desplegable con las 4 escuelas del instituto (no se
  puede escribir texto libre).
- **Visible en el sitio**: el interruptor que decide si la carrera aparece
  publicada o no (ver sección siguiente).
- **Frase destacada**: la frase corta que resalta la carrera.
- **Destacado**: un texto breve adicional.
- **Descripción**: el texto principal de presentación.
- **Foto**: opcional.
- **Menciones**: lista de reconocimientos o menciones (nombre +
  descripción, podés agregar varias).
- **Diferenciales**: lista de puntos que diferencian la carrera (título +
  descripción, podés agregar varios).

**Lo que NO vas a ver en el editor de carreras**: duración, título que
otorga, modalidad, perfil del egresado, y plan de estudios (currícula). Eso
es normal, no es un error del sistema — esos campos los completa y
mantiene el equipo técnico, no se editan desde acá.

## 4. Cómo agregar o editar un evento o un producto

1. Entrá a la colección correspondiente (Eventos o Productos UDIStore).
2. Para crear uno nuevo: botón "Add" / "Nuevo" y completá los campos
   obligatorios.
3. Para editar uno existente: hacé clic en el ítem de la lista y modificá
   los campos que necesites.
4. Para borrarlo: hay una opción de eliminar disponible en ambas
   colecciones (eventos y productos sí se pueden borrar).
5. Guardá. El cambio queda publicado en 1-2 minutos.

## 5. Cómo editar una carrera existente

1. Entrá a la colección Carreras y elegí la carrera.
2. Editá cualquiera de los campos visuales listados arriba (foto, frase
   destacada, destacado, descripción, menciones, diferenciales, escuela,
   visible).
3. Guardá. El cambio queda publicado en 1-2 minutos.

Los campos que no ves (duración, plan de estudios, etc.) no se tocan con
este guardado — quedan como estaban.

## 6. Cómo crear una carrera nueva

1. En Carreras, "Add" / "Nuevo".
2. Como mínimo completá **Identificador**, **Nombre** y **Escuela**.
3. La carrera se crea con el interruptor **"Visible en el sitio" apagado
   por defecto** — es decir, queda oculta hasta que alguien la active. Esto
   es intencional: una carrera nueva no debe publicarse antes de que el
   equipo técnico complete la duración, el título, la modalidad, el
   perfil del egresado y el plan de estudios.
4. Para publicarla (activar "Visible en el sitio") tenés que haber
   completado antes **Frase destacada** y **Descripción** — si intentás
   guardar como visible sin esos dos campos, el sistema no la va a
   publicar correctamente.
5. Avisale al equipo técnico cuando crees una carrera nueva, para que
   complete los campos que faltan y confirme que puede activarse.

## 7. Las carreras NO se pueden borrar

A diferencia de eventos y productos, en Carreras no existe la opción de
eliminar. Esto es intencional: la dirección web de cada carrera
(`/carreras/<identificador>`) está indexada y enlazada desde otras partes
del sitio, y borrarla rompería esos enlaces. Si una carrera ya no debe
estar disponible, usá el interruptor **"Visible en el sitio"** y
desactivalo — eso la oculta sin romper nada.

## 8. Reglas de imágenes

- Formatos permitidos: jpg, jpeg, png o webp.
- Peso máximo recomendado: 300 KB. Fotos más pesadas van a generar una
  advertencia (no bloquean la publicación, pero conviene comprimirlas).
- Los nombres de archivo se normalizan solos al subir (minúsculas y
  guiones), no hace falta que renombres el archivo antes de subirlo.

## 9. Si algo sale mal después de guardar

- El sitio anterior sigue funcionando mientras se resuelve cualquier
  problema — nunca queda caído por un error de contenido.
- Si después de unos minutos no ves tu cambio publicado, o algo se ve
  raro, **no vuelvas a intentar guardarlo varias veces**: avisale al
  owner del proyecto para que revise qué pasó. No es algo que puedas
  diagnosticar ni arreglar vos desde el panel.

## 10. Cosas que no se pueden hacer desde acá

- Cambiar la **duración**, el **plan de estudios (currícula)**, el
  **título que otorga** o la **modalidad** de una carrera — eso lo maneja
  el equipo técnico.
- **Borrar** una carrera (usá el interruptor "Visible en el sitio").
- Agregar una **escuela** nueva (las 4 escuelas del menú son fijas) — eso
  también es trabajo técnico.
