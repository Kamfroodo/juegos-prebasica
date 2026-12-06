# Juegos de prebásica

Cuatro juegos para proyectar en la sala y jugar con mouse, uno a la vez:

| Juego | Qué practican |
|---|---|
| 🔤 Armar la palabra | Juntar letras para formar la palabra que muestra el dibujo |
| 🔗 Une imagen y palabra | Leer palabras y unirlas con su dibujo |
| 🧺 Agrupa y cuenta | Agrupar objetos en cajas y contar cuántos hay |
| ➕ Suma con dibujos | Sumar con dibujos y elegir el número correcto |

Los niños no necesitan leer instrucciones: todo se entiende con dibujos, sonidos y la voz del computador.

## Cómo usarlo

Necesitas tener Node instalado (ya lo tienes).

1. Abre esta carpeta en VS Code.
2. En la terminal (menú Terminal → Nueva terminal) escribe, una sola vez:
   ```
   npm install
   ```
3. Cada vez que lo quieras usar en clase:
   ```
   npm run dev
   ```
4. Abre en Chrome o Edge la dirección que aparece (normalmente `http://localhost:5173`) y presiona **F11** para pantalla completa.

No necesita internet para jugar (solo para el `npm install` inicial).

Para detener el programa, presiona `Ctrl + C` en la terminal.

## Cómo jugar con el mouse

Cada niño puede hacerlo de dos formas:

- **Arrastrando** la pieza hasta su lugar.
- **Con clics:** primero clic en la pieza (se agranda y queda marcada) y luego clic en el lugar donde va.

Si se equivocan, no pasa nada: la pieza queda donde estaba y suena un tono suave.

El botón 🏠 (arriba a la izquierda) vuelve al menú.

## Cambiar el contenido (sin tocar los juegos)

Todo se edita en la carpeta `src/contenido/`.

**Palabras** (`palabras.js`): para agregar una, copia una línea y cámbiala.

```js
{ palabra: 'gato', dibujo: '🐱' },
```

- La palabra va en minúsculas y solo con letras (se permiten ñ, tildes y ü).
- El dibujo es un emoji. En Windows, la tecla **Windows + .** (punto) abre el selector de emojis.
- No repitas palabras.

**Sumas** (`numeros.js`, lista `sumas`): cada línea es una suma.

```js
{ a: 2, b: 1, dibujo: '🍎' },
```

Por ahora los resultados van de 2 a 5. Para subir el nivel, agrega sumas con números mayores.

**Rondas de agrupar** (`numeros.js`, lista `rondasAgrupar`): cada ronda tiene 2 cajas, y los objetos de cada una aparecen mezclados.

```js
{ cajas: [{ dibujo: '🍎', cantidad: 3 }, { dibujo: '🐟', cantidad: 2 }] },
```

Las cantidades van de 1 a 5 y los dos dibujos de una ronda deben ser distintos.

Si te equivocas al editar, `npm test` revisa que el contenido esté bien escrito y te dice qué línea falla.

## Comprobación a mano antes de la clase

Con el proyector conectado:

1. Juega los cuatro juegos de principio a fin, arrastrando.
2. Repite con clic en la pieza y clic en el lugar.
3. Revisa que el sonido y la voz se escuchen. Si no hay voz en español en el computador, los juegos funcionan igual, en silencio.
4. Mira desde el fondo de la sala que todo se vea y se lea bien.

## Para quien mantiene el código

- `src/juegos/<juego>/`: un directorio por juego. `logica.js` tiene las reglas (con pruebas) y el archivo `.jsx` dibuja la pantalla.
- `src/juegos/index.js`: lista de juegos del menú. Para agregar un juego nuevo, créalo y regístralo ahí.
- `src/components/` y `src/hooks/`: piezas compartidas para arrastrar y hacer clic.
- `src/lib/`: voz, sonidos, números en palabras y mezclado al azar.
- `npm test` ejecuta todas las pruebas.

## Pendiente para una próxima versión

- Usar imágenes propias (fotos o dibujos) en lugar de emojis. Hoy solo se admiten emojis.
