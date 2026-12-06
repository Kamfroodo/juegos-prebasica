# Juegos interactivos para prebásica Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cuatro juegos con mouse (armar palabra, unir imagen y palabra, agrupar y contar, sumar con dibujos) para niños de 4 y 5 años, proyectados en sala.

**Architecture:** App React de una sola pantalla con un menú de botones grandes y un registro de juegos. La lógica de cada juego vive en funciones puras (probadas con Vitest); los componentes solo dibujan y conectan eventos. Primitivas compartidas de interacción (elegir pieza + clic en destino, o arrastrar y soltar) y utilidades de voz y sonido. El contenido está en archivos `src/contenido/*.js` separados.

**Tech Stack:** React, Vite, JavaScript (sin TypeScript), Vitest + jsdom + @testing-library/react (solo desarrollo).

**Spec:** `docs/superpowers/specs/2026-12-05-juegos-prebasica-design.md`

## Global Constraints

- React + Vite, JavaScript (no TypeScript).
- Sin librerías de runtime extra: ni router ni librerías de arrastre. Solo `react` y `react-dom`. (Vitest, jsdom y Testing Library son solo `devDependencies`: llamada mía.)
- Funciona sin internet: sin fuentes ni imágenes desde CDN.
- Windows, Chrome o Edge. Se usa en clase con `npm run dev`.
- Mouse, no táctil. Interacción: arrastrar y soltar Y clic en pieza + clic en destino.
- Botones y piezas de al menos 90 px; tamaños de letra relativos al ancho de pantalla.
- Ninguna consigna depende de texto: dibujos, sonido y voz. Los `aria-label` pueden ser texto.
- Un error no castiga: la pieza vuelve a su lugar con un sonido suave.
- Dibujos con emojis; imágenes propias opcionales en `public/imagenes`.
- Voz con Web Speech en español; si no hay voz o audio, todo sigue funcionando en silencio.
- El contenido se edita solo en `src/contenido/`, sin tocar la lógica.

## Review Focus

- Palabras con letras repetidas ("mama"): cualquier "a" sirve en cualquier casilla de "a".
- Palabras con ñ, tilde o ü ("ñandú", "pingüino"): se muestran, se colocan y se pronuncia la palabra original.
- Contenido corto o vacío (1 palabra, menos pares de los pedidos, lista vacía): no se cae y muestra un aviso para la docente.
- PC sin voz en español o sin audio: sigue funcionando en silencio.
- Clic en destino sin pieza elegida, clic dos veces en la misma pieza o soltar fuera de un destino: no pasa nada ni hay error.

## Estructura de archivos

- `package.json`, `vite.config.js`, `index.html`: configuración (scripts `dev`, `build`, `preview`, `test`).
- `src/main.jsx`, `src/App.jsx`, `src/estilos.css`: arranque, menú y estilos globales.
- `src/juegos/index.js`: registro `JUEGOS = [{ id, titulo, dibujo, Componente }]`.
- `src/lib/barajar.js`, `voz.js`, `sonidos.js`, `numeros.js`: utilidades.
- `src/hooks/useColocacion.js`, `src/components/Pieza.jsx`, `Destino.jsx`: interacción compartida.
- `src/juegos/<juego>/logica.js` y `<Juego>.jsx`: un directorio por juego.
- `src/contenido/palabras.js`, `numeros.js`: contenido editable.
- `README.md`: guía para la docente.

---

