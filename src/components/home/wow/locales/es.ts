import type { HomeStrings } from '../homeStrings'

/** "Faro" -> "el faro", for a sentence. */
const the = (place: string) => `${place === 'Panadería' || place === 'Estación de esquí' ? 'la' : 'el'} ${place.toLowerCase()}`

const es: HomeStrings = {
  hero: {
    what: 'El juego de fiesta donde uno de tus amigos es el espía.',
    how: 'Todos ven el mismo secreto, menos uno. Haz preguntas o dibuja pistas. Y luego, vota.',
    facts: ['De 3 a 21 jugadores', 'Gratis', 'Sin anuncios'],
    hint: 'Uno de ellos es el espía. Toca para acusar.',
  },
  dealtIn: {
    title: 'Toca tu tarjeta',
    mark: '.',
    lede: 'Todos reciben el mismo secreto. Menos el espía.',
    beats: ['Recibe una tarjeta.', 'Haz preguntas. O dibuja, en Spy Sketch.', 'Saca al espía antes de que adivine el secreto.'],
    card: {
      tap: 'Toca para ver',
      spyTitle: 'Eres el espía',
      spyLine: 'Averigua dónde están antes de que descubran quién eres.',
      localPill: 'Eres Local',
      localFoot: 'Hay 1 espía entre ustedes',
      secretPill: 'El secreto',
    },
    local: { title: '¿Quién es el espía?', task: 'Tu tarjeta dice {place}. Uno de ellos no tiene ni idea.', hint: 'Toca al que está blofeando.', accuse: '¿Espía?', spy: 'Espía' },
    spy: { title: '¿Dónde están?', task: 'Todos conocen el lugar. Menos tú.' },
    questions: ['¿Qué trajiste?', '¿Qué se escucha?', '¿Cómo te vas?'],
    places: {
      submarine: {
        name: 'Submarino',
        about: 'Un barco silencioso en lo profundo del mar.',
        local: ['Casi nada. Compartimos litera y hay poco espacio.', 'Un zumbido constante. Y un ping de vez en cuando.', 'Por la escotilla, pero solo al salir a flote.'],
        spy: ['Lentes de sol. Allá afuera brilla mucho.', 'Viento, sobre todo. Y gaviotas.', 'Por donde entré. La puerta siempre está abierta.'],
      },
      lighthouse: {
        name: 'Faro',
        about: 'Una torre alta cuya luz guía a los barcos de noche.',
        local: ['Abrigo grueso y muchos libros. Casi nadie viene.', 'Olas. Toda la noche, todas las noches.', 'Bajo muchas escaleras y espero la lancha.'],
        spy: ['Mi boleto. Lo revisan en la entrada.', 'Risas en la mesa de al lado.', 'Solo sigo a la gente hacia la salida.'],
      },
      theater: {
        name: 'Teatro',
        about: 'Un escenario, un telón rojo y butacas en la oscuridad.',
        local: ['Nada que suene. La gente se molesta mucho.', 'Alguien que abre un dulce muy, muy despacio.', 'Con todos los demás, cuando encienden las luces.'],
        spy: ['Botas y un par de calcetines de repuesto.', 'Un motor. Al rato ya ni lo notas.', 'En lancha, si el clima lo permite.'],
      },
      skiLodge: {
        name: 'Estación de esquí',
        about: 'Una cabaña cálida junto a las pistas, con la chimenea encendida.',
        local: ['Dos pares de guantes. Uno siempre está mojado.', 'La leña que cruje y botas pesadas que entran.', 'Cuesta abajo y rápido, si las piernas aguantan.'],
        spy: ['Mi mejor traje. Aquí la gente se arregla.', 'Nada. Hablar va contra las reglas.', 'Subiendo la escalera, de uno en uno.'],
      },
      bakery: {
        name: 'Panadería',
        about: 'Hornos encendidos antes del amanecer y pan en la vitrina.',
        local: ['Nada. Siempre salgo con más de lo que traje.', 'Suena un temporizador y todos corren.', 'Con una bolsa de papel calientita.'],
        spy: ['Una linterna. Aquí casi no se ve nada.', 'Aplausos, si todo sale bien.', 'Despacio. El camino está congelado.'],
      },
    },
    verdict: {
      localWin: { stamp: 'Espía atrapado', line: 'Los otros dos siempre supieron el lugar.' },
      localLose: { stamp: 'El espía escapó', line: (agent) => `El ${agent} decía la verdad.` },
      spyWin: { stamp: 'Gana el espía', line: 'Di el secreto y la ronda es tuya.' },
      spyLose: { stamp: 'Te descubrieron', line: 'Un error y todos saben que eres tú.' },
      itWasAgent: (agent) => `Era el ${agent}`,
      itWasPlace: (place) => `Era ${the(place)}`,
    },
    again: 'Repartir otra vez',
    aria: {
      cardDown: 'Tu tarjeta, boca abajo. Revelar',
      cardUp: (what) => `Tu tarjeta: ${what}`,
      youAreSpy: 'Eres el espía. No conoces el lugar.',
      youAreLocal: (place) => `Eres Local. El lugar es ${the(place)}.`,
    },
  },
  twoGames: {
    title: 'Dos juegos,',
    mark: 'un mentiroso.',
    sketch: {
      line: 'Lo dibujaron entre cuatro. Uno no tenía idea de qué era.',
      ask: '¿Cuál de ellos es el espía?',
      word: 'Caracol',
      right: '¡Atrapado!',
      wrong: (agent) => `El ${agent} es inocente.`,
      truth: (spy) => `Era un caracol. El ${spy} le puso ruedas.`,
      spy: 'Espía',
      again: 'Dibujarlo otra vez',
      alt: (a) => `Un dibujo hecho por cuatro jugadores. ${a.coral}: una espiral grande. ${a.teal}: un cuerpo largo y bajo con la cabeza levantada. ${a.lilac}: dos ruedas y una nubecita de humo. ${a.blue}: dos ojos en antenas y una sonrisa.`,
    },
    talk: {
      line: 'Todos conocen el lugar, menos uno. Escucha bien: alguien está blofeando.',
      question: '¿Cuánto se suele quedar la gente?',
      answer: '¿Algunos?\nTodo el día.',
      doubt: 'Eso vale para cualquier lugar.',
      peek: 'Toca y espía',
      peekLabel: 'Espiar el lugar secreto',
      place: 'Cafetería',
      placeIs: 'El lugar es la cafetería.',
    },
  },
  watchIt: {
    title: (name) => [['¿Podrá', name], ['descubrir', 'al espía?']],
    lede: ['Tres jugadores.', 'Un dibujo.', 'Y uno que nunca vio la palabra.'],
    paid: 'Colaboración pagada',
    youtube: 'Ver en YouTube',
    player: 'Reproductor de video',
    resume: 'Reproducir',
    pause: 'Pausar',
    mute: 'Silenciar',
    unmute: 'Activar el sonido',
    seek: 'Posición en el video',
    full: 'Pantalla completa',
    exitFull: 'Salir de pantalla completa',
    error: 'No se pudo cargar el video.',
  },
  playWith: {
    crew: 'De 3 a 21 jugadores, cada uno en su teléfono. Tus amigos se unen con un código QR, un enlace o el código de sala.',
    players: 'jugadores',
    strangers: 'Una mesa de 4 u 8. Nadie ve tu nombre, solo tu color.',
  },
  vault: {
    title: 'Métete',
    mark: 'en\u00A0el\u00A0papel.',
    line: 'Sombreros, lentes, ropa, escenas de victoria. Todo se gana jugando. Nunca lo vendemos.',
    agent: 'Tu agente. Toca para probar otro look.',
    wearing: (item) => `Ahora lleva: ${item}`,
    list: 'Algunos de los objetos',
  },
  tongues: {
    line: 'Diez idiomas. En la mesa, cada quien ve el juego en el suyo.',
    pause: 'Detener los nombres',
    play: 'Mover los nombres otra vez',
  },
  finale: { title: [['Desconfía', 'de todos.'], ['Invita a todos.']] },
}

export default es
