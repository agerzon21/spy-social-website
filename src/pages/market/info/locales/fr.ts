/**
 * The Market's notes in French (tu, as the app). The help center's names: Marché noir, Coffre, Échange (Trade Up),
 * déchiqueter (shred), interception, Trouvailles rares, Uniques, Jouer en ligne, Compétition, Soirée jeux; market trades
 * are « ventes ». A no-break space before : ; ? ! % and inside « ».
 */
import type { MarketInfo } from '..'

const fr: MarketInfo = {
  stats: {
    priced: (n: number) => `Les objets qui ont un prix au Marché noir en ce moment. Un objet en a un dès qu’au moins ${n}\u00a0ventes entre au moins trois paires de joueurs différentes le donnent.`,
    trades1d: 'Les ventes au Marché noir depuis le début de la journée. Une journée commence à minuit UTC.',
    trades30d: 'Les ventes au Marché noir sur les 30\u00a0derniers jours.',
    intel30d: 'L’Intel payé par les joueurs dans les ventes du Marché noir sur les 30\u00a0derniers jours. L’Intel est la monnaie du jeu, qu’on gagne en jouant. Il n’a aucune valeur en argent.',
  },
  lists: {
    rises: 'De combien le prix a monté sur la période choisie\u00a0: le prix actuel face au prix du début. Seul un objet qui a un prix aux deux bouts y figure.',
    falls: 'De combien le prix a baissé sur la période choisie\u00a0: le prix actuel face au prix du début. Seul un objet qui a un prix aux deux bouts y figure.',
    traded: 'Combien de fois l’objet s’est vendu au Marché noir sur la période choisie.',
    valuable: 'L’Intel payé par les joueurs pour l’objet sur la période choisie, toutes ses ventes additionnées.',
  },
  windowLabel: 'Période',
  windows: 'Aujourd’hui compare le prix à celui d’hier\u00a0; 7, 30, 90 et 180\u00a0jours le comparent au prix d’il y a autant de jours. Les ventes et l’Intel se comptent sur les mêmes jours.',
  price: (n: number) => `La médiane (la valeur du milieu) de l’Intel payé dans les ventes des 7\u00a0derniers jours, ou de 30 ou 90 s’il y en a peu. Un tiret\u00a0: moins de ${n}\u00a0ventes en 90\u00a0jours, donc pas encore de prix.`,
  rarity: (ladder: string) => `Rareté, de la plus courante à la plus rare\u00a0: ${ladder}. Plus un objet est rare, moins il sort souvent d’une interception. 5\u00a0doublons d’une rareté s’échangent contre 1\u00a0objet au hasard de la suivante.`,
  join: ', ',
  sealed: 'Une interception scellée, vendue par niveau. Elle s’ouvre sur un objet au hasard, et plus le niveau est haut, meilleures sont les chances. L’appli affiche les chances exactes avant que tu l’ouvres.',
  item: {
    price: (n: number) => `La médiane (la valeur du milieu) de ce que les joueurs ont payé sur les 7\u00a0derniers jours, chaque paire de comptes comptée une fois par jour, donc une vente isolée ne la fait pas bouger. Avec moins de ${n}\u00a0ventes ou de trois paires en 7\u00a0jours, les 30, puis les 90\u00a0derniers jours. Les ventes entre comptes liés ne comptent jamais.`,
    guide: 'Le prix indicatif que l’appli affiche pour cet objet au Marché noir.',
    floor: 'Ce que rapporte le déchiquetage d’un doublon dans l’appli. Aucune offre du Marché noir ne peut passer en dessous.',
    floorSealed: 'La moyenne de déchiquetage de son niveau. Aucune offre du Marché noir ne peut passer en dessous.',
    changes: {
      today: 'Le prix actuel face à celui d’hier. Le petit nombre est l’écart en Intel.',
      m1: 'Le prix actuel face au prix d’il y a 30\u00a0jours. Le petit nombre est l’écart en Intel.',
      m3: 'Le prix actuel face au prix d’il y a 90\u00a0jours. Le petit nombre est l’écart en Intel.',
      m6: 'Le prix actuel face au prix d’il y a 180\u00a0jours. Le petit nombre est l’écart en Intel.',
    },
    chart: (n: number) => `La ligne est le prix de l’objet chaque jour. Un point est la médiane du jour même, les jours où il y a eu au moins ${n}\u00a0ventes entre trois paires de joueurs. Les barres comptent les ventes de chaque jour. Les jours sont en UTC.`,
    stats: {
      trades7: 'Les ventes de cet objet au Marché noir sur les 7\u00a0derniers jours.',
      trades30: 'Les ventes de cet objet au Marché noir sur les 30\u00a0derniers jours.',
      value30: 'L’Intel payé pour cet objet sur les 30\u00a0derniers jours, toutes ses ventes additionnées.',
      trades180: 'Les ventes de cet objet au Marché noir sur les 180\u00a0derniers jours.',
    },
  },
  about: {
    title: 'À propos de cet objet',
    titleSealed: 'À propos de cette interception',
    set: 'Collection',
    setName: { series: 'Série 1', gn: 'After Hours' },
    setTip: {
      series: 'La collection d’interceptions de cet objet. Il sort des cinq niveaux d’interception, de Restreint à Enigma.',
      gn: 'La collection propre à la soirée jeux\u00a0: 14\u00a0objets de salle de cartes pour ton agent qu’aucune autre interception ne contient.',
    },
    get: 'Comment l’obtenir',
    getSeries: [
      'Ouvre une interception. Tu en gagnes en jouant\u00a0: toutes les 10\u00a0victoires à Jouer en ligne, tu en reçois 5, et ta première partie du jour à Jouer en ligne t’en donne une.',
      'Plus le niveau est haut, meilleures sont les chances. L’appli affiche les chances exactes avant que tu l’ouvres.',
    ],
    getGn: [
      'Ouvre une interception de soirée jeux. On les obtient avec l’Intel de soirée jeux, que rapportent tes parties de soirée jeux, sur l’onglet Soirée jeux de Compétition.',
      'Aucune autre interception ne contient cet objet. L’appli affiche les chances exactes avant que tu l’ouvres.',
    ],
    tradeUp: (below: string) => `Échange, dans le Coffre\u00a0: 5\u00a0doublons de la rareté juste en dessous (${below}) te donnent 1\u00a0objet au hasard de cette rareté.`,
    tradeUpGn: (below: string) => `Échange, sur l’onglet Soirée jeux\u00a0: 5\u00a0doublons After Hours de la rareté juste en dessous (${below}) te donnent 1\u00a0objet After Hours au hasard de cette rareté.`,
    buy: 'Achète-le au Marché noir, dans le Coffre de l’appli, avec de l’Intel. Le Marché noir est réservé aux adultes.',
    trade: 'Échanges et ventes',
    tradeLines: [
      'Les adultes qui peuvent échanger le vendent au Marché noir, et les joueurs qui peuvent échanger le troquent avec leurs amis.',
      'Les exemplaires d’un code, d’un cadeau ou de l’interception de bienvenue restent sur le compte\u00a0: ils portent une marque de cadeau et ne s’échangent ni ne se vendent.',
      'Ce que tu reçois dans un échange est protégé pendant 7\u00a0jours\u00a0: tu peux le porter tout de suite, mais pas encore l’échanger, le déchiqueter ni l’utiliser dans un Échange. Une vente au Marché noir est définitive tout de suite.',
      'Chaque objet vendu au Marché noir coûte 2\u00a0% de frais (1\u00a0Intel au moins, 5\u00a0000 au plus), retirés du jeu.',
    ],
    uniques: 'Uniques',
    uniqueLines: [
      '10\u00a0doublons Légendaires s’échangent contre un Unique\u00a0: l’un des 10 devient un exemplaire sans pareil, avec sa propre couleur, son motif et son numéro de série.',
      'Chaque Unique se vend à part, sur les Trouvailles rares, donc il n’a pas de prix de marché.',
    ],
    uniqueLink: 'Voir ses Uniques dans les Archives',
    sealedWhat: 'Ce que c’est',
    sealedSeries: [
      'Une interception scellée de ce niveau. Elle s’ouvre sur un objet au hasard pour ton agent ou ton profil.',
      'Plus le niveau est haut, meilleures sont les chances. L’appli affiche les chances exactes avant que tu l’ouvres.',
    ],
    sealedGn: [
      'Une interception de soirée jeux. Elle s’ouvre sur un objet au hasard d’After Hours, la collection propre à la soirée jeux.',
      'L’appli affiche les chances exactes avant que tu l’ouvres.',
    ],
    sealedGetSeries: [
      'Tu en gagnes en jouant\u00a0: toutes les 10\u00a0victoires à Jouer en ligne, tu en reçois 5, ta première partie du jour à Jouer en ligne t’en donne une, et chaque 7e\u00a0jour d’affilée en ajoute une Secret ou mieux.',
      'Les salons privés ne donnent pas d’interceptions.',
    ],
    sealedGetGn: ['On les obtient avec l’Intel de soirée jeux, que rapportent tes parties de soirée jeux, sur l’onglet Soirée jeux de Compétition.'],
    sealedTrade: [
      'Les adultes peuvent vendre des interceptions non ouvertes au Marché noir, par niveau, et les mettre dans des échanges.',
      'Une interception reçue dans un échange reste scellée pendant 7\u00a0jours\u00a0: tu ne peux pas encore l’ouvrir, l’échanger ni la mettre en vente.',
      'Les interceptions d’un code, d’un cadeau ou celle de bienvenue restent sur le compte, comme ce qui en sort.',
    ],
  },
}

export default fr
