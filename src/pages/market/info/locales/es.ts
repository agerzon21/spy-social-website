/**
 * The Market's notes in Spanish (tú, as the app). The help center's names: Mercado Negro, Bóveda, Canje (Trade Up),
 * triturar (shred), intercepción, Rarezas (Rare Finds), Únicos, Jugar en línea, Competir, Noche de Juegos.
 */
import type { MarketInfo } from '..'

const es: MarketInfo = {
  stats: {
    priced: (n: number) => `Objetos que ya tienen precio en el Mercado Negro. Un objeto lo tiene cuando salen al menos ${n} ventas entre al menos tres parejas distintas de jugadores.`,
    trades1d: 'Ventas en el Mercado Negro en lo que va de hoy. El día empieza a medianoche UTC.',
    trades30d: 'Ventas en el Mercado Negro en los últimos 30 días.',
    intel30d: 'El Intel que pagaron los jugadores en ventas del Mercado Negro en los últimos 30 días. El Intel es la moneda propia del juego y se gana jugando. No tiene valor en dinero.',
  },
  lists: {
    rises: 'Cuánto subió el precio en el periodo que elijas: el precio de ahora frente al del principio. Solo aparecen objetos con precio en los dos extremos.',
    falls: 'Cuánto bajó el precio en el periodo que elijas: el precio de ahora frente al del principio. Solo aparecen objetos con precio en los dos extremos.',
    traded: 'Cuántas veces se vendió el objeto en el Mercado Negro en el periodo que elijas.',
    valuable: 'El Intel que pagaron los jugadores por el objeto en el periodo que elijas, sumando todas sus ventas.',
  },
  windowLabel: 'Periodo',
  windows: 'Hoy compara el precio con el de ayer; 7, 30, 90 y 180 días lo comparan con el precio de hace esos días. Las ventas y el Intel se cuentan en esos mismos días.',
  price: (n: number) => `La mediana (el valor del medio) del Intel pagado en las ventas de los últimos 7 días, o de 30 o 90 si hay pocas. Un guion: menos de ${n} ventas en 90 días, así que aún no hay precio.`,
  rarity: (ladder: string) => `Rareza, de la más común a la más rara: ${ladder}. Cuanto más raro es un objeto, menos veces sale de una intercepción. 5 copias repetidas de una rareza se canjean por 1 objeto al azar de la siguiente.`,
  join: ', ',
  sealed: 'Una intercepción sellada, que se vende por nivel. Al abrirla da un objeto al azar, y cuanto más alto el nivel, mejores las probabilidades. La app muestra las probabilidades exactas antes de abrirla.',
  item: {
    price: (n: number) => `La mediana (el valor del medio) de lo que pagaron los jugadores en los últimos 7 días, cada pareja de cuentas contada una vez al día, así que una venta rara no lo mueve. Con menos de ${n} ventas o de tres parejas en 7 días, se usan los últimos 30 y luego 90 días. Las ventas entre cuentas vinculadas nunca cuentan.`,
    guide: 'El precio guía que la app muestra para este objeto en el Mercado Negro.',
    floor: 'Lo que da una copia repetida al triturarla en la app. Ninguna oferta del Mercado Negro puede bajar de ahí.',
    floorSealed: 'Lo que da de media su nivel al triturar. Ninguna oferta del Mercado Negro puede bajar de ahí.',
    changes: {
      today: 'El precio de ahora frente al de ayer. El número pequeño es el cambio en Intel.',
      m1: 'El precio de ahora frente al de hace 30 días. El número pequeño es el cambio en Intel.',
      m3: 'El precio de ahora frente al de hace 90 días. El número pequeño es el cambio en Intel.',
      m6: 'El precio de ahora frente al de hace 180 días. El número pequeño es el cambio en Intel.',
    },
    chart: (n: number) => `La línea es el precio del objeto cada día. Un punto es la mediana de ese mismo día, en los días con al menos ${n} ventas entre tres parejas de jugadores. Las barras cuentan las ventas de cada día. Los días van en UTC.`,
    stats: {
      trades7: 'Ventas de este objeto en el Mercado Negro en los últimos 7 días.',
      trades30: 'Ventas de este objeto en el Mercado Negro en los últimos 30 días.',
      value30: 'El Intel pagado por este objeto en los últimos 30 días, sumando todas sus ventas.',
      trades180: 'Ventas de este objeto en el Mercado Negro en los últimos 180 días.',
    },
  },
  about: {
    title: 'Sobre este objeto',
    titleSealed: 'Sobre esta intercepción',
    set: 'Colección',
    setName: { series: 'Serie 1', gn: 'After Hours' },
    setTip: {
      series: 'La colección de intercepciones de este objeto. Sale de los cinco niveles de intercepción, de Restringido a Enigma.',
      gn: 'La colección propia de la Noche de Juegos: 14 objetos de sala de cartas para tu agente que ninguna otra intercepción tiene.',
    },
    get: 'Cómo conseguirlo',
    getSeries: [
      'Abre una intercepción. Las ganas jugando: cada 10 victorias en Jugar en línea te dan 5, y tu primera partida del día en Jugar en línea te da una.',
      'Cuanto más alto el nivel, mejores las probabilidades. La app muestra las probabilidades exactas antes de abrirla.',
    ],
    getGn: [
      'Abre una intercepción de Noche de Juegos. Se consiguen con Intel de Noche de Juegos, que dan tus partidas de la Noche de Juegos, en la pestaña Noche de Juegos de Competir.',
      'Ninguna otra intercepción tiene este objeto. La app muestra las probabilidades exactas antes de abrirla.',
    ],
    tradeUp: (below: string) => `Canje, en la Bóveda: 5 copias repetidas de la rareza anterior (${below}) te dan 1 objeto al azar de esta rareza.`,
    tradeUpGn: (below: string) => `Canje, en la pestaña Noche de Juegos: 5 copias repetidas de After Hours de la rareza anterior (${below}) te dan 1 objeto al azar de After Hours de esta rareza.`,
    buy: 'Cómpralo en el Mercado Negro, en la Bóveda de la app, con Intel. El Mercado Negro es solo para adultos.',
    trade: 'Intercambio y venta',
    tradeLines: [
      'Los adultos que pueden intercambiar lo venden en el Mercado Negro, y los jugadores que pueden intercambiar lo cambian con amigos.',
      'Las copias de un código, un regalo o la intercepción de bienvenida se quedan en la cuenta: llevan una marca de regalo y no se pueden intercambiar ni vender.',
      'Lo que recibes en un intercambio queda protegido 7 días: puedes usarlo enseguida, pero aún no puedes intercambiarlo, triturarlo ni canjearlo. Una venta en el Mercado Negro es definitiva al momento.',
      'Cada objeto vendido en el Mercado Negro paga una comisión del 2 % (como mínimo 1 Intel y como mucho 5000), que sale del juego.',
    ],
    uniques: 'Únicos',
    uniqueLines: [
      '10 copias Legendarias repetidas se canjean por un Único: una de las 10 pasa a ser una copia única, con su propio color, estampado y número de serie.',
      'Cada Único se vende por separado en Rarezas, así que no tiene precio de mercado.',
    ],
    uniqueLink: 'Ver sus Únicos en el Archivo',
    sealedWhat: 'Qué es',
    sealedSeries: [
      'Una intercepción sellada de este nivel. Al abrirla da un objeto al azar para tu agente o tu perfil.',
      'Cuanto más alto el nivel, mejores las probabilidades. La app muestra las probabilidades exactas antes de abrirla.',
    ],
    sealedGn: [
      'Una intercepción de Noche de Juegos. Al abrirla da un objeto al azar de After Hours, la colección propia de la Noche de Juegos.',
      'La app muestra las probabilidades exactas antes de abrirla.',
    ],
    sealedGetSeries: [
      'Las ganas jugando: cada 10 victorias en Jugar en línea te dan 5, tu primera partida del día en Jugar en línea te da una, y cada 7.º día seguido suma una Secreto o superior.',
      'Las salas privadas no dan intercepciones.',
    ],
    sealedGetGn: ['Se consiguen con Intel de Noche de Juegos, que dan tus partidas de la Noche de Juegos, en la pestaña Noche de Juegos de Competir.'],
    sealedTrade: [
      'Los adultos pueden vender intercepciones sin abrir en el Mercado Negro, por nivel, y ponerlas en intercambios.',
      'Una que recibes en un intercambio sigue sellada 7 días: aún no puedes abrirla, intercambiarla ni ponerla a la venta.',
      'Las intercepciones de un código, de un regalo o la de bienvenida se quedan en la cuenta, igual que lo que sale de ellas.',
    ],
  },
}

export default es