### Task 1: Esqueleto y menú

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/estilos.css`, `src/juegos/index.js`
- Test: `src/App.test.jsx`

**Interfaces:**
- Produces: `App({ juegos = JUEGOS })`; cada juego es `{ id: string, titulo: string, dibujo: string, Componente: () => JSX }` y se monta sin props. El botón del menú tiene `aria-label={titulo}`; el botón 🏠 dentro de un juego tiene `aria-label="Volver"`.

- [ ] **Step 1: Crear el proyecto** con `git init`, `npm create vite` (plantilla React JS) en la carpeta `juegos-prebasica`, y agregar a devDependencies `vitest`, `jsdom`, `@testing-library/react`. Configurar `test: { environment: 'jsdom', globals: true }` en `vite.config.js` y el script `"test": "vitest run"`.
- [ ] **Step 2: Escribir tests en `src/App.test.jsx`:** `muestra un botón por juego` (2 juegos falsos → 2 botones por `aria-label`); `al hacer clic muestra el juego` (aparece el contenido del `Componente` falso); `Volver regresa al menú` (los botones del menú reaparecen).
- [ ] **Step 3: Ejecutar `npm test`.** Esperado: FALLA (App no existe).
- [ ] **Step 4: Implementar `App` en `src/App.jsx`** con estado `juegoActivo` (id o null); `JUEGOS` exportado vacío desde `src/juegos/index.js`. Botones del menú muy grandes con el emoji `dibujo`.
- [ ] **Step 5: `npm test`.** Esperado: PASA. **`npm run dev` abre sin errores en consola.**
- [ ] **Step 6: Commit** `feat: esqueleto, menú y registro de juegos`.

### Task 2: Utilidades (barajar, voz, sonidos, números)

**Files:**
- Create: `src/lib/barajar.js`, `src/lib/voz.js`, `src/lib/sonidos.js`, `src/lib/numeros.js`
- Test: `src/lib/lib.test.js`

**Interfaces:**
- Produces:
  - `barajar(lista, azar = Math.random) -> array` (copia, no muta).
  - `barajarDistinto(lista, azar = Math.random) -> array`: como `barajar`, pero distinto del orden original si hay al menos 2 elementos distintos.
  - `hablar(texto: string) -> void`: cancela lo anterior, usa una voz que empiece por `es` si existe, no hace nada si no hay `speechSynthesis`.
  - `sonarAcierto() -> void`, `sonarSuave() -> void`: tonos con la API de audio, no hacen nada sin `AudioContext`.
  - `nombreNumero(n: number) -> string`: 0–20 en palabras ("cero"…"veinte"), otro número → `String(n)`.
  - `cuentaEnVoz(n: number) -> string`: `cuentaEnVoz(3) === 'uno, dos, tres'`; `cuentaEnVoz(0) === 'cero'`.

- [ ] **Step 1: Tests:** `barajar conserva los elementos y no muta` (mismos elementos ordenados, original intacto); `barajarDistinto(['m','a','m','a'])` devuelve un orden distinto del original con varios `azar` fijos; `barajarDistinto(['a','a'])` y `([])` y `(['a'])` devuelven copia sin colgarse; `hablar no falla sin speechSynthesis`; `hablar usa lang que empieza por es` (con `speechSynthesis` y `SpeechSynthesisUtterance` falsos: `speak` llamado una vez con el texto); `sonarAcierto y sonarSuave no fallan sin AudioContext`; `nombreNumero(15) === 'quince'`, `nombreNumero(21) === '21'`; `cuentaEnVoz(3) === 'uno, dos, tres'`.
- [ ] **Step 2: `npm test`.** Esperado: FALLA.
- [ ] **Step 3: Implementar** las seis funciones en sus archivos con las firmas de arriba. `barajarDistinto` repite el barajado un máximo de 10 veces y, si sigue igual, rota la lista una posición.
- [ ] **Step 4: `npm test`.** Esperado: PASA.
- [ ] **Step 5: Commit** `feat: utilidades de barajado, voz, sonido y números`.

### Task 3: Primitivas de interacción

**Files:**
- Create: `src/hooks/useColocacion.js`, `src/components/Pieza.jsx`, `src/components/Destino.jsx`
- Modify: `src/estilos.css` (clases `.pieza`, `.destino`, `.boton-grande` con `min-width` y `min-height` de 90px)
- Test: `src/components/interaccion.test.jsx`

**Interfaces:**
- Produces:
  - `useColocacion(alColocar: (piezaId, destinoId) => void) -> { seleccionada, elegir(id), soltar(destinoId, piezaId = seleccionada) }`. `elegir` sobre la ya elegida la deselecciona. `soltar` sin pieza no hace nada; al colocar limpia la selección.
  - `<Pieza id seleccionada onElegir>{hijos}</Pieza>`: botón `draggable`; clic → `onElegir(id)`; `dragstart` pone `id` en `dataTransfer` (`text/plain`) y llama `onElegir(id)`.
  - `<Destino id onSoltar>{hijos}</Destino>`: clic → `onSoltar(id)`; `drop` → `onSoltar(id, piezaIdDelDataTransfer)`.

- [ ] **Step 1: Tests:** hook: `elegir dos veces la misma pieza la deselecciona`; `soltar sin pieza no llama a alColocar`; `soltar con pieza llama alColocar(piezaId, destinoId) y limpia`; `soltar con piezaId explícito (arrastre) lo usa`. Componentes: `clic en Pieza llama onElegir`; `clic en Destino llama onSoltar(id)`; `drop en Destino llama onSoltar(id, piezaId)`; `soltar fuera de un Destino no llama nada` (evento en el contenedor).
- [ ] **Step 2: `npm test`.** Esperado: FALLA.
- [ ] **Step 3: Implementar** hook y componentes con las firmas de arriba (eventos de arrastre nativos del navegador; `preventDefault` en `dragover` del Destino).
- [ ] **Step 4: `npm test`.** Esperado: PASA.
- [ ] **Step 5: Commit** `feat: primitivas de interacción clic y arrastre`.

### Task 4: Juego "Armar la palabra"

**Files:**
- Create: `src/contenido/palabras.js`, `src/juegos/armarPalabra/logica.js`, `src/juegos/armarPalabra/ArmarPalabra.jsx`
- Modify: `src/juegos/index.js` (registrar `{ id: 'armar-palabra', titulo: 'Armar la palabra', dibujo: '🔤', Componente: ArmarPalabra }`)
- Test: `src/juegos/armarPalabra/armarPalabra.test.jsx`, `src/contenido/contenido.test.js`

**Interfaces:**
- Consumes: `barajarDistinto`, `hablar`, `sonarAcierto`, `sonarSuave` (Task 2); `useColocacion`, `Pieza`, `Destino` (Task 3).
- Produces:
  - `palabras: { palabra: string, dibujo: string }[]` con al menos 8 palabras iniciales de 3 a 4 letras (palabra en minúsculas, dibujo emoji).
  - `crearRonda(palabra: string, azar?) -> { palabra, casillas: (number|null)[], letras: { id: number, letra: string }[] }`; `casillas[i]` guarda el `id` de la letra colocada.
  - `colocar(ronda, letraId: number, casilla: number) -> { ronda, acierto: boolean }`: `acierto` solo si la casilla está vacía, la letra no está ya colocada y `letra === palabra[casilla]`; si falla devuelve la misma `ronda`.
  - `estaCompleta(ronda) -> boolean`.
  - `ArmarPalabra({ palabras = PALABRAS })`.

- [ ] **Step 1: Tests de lógica:** `crearRonda('mama') tiene las 4 letras de la palabra`; `colocar acepta cualquier "a" en una casilla de "a"` (ambas "a" van a las casillas 1 y 3 en cualquier orden); `colocar rechaza una letra incorrecta y no cambia la ronda`; `colocar rechaza casilla ocupada`; `soporta ñ, tilde y ü` (`'ñandú'`, `'pingüino'`: colocar cada letra en su casilla completa la ronda); `estaCompleta`.
- [ ] **Step 2: Tests de contenido (`contenido.test.js`):** cada entrada de `palabras` tiene `palabra` en minúsculas solo con letras (incluye ñ, tildes, ü) y `dibujo` no vacío; no hay palabras repetidas.
- [ ] **Step 3: Tests de componente:** con `palabras=[{palabra:'sol',dibujo:'☀️'}]`, elegir cada letra y su casilla muestra el botón `aria-label="Siguiente"`; elegir una letra y una casilla incorrecta deja la casilla vacía; con `palabras=[]` muestra un aviso (`role="alert"`) y no falla; clic en un destino sin pieza elegida no falla.
- [ ] **Step 4: `npm test`.** Esperado: FALLA.
- [ ] **Step 5: Implementar** `logica.js`, `palabras.js` y `ArmarPalabra.jsx`. UI: dibujo grande arriba, casillas, letras debajo (letras en mayúsculas con CSS `text-transform: uppercase`, la lógica no cambia). Acierto: `sonarAcierto` y `hablar(letra)`; error: `sonarSuave`; completa: `hablar(palabra)`, celebración y botón "Siguiente" ➡️ que pasa a la siguiente palabra (orden barajado con `barajar`).
- [ ] **Step 6: `npm test`.** Esperado: PASA. Probar a mano con `npm run dev`.
- [ ] **Step 7: Commit** `feat: juego armar la palabra`.

### Task 5: Juego "Une imagen y palabra"

**Files:**
- Create: `src/juegos/unirImagenPalabra/logica.js`, `src/juegos/unirImagenPalabra/UnirImagenPalabra.jsx`
- Modify: `src/juegos/index.js` (registrar `{ id: 'unir', titulo: 'Une imagen y palabra', dibujo: '🔗', ... }`)
- Test: `src/juegos/unirImagenPalabra/unir.test.jsx`

**Interfaces:**
- Consumes: `palabras` (Task 4), `barajar`, `hablar`, sonidos, `useColocacion`, `Pieza`, `Destino`.
- Produces:
  - `crearPares(lista, n = 4, azar?) -> { imagenes: { id, dibujo }[], textos: { id, palabra }[] }`: toma `min(n, lista.length)` entradas distintas; imagen y texto del mismo par comparten `id`; `textos` va barajado.
  - `UnirImagenPalabra({ palabras = PALABRAS })`.

- [ ] **Step 1: Tests:** `crearPares usa entradas distintas`; `crearPares con lista de 2 y n=4 devuelve 2 pares`; `crearPares con lista vacía devuelve listas vacías`; componente: `unir imagen con su palabra marca el par` (atributo `data-unida="true"` en ambos); `unir con palabra incorrecta no marca nada`; `con todas unidas aparece "Otra ronda"` (`aria-label`); `con lista vacía muestra role="alert"`.
- [ ] **Step 2: `npm test`.** Esperado: FALLA.
- [ ] **Step 3: Implementar** lógica y componente. Imágenes a la izquierda como `Pieza`, palabras a la derecha como `Destino`. Acierto: `hablar(palabra)` y `sonarAcierto`; error: `sonarSuave`.
- [ ] **Step 4: `npm test`.** Esperado: PASA.
- [ ] **Step 5: Commit** `feat: juego une imagen y palabra`.

### Task 6: Juego "Agrupa y cuenta"

**Files:**
- Create: `src/contenido/numeros.js`, `src/juegos/agrupaYCuenta/logica.js`, `src/juegos/agrupaYCuenta/AgrupaYCuenta.jsx`
- Modify: `src/juegos/index.js` (registrar `{ id: 'agrupar', titulo: 'Agrupa y cuenta', dibujo: '🧺', ... }`)
- Test: `src/juegos/agrupaYCuenta/agrupa.test.jsx`

**Interfaces:**
- Consumes: `barajar`, `hablar`, `cuentaEnVoz`, `nombreNumero`, sonidos, primitivas.
- Produces:
  - `rondasAgrupar: { cajas: { dibujo: string, cantidad: number }[] }[]` en `src/contenido/numeros.js` (al menos 4 rondas, 2 cajas, cantidades de 1 a 5).
  - `crearAgrupar(ronda, azar?) -> { objetos: { id, dibujo }[], cajas: { dibujo, contenido: number[] }[] }`; `objetos` va barajado.
  - `meter(estado, objetoId, cajaIndex) -> { estado, acierto }`: acierto si el `dibujo` del objeto es el de la caja; si no, mismo estado.
  - `cuentas(estado) -> number[]` y `estaTerminado(estado) -> boolean` (todos los objetos en su caja).
  - `AgrupaYCuenta({ rondas = rondasAgrupar })`.

- [ ] **Step 1: Tests:** `crearAgrupar genera tantos objetos como la suma de cantidades`; `meter acepta el objeto en su caja y rechaza en la otra`; `cuentas devuelve la cantidad por caja`; `estaTerminado solo al colocar todos`; componente: al terminar aparece el número de cada caja y `aria-label="Siguiente"`; con `rondas=[]` muestra `role="alert"`.
- [ ] **Step 2: `npm test`.** Esperado: FALLA.
- [ ] **Step 3: Implementar.** Al terminar, para cada caja mostrar el número en grande y `hablar(cuentaEnVoz(n))` por caja en secuencia (la cola de voz es responsabilidad del componente: la segunda caja se habla al terminar la primera, con un temporizador simple).
- [ ] **Step 4: `npm test`.** Esperado: PASA.
- [ ] **Step 5: Commit** `feat: juego agrupa y cuenta`.

### Task 7: Juego "Suma con dibujos"

**Files:**
- Modify: `src/contenido/numeros.js` (agregar `sumas`), `src/juegos/index.js` (registrar `{ id: 'sumar', titulo: 'Suma con dibujos', dibujo: '➕', ... }`)
- Create: `src/juegos/sumaConDibujos/logica.js`, `src/juegos/sumaConDibujos/SumaConDibujos.jsx`
- Test: `src/juegos/sumaConDibujos/suma.test.jsx`; ampliar `src/contenido/contenido.test.js`

**Interfaces:**
- Consumes: `barajar`, `hablar`, `nombreNumero`, sonidos.
- Produces:
  - `sumas: { a: number, b: number, dibujo: string }[]` con al menos 8 sumas cuyo resultado sea de 2 a 5 (llamada mía; para ampliar basta agregar líneas).
  - `opcionesSuma(a, b, azar?) -> number[]`: 3 números enteros ≥ 0, distintos, que incluyen `a + b`, barajados.
  - `SumaConDibujos({ sumas = SUMAS })`.

- [ ] **Step 1: Tests:** `opcionesSuma devuelve 3 opciones distintas que incluyen el resultado` para todo `a`, `b` en 0..10 y varios valores fijos de `azar`; `ninguna opción es negativa`; contenido: cada suma tiene enteros `a`, `b` ≥ 0 y `dibujo` no vacío; componente: `elegir la opción correcta muestra "Siguiente"`; `elegir una incorrecta no avanza`; con `sumas=[]` muestra `role="alert"`.
- [ ] **Step 2: `npm test`.** Esperado: FALLA.
- [ ] **Step 3: Implementar** lógica, datos y componente. UI: el dibujo repetido `a` veces, `+`, el dibujo repetido `b` veces, `= ?`, y 3 botones numéricos enormes. Acierto: `hablar` con `nombreNumero` (por ejemplo "dos más uno son tres") y `sonarAcierto`; error: `sonarSuave`.
- [ ] **Step 4: `npm test`.** Esperado: PASA.
- [ ] **Step 5: Commit** `feat: juego suma con dibujos`.

### Task 8: Proyección y guía para la docente

**Files:**
- Modify: `src/estilos.css`
- Create: `README.md`
- Test: `src/juegos/registro.test.js`

- [ ] **Step 1: Test:** `cada juego del registro tiene id único, titulo, dibujo y Componente`; `el menú muestra los 4 juegos` (render de `App` real, 4 botones).
- [ ] **Step 2: `npm test`.** Esperado: PASA si los registros de Tasks 4–7 están completos; si falla, corregir el registro.
- [ ] **Step 3: Pulir estilos** para proyector: colores vivos y alto contraste, fuentes con `clamp()` según el ancho, celebración visible desde el fondo, `cursor` grande en piezas, sin scroll en 1280×720 y 1920×1080.
- [ ] **Step 4: Escribir `README.md` en español** con: instalar (`npm install`), usar en clase (`npm run dev`), agregar una palabra (una línea en `src/contenido/palabras.js`), agregar sumas y rondas de agrupar (`src/contenido/numeros.js`), cambiar emojis por imágenes propias (`public/imagenes`), y la lista de comprobación a mano de abajo.
- [ ] **Step 5: Comprobación a mano con mouse en 1280×720:** (1) los cuatro juegos se juegan de principio a fin con arrastre; (2) lo mismo con clic en pieza y clic en destino; (3) sin sonido ni voz sigue funcionando; (4) todo se ve legible desde lejos.
- [ ] **Step 6: Commit** `docs: guía de uso y ajustes para proyector`.
