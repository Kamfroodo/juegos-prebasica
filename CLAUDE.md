# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Idioma del proyecto: todo (UI, comentarios, tests, commits) está en español. Mantenlo así.

## Comandos

```
npm install
npm run dev              # Vite; si 5173 está ocupado usa otro puerto (--port 5174 --strictPort lo fija)
npm run build / preview
npm test                 # vitest run (toda la suite)
npx vitest run src/sitio/Login.test.jsx            # un archivo
npx vitest run src/App.test.jsx -t "Planes muestra" # un test por nombre
```

No hay linter ni TypeScript: es JavaScript puro, React 19 + Vite. Vitest corre con `jsdom` y `globals: true` (sin importar `describe/it/vi`). El único código de ejecución de terceros es `react`/`react-dom`: no agregues librerías (router, drag-and-drop, etc.); es una decisión de diseño.

## Qué es

Dos productos en una sola app:
1. **Cuatro juegos para niños de prebásica** (4–5 años), proyectados en sala y jugados con mouse: sin instrucciones escritas, errores sin castigo, piezas ≥ 90 px. Son las "demos" de la portada.
2. **ProfeJuega**, sitio para docentes (barra: Inicio, Funciones, Planes, Registro, Iniciar sesión) con *plantillas* para que la docente cree sus propias actividades. Las 12 tarjetas de plantilla ya tienen página, creador y juego; lo que sigue son cuentas, IA y los pendientes de la dueña del proyecto.

`docs/superpowers/` (spec y plan) describe solo el producto 1; el sitio es posterior y no está documentado ahí. Debe funcionar offline.

## Arquitectura

**Navegación sin router** ([src/App.jsx](src/App.jsx)): estado `vista` (pantalla del sitio) y `jugando` (`{ id, props }`). El sitio se deja **montado pero `hidden`** mientras hay un juego en pantalla, para que lo que la docente escribe en un creador no se pierda al probar. Hay tres registros distintos, no los confundas:
- `SECCIONES` (en App.jsx): pantallas del sitio (`funciones`, `planes`, `plantilla-unir`, `creador-unir`…). Reciben `onIr` y `onJugar(id, props)`.
- `JUEGOS_DE_PLANTILLA` (App.jsx): juegos que se abren desde un creador con contenido propio. Puede reutilizar un juego que también es demo (p. ej. `armar-palabra`, usado por "Ordena las letras").
- `JUEGOS` ([src/juegos/index.js](src/juegos/index.js)): solo las 4 demos de la portada. `registro.test.jsx` exige exactamente 4; **no registres juegos de plantilla aquí**.

**Patrón de plantilla** (ver "Unir", "Cuestionario" o "Busca la pareja" como referencia). Una plantilla son cuatro piezas:
1. Tarjeta en [src/sitio/plantillas.js](src/sitio/plantillas.js) con `pagina: '<ruta>'` (sin `pagina`, la tarjeta es informativa o abre una demo vía `juegoId`).
2. Página de presentación: `PlantillaX.jsx` = `PaginaPlantilla` con ícono, texto, `rutaCrear` y `juegoEjemplo`.
3. Creador `CreadorX.jsx`: el borrador vive en estado local; la lógica pura (alta/baja de filas, `validar`, conversión a datos del juego, `desdeActividad` para editar) está en `creadorX.js` y se prueba aparte. El estado común (probar/guardar/editar/eliminar) lo da el hook `useCreador` y el título/pie salen de `PiezasCreador.jsx`; el almacén es `crearAlmacen({ clave, esValida })` de [src/sitio/almacen.js](src/sitio/almacen.js) (localStorage). Sin servidor, las actividades son por navegador.
4. Juego en `src/juegos/<x>/` (`logica.js` pura + `X.jsx` + css): recibe el contenido por props, con valor por defecto en `src/contenido/*.js`; filtra contenido inválido y muestra un aviso en vez de caerse.

Los creadores validan: las filas totalmente vacías se ignoran, y `exigirTitulo` solo se pide al guardar (no al probar). Los errores se muestran tras el primer intento y se actualizan en vivo.

**Interacción compartida** ([src/components/](src/components/), [src/hooks/useColocacion.js](src/hooks/useColocacion.js)): `Pieza` + `Destino` + `useColocacion` soportan arrastrar **y** clic-pieza/clic-destino. No anides una `Pieza` dentro de un `Destino`: el clic burbujea y limpia la selección; las piezas ya colocadas se dibujan como elementos simples (así lo hace `UnirParejas`).

**Dos mundos de CSS**: [src/estilos.css](src/estilos.css) es para proyector (unidades `vmin`/`vw`, `.pieza/.destino/.boton-grande`, fuentes enormes). [src/sitio/sitio.css](src/sitio/sitio.css) es para el sitio (tamaños de lectura, todo bajo `.sitio`, resets con `:where()` para no ganar especificidad); [src/sitio/portada.css](src/sitio/portada.css) se carga después y le da el aspecto actual (colores, botones planos, barra, pie), inspirado en la plantilla Eduleb sin usar Bootstrap ni jQuery. Las fuentes Jost y DM Sans están en `src/fonts/` (el sitio no pide nada a internet). Los juegos se dibujan **fuera** de `.sitio`, así que cada css de juego redefine lo que necesita (`.btn`, colores) y sobreescribe `.pieza/.destino` con mayor especificidad.

**Voz y sonido** ([src/lib/](src/lib/)): Web Speech y Web Audio, siempre degradando en silencio si no existen. Las imágenes son **solo emojis** (las siluetas son el mismo emoji con `filter: brightness(0)`); imágenes propias es un pendiente.

## Qué es de verdad y qué es solo pantalla

Registro, Iniciar sesión, "Acceso con Google", "¿Olvidaste tu contraseña?", Planes (precios) e IA **no tienen backend**: validan y muestran un aviso de "todavía no disponible". No simules que funcionan. La decisión de la dueña del proyecto es dejar cuentas y permisos por plan para cuando el material esté armado. Textos de marketing como "miles de profesores" son provisionales.

## Pruebas: detalles que muerden

- `window.scrollTo` no existe en jsdom: haz `window.scrollTo = vi.fn()` en tests de componentes que lo llamen.
- Con un juego en pantalla el sitio sigue en el DOM (oculto): `getByRole` lo ignora, pero `getByLabelText`/`getByText` **no**.
- Varios nombres accesibles se repiten (botón "Iniciar sesión" de la barra y del formulario; "Continuar" y "Reanudar"): usa nombres exactos o `within`.

## Operación

- El servidor de Vite en esta carpeta (OneDrive) puede quedarse con una copia vacía/obsoleta de un módulo tras reescribir un archivo (`does not provide an export named 'default'`): reinícialo; el código y `npm test` suelen estar bien.
- Contenido editable sin tocar lógica: `src/contenido/` (ver README, "Cambiar el contenido").
- Git: rama `main`, remoto `origin` en GitHub. Haz commit/push solo cuando se pida.
