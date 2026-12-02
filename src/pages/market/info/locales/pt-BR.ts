/**
 * The Market's notes in Brazilian Portuguese (você, as the app). The help center's names: Mercado Negro, Cofre, Fusão
 * (Trade Up), triturar (shred), interceptação, Achados raros, Únicos, Jogar online, Competir, Noite de Jogos.
 */
import type { MarketInfo } from '..'

const ptBR: MarketInfo = {
  stats: {
    priced: (n: number) => `Itens que já têm preço no Mercado Negro. Um item ganha preço quando pelo menos ${n} vendas entre pelo menos três pares diferentes de jogadores o formam.`,
    trades1d: 'Vendas no Mercado Negro até agora hoje. O dia começa à meia-noite UTC.',
    trades30d: 'Vendas no Mercado Negro nos últimos 30 dias.',
    intel30d: 'O Intel que os jogadores pagaram em vendas do Mercado Negro nos últimos 30 dias. Intel é a moeda do próprio jogo, ganha jogando. Não tem valor em dinheiro.',
  },
  lists: {
    rises: 'Quanto o preço subiu no período escolhido: o preço de agora comparado ao do começo. Só entra um item com preço nas duas pontas.',
    falls: 'Quanto o preço caiu no período escolhido: o preço de agora comparado ao do começo. Só entra um item com preço nas duas pontas.',
    traded: 'Quantas vezes o item foi vendido no Mercado Negro no período escolhido.',
    valuable: 'O Intel que os jogadores pagaram pelo item no período escolhido, somando todas as vendas.',
  },
  windowLabel: 'Período',
  windows: 'Hoje compara o preço com o de ontem; 7, 30, 90 e 180 dias comparam com o preço de tantos dias atrás. As vendas e o Intel contam nesses mesmos dias.',
  price: (n: number) => `A mediana (o valor do meio) do Intel pago nas vendas dos últimos 7 dias, ou de 30 ou 90 se houver poucas. Um traço: menos de ${n} vendas em 90 dias, então ainda não há preço.`,
  rarity: (ladder: string) => `Raridade, da mais comum à mais rara: ${ladder}. Quanto mais raro o item, menos ele sai de uma interceptação. 5 cópias repetidas de uma raridade viram, na Fusão, 1 item aleatório da seguinte.`,
  join: ', ',
  sealed: 'Uma interceptação lacrada, vendida por nível. Ela abre num item aleatório, e quanto mais alto o nível, melhores as chances. O app mostra as chances exatas antes de você abrir.',
  item: {
    price: (n: number) => `A mediana (o valor do meio) do que os jogadores pagaram nos últimos 7 dias, cada par de contas contado uma vez por dia, então uma venda fora do comum não o muda. Com menos de ${n} vendas ou de três pares em 7 dias, os últimos 30 e depois 90 dias. Vendas entre contas vinculadas nunca contam.`,
    guide: 'O preço de referência que o app mostra para este item no Mercado Negro.',
    floor: 'O que uma cópia repetida rende ao ser triturada no app. Nenhuma oferta do Mercado Negro pode ficar abaixo disso.',
    floorSealed: 'A média que o seu nível rende ao ser triturado. Nenhuma oferta do Mercado Negro pode ficar abaixo disso.',
    changes: {
      today: 'O preço de agora comparado ao de ontem. O número menor é a diferença em Intel.',
      m1: 'O preço de agora comparado ao de 30 dias atrás. O número menor é a diferença em Intel.',
      m3: 'O preço de agora comparado ao de 90 dias atrás. O número menor é a diferença em Intel.',
      m6: 'O preço de agora comparado ao de 180 dias atrás. O número menor é a diferença em Intel.',
    },
    chart: (n: number) => `A linha é o preço do item a cada dia. Um ponto é a mediana do próprio dia, nos dias com pelo menos ${n} vendas entre três pares de jogadores. As barras contam as vendas de cada dia. Os dias são em UTC.`,
    stats: {
      trades7: 'Vendas deste item no Mercado Negro nos últimos 7 dias.',
      trades30: 'Vendas deste item no Mercado Negro nos últimos 30 dias.',
      value30: 'O Intel pago por este item nos últimos 30 dias, somando todas as vendas.',
      trades180: 'Vendas deste item no Mercado Negro nos últimos 180 dias.',
    },
  },
  about: {
    title: 'Sobre este item',
    titleSealed: 'Sobre esta interceptação',
    set: 'Coleção',
    setName: { series: 'Série 1', gn: 'After Hours' },
    setTip: {
      series: 'A coleção de interceptações deste item. Ele sai dos cinco níveis de interceptação, de Restrito a Enigma.',
      gn: 'A coleção própria da Noite de Jogos: 14 itens de salão de cartas para o seu agente que nenhuma outra interceptação tem.',
    },
    get: 'Como conseguir',
    getSeries: [
      'Abra uma interceptação. Você ganha jogando: a cada 10 vitórias no Jogar online você ganha 5, e sua primeira partida do dia no Jogar online dá uma.',
      'Quanto mais alto o nível, melhores as chances. O app mostra as chances exatas antes de você abrir.',
    ],
    getGn: [
      'Abra uma interceptação da Noite de Jogos. Elas saem com Intel da Noite de Jogos, que suas partidas da Noite de Jogos rendem, na aba Noite de Jogos em Competir.',
      'Nenhuma outra interceptação tem este item. O app mostra as chances exatas antes de você abrir.',
    ],
    tradeUp: (below: string) => `Fusão, no Cofre: 5 cópias repetidas da raridade logo abaixo (${below}) dão 1 item aleatório desta raridade.`,
    tradeUpGn: (below: string) => `Fusão, na aba Noite de Jogos: 5 cópias repetidas do After Hours da raridade logo abaixo (${below}) dão 1 item aleatório do After Hours desta raridade.`,
    buy: 'Compre no Mercado Negro, no Cofre do app, com Intel. O Mercado Negro é só para adultos.',
    trade: 'Trocas e vendas',
    tradeLines: [
      'Adultos que podem trocar vendem o item no Mercado Negro, e jogadores que podem trocar o trocam com amigos.',
      'Cópias de um código, de um presente ou da interceptação de boas-vindas ficam na conta: têm uma marca de presente e não podem ser trocadas nem vendidas.',
      'O que você recebe numa troca fica protegido por 7 dias: dá para usar na hora, mas ainda não dá para trocar, triturar nem usar numa Fusão. Uma venda no Mercado Negro é definitiva na hora.',
      'Cada item vendido no Mercado Negro paga uma taxa de 2% (no mínimo 1 e no máximo 5.000 de Intel), que sai do jogo.',
    ],
    uniques: 'Únicos',
    uniqueLines: [
      '10 cópias Lendárias repetidas viram um Único na Fusão: uma das 10 se torna uma cópia única, com cor, padrão e número de série próprios.',
      'Cada Único é vendido à parte nos Achados raros, então não tem preço de mercado.',
    ],
    uniqueLink: 'Ver os Únicos dele no Arquivo',
    sealedWhat: 'O que é',
    sealedSeries: [
      'Uma interceptação lacrada deste nível. Ela abre num item aleatório para o seu agente ou o seu perfil.',
      'Quanto mais alto o nível, melhores as chances. O app mostra as chances exatas antes de você abrir.',
    ],
    sealedGn: [
      'Uma interceptação da Noite de Jogos. Ela abre num item aleatório do After Hours, a coleção própria da Noite de Jogos.',
      'O app mostra as chances exatas antes de você abrir.',
    ],
    sealedGetSeries: [
      'Você ganha jogando: a cada 10 vitórias no Jogar online você ganha 5, sua primeira partida do dia no Jogar online dá uma, e a cada 7 dias seguidos vem mais uma Secreto ou melhor.',
      'Salas privadas não dão interceptações.',
    ],
    sealedGetGn: ['Elas saem com Intel da Noite de Jogos, que suas partidas da Noite de Jogos rendem, na aba Noite de Jogos em Competir.'],
    sealedTrade: [
      'Adultos podem vender interceptações fechadas no Mercado Negro, por nível, e colocá-las em trocas.',
      'Uma que você recebe numa troca fica lacrada por 7 dias: ainda não dá para abrir, trocar nem anunciar.',
      'Interceptações de um código, de um presente ou a de boas-vindas ficam na conta, assim como o que sai delas.',
    ],
  },
}

export default ptBR
