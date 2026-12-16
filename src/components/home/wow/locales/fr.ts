import type { HomeStrings } from '../homeStrings'

/** "Phare" -> "le phare", for a sentence. */
const the = (place: string) => `${place === 'Boulangerie' || place === 'Station de ski' ? 'la' : 'le'} ${place.toLowerCase()}`

const fr: HomeStrings = {
  hero: {
    what: "Le jeu d'ambiance où l'un de tes amis est l'espion.",
    how: "Tout le monde voit le même secret, sauf un. Posez des questions ou dessinez des indices. Puis votez.",
    facts: ['3 à 21 joueurs', 'Gratuit', 'Sans pub'],
    hint: "L'un d'eux est l'espion. Appuie pour accuser.",
  },
  dealtIn: {
    title: 'Retourne ta carte',
    mark: '.',
    lede: "Tout le monde reçoit le même secret. Sauf l'espion.",
    beats: ['Reçois une carte.', 'Pose des questions. Ou dessine, dans Spy\u00A0Sketch.', "Démasque l'espion avant qu'il trouve le secret."],
    card: {
      tap: 'Appuie pour voir',
      spyTitle: "Tu es l'espion",
      spyLine: "Devine où ils sont avant qu'ils devinent qui tu es.",
      localPill: 'Tu es un local',
      localFoot: '1 espion parmi vous',
      secretPill: 'Le secret',
    },
    local: { title: "Qui est l'espion\u00A0?", task: "Ta carte dit {place}. L'un d'eux n'en a aucune idée.", hint: 'Appuie sur celui qui bluffe.', accuse: 'Espion\u00A0?', spy: 'Espion' },
    spy: { title: 'Ils sont où\u00A0?', task: 'Ils connaissent tous le lieu. Pas toi.' },
    questions: ['Tu as apporté quoi\u00A0?', 'On entend quoi\u00A0?', 'Tu repars comment\u00A0?'],
    places: {
      submarine: {
        name: 'Sous-marin',
        about: 'Un bateau silencieux, loin sous la surface.',
        local: ['Presque rien. Même la couchette se partage.', 'Un ronron régulier. Et un «\u00A0ping\u00A0» parfois.', "Par l'écoutille, mais seulement en surface."],
        spy: ['Des lunettes de soleil. Ça brille, dehors.', 'Le vent, surtout. Et des mouettes.', 'Par la même porte. Elle est toujours ouverte.'],
      },
      lighthouse: {
        name: 'Phare',
        about: 'Une haute tour dont la lampe guide les bateaux la nuit.',
        local: ['Un gros manteau et des livres. Personne ne passe.', 'Les vagues. Toute la nuit, toutes les nuits.', "Je descends l'escalier et j'attends le bateau."],
        spy: ["Mon billet. On le contrôle à l'entrée.", "Des rires à la table d'à côté.", 'Je suis la foule, tout simplement.'],
      },
      theater: {
        name: 'Théâtre',
        about: 'Une scène, un rideau rouge et des fauteuils dans le noir.',
        local: ['Rien qui sonne. Les gens le prennent très mal.', "Quelqu'un déballe un bonbon très, très lentement.", 'Quand la lumière revient, avec tout le monde.'],
        spy: ['Des bottes et des chaussettes de rechange.', "Un moteur. Au bout d'un moment, on l'oublie.", 'En bateau, si la météo le permet.'],
      },
      skiLodge: {
        name: 'Station de ski',
        about: 'Un chalet bien chaud au pied des pistes, avec un bon feu.',
        local: ["Deux paires de gants. L'une est toujours trempée.", 'Le feu qui crépite et de grosses chaussures.', 'Tout en bas et vite, si mes jambes tiennent.'],
        spy: ["Mon plus beau costume. Ici, on s'habille.", 'Rien. Il est interdit de parler.', "Par l'échelle, un par un."],
      },
      bakery: {
        name: 'Boulangerie',
        about: "Des fours allumés avant l'aube et du pain en vitrine.",
        local: ['Rien. Mais je repars toujours les bras chargés.', "Un minuteur sonne et tout le monde s'active.", 'Avec un sac en papier tout chaud.'],
        spy: ["Une lampe de poche. On n'y voit presque rien.", 'Des applaudissements, si tout se passe bien.', 'Lentement. Le chemin est verglacé.'],
      },
    },
    verdict: {
      localWin: { stamp: 'Espion démasqué', line: 'Les deux autres connaissaient bien le lieu.' },
      localLose: { stamp: "L'espion s'échappe", line: (agent) => `L'${agent} disait la vérité.` },
      spyWin: { stamp: "L'espion gagne", line: 'Nomme le secret et la manche est à toi.' },
      spyLose: { stamp: 'Couverture grillée', line: "Une erreur, et tout le monde sait que c'est toi." },
      itWasAgent: (agent) => `C'était l'${agent}`,
      itWasPlace: (place) => `C'était ${the(place)}`,
    },
    again: 'Nouvelle donne',
    aria: {
      cardDown: 'Ta carte, face cachée. Révéler',
      cardUp: (what) => `Ta carte\u00A0: ${what}`,
      youAreSpy: "Tu es l'espion. Tu ne connais pas le lieu.",
      youAreLocal: (place) => `Tu es un local. Le lieu\u00A0: ${the(place)}.`,
    },
  },
  twoGames: {
    title: 'Deux jeux,',
    mark: 'un menteur.',
    sketch: {
      line: "Ils s'y sont mis à quatre. L'un d'eux ne savait pas ce qu'il dessinait.",
      ask: "Lequel est l'espion\u00A0?",
      word: 'Escargot',
      right: 'Démasqué\u00A0!',
      wrong: (agent) => `L'${agent} est innocent.`,
      truth: (spy) => `C'était un escargot. L'${spy} lui a mis des roues.`,
      spy: 'Espion',
      again: 'Redessiner',
      alt: (a) => `Un dessin fait par quatre joueurs. ${a.coral}\u00A0: une grande spirale. ${a.teal}\u00A0: un corps long et bas, la tête levée. ${a.lilac}\u00A0: deux roues et un petit nuage de fumée. ${a.blue}\u00A0: deux yeux sur des tiges et un sourire.`,
    },
    talk: {
      line: "Tout le monde connaît le lieu, sauf un. Tends l'oreille, quelqu'un bluffe.",
      question: "On y reste combien de temps\u00A0?",
      answer: 'Certains\u00A0?\nToute la journée.',
      doubt: "Ça, c'est vrai partout.",
      peek: 'Jeter un œil',
      peekLabel: 'Jeter un œil au lieu secret',
      place: 'Café',
      placeIs: "Le lieu, c'est le café.",
    },
  },
  watchIt: {
    title: (name) => [[name, 'peut-il'], ['repérer', "l'espion\u00A0?"]],
    lede: ['Trois joueurs.', 'Un seul dessin.', "Et l'un d'eux n'a jamais vu le mot."],
    paid: 'Partenariat rémunéré',
    youtube: 'Voir sur YouTube',
    player: 'Lecteur vidéo',
    resume: 'Lire',
    pause: 'Mettre en pause',
    mute: 'Couper le son',
    unmute: 'Activer le son',
    seek: 'Position dans la vidéo',
    full: 'Plein écran',
    exitFull: 'Quitter le plein écran',
    error: "La vidéo n'a pas pu se charger.",
  },
  playWith: {
    crew: '3 à 21 joueurs, chacun sur son téléphone. Tes amis entrent avec un QR code, un lien ou le code du salon.',
    players: 'joueurs',
    strangers: 'Une table de 4 ou 8. Personne ne voit ton nom, seulement ta couleur.',
  },
  vault: {
    title: 'Soigne',
    mark: 'ta\u00A0couverture.',
    line: 'Chapeaux, lunettes, tenues, scènes de victoire. Tout se gagne en jouant. On ne les vend jamais.',
    agent: 'Ton agent. Appuie pour essayer un autre look.',
    wearing: (item) => `Il porte maintenant\u00A0: ${item}`,
    list: 'Quelques objets',
  },
  tongues: {
    line: 'Dix langues. À table, chacun voit le jeu dans la sienne.',
    pause: 'Arrêter le défilement',
    play: 'Relancer le défilement',
  },
  finale: { title: [['Ne crois', 'personne.'], ['Invite', 'tout le monde.']] },
}

export default fr
