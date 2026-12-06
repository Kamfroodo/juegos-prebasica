# Juegos interactivos para prebásica (inspirado en Wordwall) — Diseño

Fecha: 2026-12-05

## Intención y por qué
La docente de un curso de prebásica (niños de 4 y 5 años, que ya conocen letras, números y colores) quiere una herramienta propia, inspirada en Wordwall, para trabajar en clase dos metas:
1. **Lectura inicial:** juntar letras para formar palabras y empezar a leer.
2. **Matemática inicial:** sumar y agrupar cantidades.

Wordwall funciona porque el docente escribe el contenido una vez y lo juega en distintas plantillas. Se replica esa idea (contenido separado del juego), no el producto completo.

## Cómo se usa (dado por la docente)
- Un PC conectado a un proyector, con un mouse inalámbrico.
- La pantalla no es táctil. Cada niño pasa a interactuar con el mouse, uno a la vez.
- Se trabaja desde VS Code, y la docente programa (puede editar el contenido y el código).

## Objetivos
- Cuatro juegos jugables de principio a fin con mouse (ver "Juegos").
- Agregar o cambiar palabras y sumas editando solo archivos de contenido, sin tocar la lógica de los juegos.
- Que un niño de 4 a 5 años entienda qué hacer sin leer instrucciones.
- Que se vea bien proyectado y desde el fondo de la sala.

## No objetivos
- Cuentas de usuario, base de datos, servidor, comunidad o compartir actividades.
- Replicar las 18 plantillas de Wordwall.
- Puntajes, rankings o seguimiento por niño.
- Impresión de actividades.

## Anti-objetivos (sería un fracaso aunque "funcione")
- Que un niño necesite leer una consigna para saber qué hacer.
- Que arrastrar con el mouse sea frustrante a esta edad.
- Que cambiar una palabra obligue a tocar código de los juegos.
- Que dependa de internet en la sala.

## Restricciones
- Debe funcionar offline en un PC con proyector (se asume Windows y Chrome o Edge; **por confirmar**).
- Decisión de la docente: **React + Vite** (necesita Node instalado en el PC donde se desarrolla y, según el método de uso en clase, también donde se proyecta).

## Enfoques considerados
- **A) Un solo archivo HTML:** simple de llevar, pero crece mal y el contenido queda mezclado con el código.
- **B) Carpeta sin librerías (HTML, CSS y JS):** contenido separado, abre con doble clic, sin instalar nada. Era la recomendación del asistente.
- **C) React + Vite:** más estructura y escalable, pero exige Node y es más pesado para juegos de esta escala.

**Elegido por la docente: C.**

## Decisiones (de la docente, salvo las marcadas como "mi llamada")
- React + Vite (de la docente).
- Interacción con mouse: **arrastrar y soltar y también clic en la pieza + clic en el destino** (propuesta aceptada).
- Elementos muy grandes (botones y piezas de al menos ~90 px, tamaños relativos al ancho de pantalla).

## Mis llamadas (la docente puede corregirlas)
- **JavaScript, no TypeScript:** menos fricción para un proyecto pequeño.
- **Sin librerías extra:** ni router ni librerías de arrastre; el menú se maneja con un estado simple y el arrastre con eventos nativos del puntero.
- **Dibujos con emojis al inicio** (🐱 🍎 ⭐): no requiere conseguir imágenes. Más adelante se pueden reemplazar por imágenes propias en `public/imagenes`.
- **Voz:** la API de voz del navegador (Web Speech) en español pronuncia la palabra o el número. Si el PC no tiene voz en español, el juego sigue funcionando sin audio.
- **Sonidos de acierto y error:** generados con la API de audio del navegador, sin archivos.
- **Cómo se abre en clase:** con `npm run dev` (o `npm run preview` tras compilar). Un build abierto con doble clic NO funciona por defecto con módulos de Vite; si la docente quiere abrirlo sin terminal, se puede agregar un build de un solo archivo como paso posterior.
- **Sin repetición de error castigadora:** un error no quita puntos ni muestra "mal"; la pieza vuelve a su lugar con un sonido suave.

## Juegos (primera versión)
1. **Armar la palabra** (tipo Anagrama): se muestra el dibujo, casillas vacías y las letras desordenadas debajo. El niño las lleva a su casilla. Al completar, se pronuncia la palabra y hay celebración.
2. **Une imagen y palabra** (tipo "Une las correspondencias"): imágenes a un lado y palabras al otro; se unen con clics o arrastrando.
3. **Agrupa y cuenta** (tipo "Ordenar por grupo"): objetos sueltos que se llevan a cajas o grupos; al final se cuenta en voz alta cuántos hay.
4. **Suma con dibujos** (tipo "Cuestionario"): 🍎🍎 + 🍎 = ?; el niño elige el número correcto entre 3 opciones grandes.

Pantalla de inicio: cuatro botones grandes con dibujo (sin texto necesario).

## Contenido editable
- `src/contenido/palabras.js`: lista de palabras con su dibujo.
- `src/contenido/numeros.js`: sumas y grupos.
- Agregar una palabra es agregar una línea.

## Qué queda al constructor
- Estructura interna de componentes y carpetas.
- Estilos concretos, colores y animaciones (manteniendo colores vivos y alto contraste).
- Nivel de dificultad inicial de cada juego (por ejemplo, palabras de 3 a 4 letras; sumas hasta 5 o 10).
- Pruebas manuales con mouse en resolución de proyector.

## Por confirmar con la docente
- Confirmado por la docente: se trabaja en Windows y el PC tiene Node instalado. Navegador aún sin confirmar (se asume Chrome o Edge).
- Rango inicial de números para las sumas y tipo de palabras (por ejemplo, sílabas directas).
