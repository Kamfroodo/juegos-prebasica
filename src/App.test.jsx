import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App.jsx';


const juegos = [
  { id: 'a', titulo: 'Juego A', dibujo: '🅰️', Componente: () => <p>contenido del juego A</p> },
  { id: 'b', titulo: 'Juego B', dibujo: '🅱️', Componente: () => <p>contenido del juego B</p> },
];

// La portada repite estos nombres en la barra, las tarjetas de plantillas y el pie: se busca en cada zona.
const enBarra = (nombre) => within(screen.getByRole('banner')).getByRole('button', { name: nombre });
const tarjeta = (nombre) => within(document.querySelector('.plantillas')).getByRole('button', { name: nombre });

describe('App', () => {
  it('muestra un botón por juego', () => {
    render(<App juegos={juegos} />);
    expect(screen.getByLabelText('Juego A')).toBeTruthy();
    expect(screen.getByLabelText('Juego B')).toBeTruthy();
  });

  it('al hacer clic muestra el juego', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(screen.getByLabelText('Juego A'));
    expect(screen.getByText('contenido del juego A')).toBeTruthy();
  });

  it('Volver regresa al menú', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(screen.getByLabelText('Juego B'));
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Juego A')).toBeTruthy();
    expect(screen.getByLabelText('Juego B')).toBeTruthy();
  });

  it('la barra tiene las cinco secciones', () => {
    render(<App juegos={juegos} />);
    for (const texto of ['Inicio', 'Funciones', 'Planes', 'Registro', 'Iniciar sesión']) {
      expect(enBarra(texto)).toBeTruthy();
    }
  });

  it('la portada muestra cifras reales: plantillas, listas para crear y juegos', () => {
    render(<App juegos={juegos} />);
    const cifras = within(screen.getByRole('list', { name: 'ProfeJuega en cifras' }));
    expect(cifras.getByText('plantillas de actividades').previousSibling.textContent).toBe('12');
    expect(cifras.getByText('juegos para probar').previousSibling.textContent).toBe('2');
  });

  it('los demos de juegos van arriba de "Todo lo que necesitas para planificar"', () => {
    render(<App juegos={juegos} />);
    const demos = screen.getByRole('heading', { name: 'Pruébalo ahora con tu clase' });
    const beneficios = screen.getByRole('heading', { name: 'Todo lo que necesitas para planificar' });
    expect(demos.compareDocumentPosition(beneficios) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('"Creador de juegos para unir" abre su página y "Crear plantilla" abre el creador', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/Creador de juegos para unir/));
    expect(screen.getByRole('heading', { name: 'Creador de juegos para unir' })).toBeTruthy();
    expect(screen.getByText(/Arma tus propios juegos para unir/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tu juego para unir' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: '← Volver a la plantilla' }));
    fireEvent.click(screen.getByRole('button', { name: '← Volver al inicio' }));
    expect(screen.getByLabelText('Juego A')).toBeTruthy();
  });

  it('probar el juego desde el creador y volver conserva lo escrito', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/Creador de juegos para unir/));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    fireEvent.change(screen.getByLabelText('Dibujo 1, ronda 1'), { target: { value: '🐱' } });
    fireEvent.change(screen.getByLabelText('Nombre 1, ronda 1'), { target: { value: 'gato' } });
    fireEvent.change(screen.getByLabelText('Dibujo 2, ronda 1'), { target: { value: '🐶' } });
    fireEvent.change(screen.getByLabelText('Nombre 2, ronda 1'), { target: { value: 'perro' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('button', { name: 'Enviar respuestas' })).toBeTruthy();
    expect(screen.getByLabelText('Silueta de gato')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByRole('heading', { name: 'Crea tu juego para unir' })).toBeTruthy();
    expect(screen.getByLabelText('Nombre 2, ronda 1').value).toBe('perro');
  });

  it('"Probar un ejemplo" abre el juego de unir parejas y 🏠 regresa a la página de la plantilla', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/Creador de juegos para unir/));
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByRole('button', { name: 'Enviar respuestas' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByRole('heading', { name: 'Creador de juegos para unir' })).toBeTruthy();
  });

  it('la tarjeta Cuestionario abre su página; Crear plantilla abre el creador; Probar abre el juego', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Cuestionario/));
    expect(screen.getByRole('heading', { name: 'Cuestionario' })).toBeTruthy();
    expect(screen.getByText(/Cuestionario es una plantilla lista para usar/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tu cuestionario' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Texto de la pregunta 1'), { target: { value: '¿Color del cielo?' } });
    fireEvent.change(screen.getByLabelText('Respuesta 1, pregunta 1'), { target: { value: 'Azul' } });
    fireEvent.change(screen.getByLabelText('Respuesta 2, pregunta 1'), { target: { value: 'Rojo' } });
    fireEvent.click(screen.getByLabelText('Marcar la respuesta 1 de la pregunta 1 como correcta'));
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('heading', { name: '¿Color del cielo?' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Respuesta 2, pregunta 1').value).toBe('Rojo');
  });

  it('"Probar un ejemplo" del cuestionario abre el juego con las preguntas de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Cuestionario/));
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByText(/Pregunta 1 de 5/)).toBeTruthy();
  });

  it('la tarjeta Tarjetas flash abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Tarjetas flash/));
    expect(screen.getByRole('heading', { name: 'Tarjetas flash' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByText(/1 de 5/)).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tus tarjetas flash' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Frente de la tarjeta 1'), { target: { value: 'Sol' } });
    fireEvent.change(screen.getByLabelText('Reverso de la tarjeta 1'), { target: { value: 'Amarillo' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('button', { name: /^Frente: Sol/ })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Reverso de la tarjeta 1').value).toBe('Amarillo');
  });

  it('la tarjeta Clasifica en grupos abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Clasifica en grupos/));
    expect(screen.getByRole('heading', { name: 'Clasifica en grupos' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByRole('button', { name: 'Grupo Frutas' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tu juego de grupos' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Nombre del grupo 1'), { target: { value: 'Colores' } });
    fireEvent.change(screen.getByLabelText('Dibujo del elemento 1 del grupo 1'), { target: { value: '🔴' } });
    fireEvent.change(screen.getByLabelText('Nombre del grupo 2'), { target: { value: 'Formas' } });
    fireEvent.change(screen.getByLabelText('Dibujo del elemento 1 del grupo 2'), { target: { value: '🔺' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('button', { name: 'Grupo Colores' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Nombre del grupo 1').value).toBe('Colores');
  });

  it('la tarjeta Rellena los espacios abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Rellena los espacios/));
    expect(screen.getByRole('heading', { name: 'Rellena los espacios' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByRole('button', { name: 'Palabra sol' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tu juego de frases' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Frase 1'), { target: { value: 'La [luna] sale de noche' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('button', { name: 'Palabra luna' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Frase 1').value).toBe('La [luna] sale de noche');
  });

  it('la tarjeta Reto de preguntas abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Reto de preguntas/));
    expect(screen.getByRole('heading', { name: 'Reto de preguntas' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByText(/Pregunta 1 de 5/)).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tu reto de preguntas' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Texto de la pregunta 1'), { target: { value: '¿De qué color es el cielo?' } });
    fireEvent.change(screen.getByLabelText('Respuesta 1, pregunta 1'), { target: { value: 'Azul' } });
    fireEvent.change(screen.getByLabelText('Respuesta 2, pregunta 1'), { target: { value: 'Rojo' } });
    fireEvent.click(screen.getByLabelText('Marcar la respuesta 1 de la pregunta 1 como correcta'));
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('heading', { name: '¿De qué color es el cielo?' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Texto de la pregunta 1').value).toBe('¿De qué color es el cielo?');
  });

  it('la tarjeta Saca una carta abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Saca una carta/));
    expect(screen.getByRole('heading', { name: 'Saca una carta' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByText('Quedan 8 de 8')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tu mazo de cartas' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Texto de la carta 1'), { target: { value: 'Cuenta hasta cinco' } });
    fireEvent.change(screen.getByLabelText('Texto de la carta 2'), { target: { value: 'Di tu color favorito' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByText('Quedan 2 de 2')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Texto de la carta 1').value).toBe('Cuenta hasta cinco');
  });

  it('la tarjeta Busca la pareja abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Busca la pareja/));
    expect(screen.getByRole('heading', { name: 'Busca la pareja' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByText('Quedan 5 de 5')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tus parejas' })).toBeTruthy();
    for (const [e, v] of [['Pista 1', 'Sol'], ['Respuesta 1', 'Día'], ['Pista 2', 'Luna'], ['Respuesta 2', 'Noche']]) {
      fireEvent.change(screen.getByLabelText(e), { target: { value: v } });
    }
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByText('Quedan 2 de 2')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Pista 1').value).toBe('Sol');
  });

  it('la tarjeta Gira la ruleta abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Gira la ruleta/));
    expect(screen.getByRole('heading', { name: 'Gira la ruleta' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByRole('img', { name: /Ruleta con 6 elementos/ })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tu ruleta' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Texto del elemento 1'), { target: { value: 'Rojo' } });
    fireEvent.change(screen.getByLabelText('Texto del elemento 2'), { target: { value: 'Azul' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('img', { name: /Ruleta con 2 elementos: Rojo, Azul/ })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Texto del elemento 1').value).toBe('Rojo');
  });

  it('la tarjeta Arma la oración abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Arma la oración/));
    expect(screen.getByRole('heading', { name: 'Arma la oración' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByText('1 de 4')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tus oraciones' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Oración 1'), { target: { value: 'La luna sale' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByRole('button', { name: 'Palabra luna' })).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Oración 1').value).toBe('La luna sale');
  });

  it('la tarjeta Ordena las letras abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Ordena las letras/));
    expect(screen.getByRole('heading', { name: 'Ordena las letras' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getAllByLabelText(/^Casilla /).length).toBeGreaterThan(1);
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tus palabras' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Palabra o frase 1'), { target: { value: 'sol' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getAllByLabelText(/^Casilla /)).toHaveLength(3);
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Palabra o frase 1').value).toBe('sol');
  });

  it('la tarjeta Cajas sorpresa abre su página, el creador y el juego, y "Probar un ejemplo" abre el de ejemplo', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(tarjeta(/^Cajas sorpresa/));
    expect(screen.getByRole('heading', { name: 'Cajas sorpresa' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Probar un ejemplo' }));
    expect(screen.getByText('Quedan 6 de 6 cajas por abrir')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    fireEvent.click(screen.getByRole('button', { name: 'Crear plantilla' }));
    expect(screen.getByRole('heading', { name: 'Crea tus cajas sorpresa' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Texto de la caja 1'), { target: { value: 'Un abrazo' } });
    fireEvent.change(screen.getByLabelText('Texto de la caja 2'), { target: { value: 'Una canción' } });
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByText('Quedan 2 de 2 cajas por abrir')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Volver'));
    expect(screen.getByLabelText('Texto de la caja 1').value).toBe('Un abrazo');
  });

  it('Funciones muestra sus seis apartados', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(enBarra('Funciones'));
    for (const titulo of [
      'Interactivas e imprimibles',
      'Crear mediante plantillas',
      'Cambio de plantilla',
      'Editar cualquier actividad',
      'Estilos y opciones visuales',
      'Tareas para alumnos',
    ]) {
      expect(screen.getByRole('heading', { name: titulo })).toBeTruthy();
    }
  });

  it('Planes muestra Básico, Estándar y Pro con sus precios', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(enBarra('Planes'));
    for (const nombre of ['Básico', 'Estándar', 'Pro']) {
      expect(screen.getByRole('heading', { name: nombre })).toBeTruthy();
    }
    expect(screen.getByText('$4.000')).toBeTruthy();
    expect(screen.getByText('$5.000')).toBeTruthy();
  });

  it('cada sección de la barra se abre y Inicio regresa a la portada', () => {
    render(<App juegos={juegos} />);
    fireEvent.click(enBarra('Iniciar sesión'));
    expect(screen.getByRole('heading', { name: 'Inicia sesión' })).toBeTruthy();
    expect(screen.queryByLabelText('Juego A')).toBeNull();
    fireEvent.click(enBarra('Inicio'));
    expect(screen.getByLabelText('Juego A')).toBeTruthy();
  });
});
