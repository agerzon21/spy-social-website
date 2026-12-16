import type { HomeStrings } from '../homeStrings'

/** "Farol" -> "o farol", for a sentence. */
const the = (place: string) => `${place === 'Padaria' || place === 'Estação de esqui' ? 'a' : 'o'} ${place.toLowerCase()}`

const ptBR: HomeStrings = {
  hero: {
    what: 'O jogo de festa em que um dos seus amigos é o espião.',
    how: 'Todos veem o mesmo segredo, menos um. Façam perguntas ou desenhem pistas. Depois, votem.',
    facts: ['De 3 a 21 jogadores', 'Grátis', 'Sem anúncios'],
    hint: 'Um deles é o espião. Toque para acusar.',
  },
  dealtIn: {
    title: 'Vire sua carta',
    mark: '.',
    lede: 'Todos recebem o mesmo segredo. Menos o espião.',
    beats: ['Receba uma carta.', 'Faça perguntas. Ou desenhe, no Spy Sketch.', 'Pegue o espião antes que ele acerte o segredo.'],
    card: {
      tap: 'Toque para ver',
      spyTitle: 'Você é o espião',
      spyLine: 'Descubra onde eles estão antes que descubram você.',
      localPill: 'Você é local',
      localFoot: 'Há 1 espião entre vocês',
      secretPill: 'O segredo',
    },
    local: { title: 'Quem é o espião?', task: 'Sua carta diz {place}. Um deles não faz ideia.', hint: 'Toque em quem está blefando.', accuse: 'Espião?', spy: 'Espião' },
    spy: { title: 'Onde eles estão?', task: 'Todos sabem o lugar. Só você não.' },
    questions: ['O que você trouxe?', 'O que dá para ouvir?', 'Como você vai embora?'],
    places: {
      submarine: {
        name: 'Submarino',
        about: 'Um barco silencioso, bem no fundo do mar.',
        local: ['Quase nada. Até a cama aqui é dividida.', 'Um zumbido constante. E um bipe de vez em quando.', 'Pela escotilha, mas só quando a gente subir.'],
        spy: ['Óculos de sol. Lá fora é muito claro.', 'Vento, principalmente. E gaivotas.', 'Pela mesma porta. Ela está sempre aberta.'],
      },
      lighthouse: {
        name: 'Farol',
        about: 'Uma torre alta com uma luz que guia os navios à noite.',
        local: ['Casaco grosso e muitos livros. Visita é raridade.', 'Ondas. A noite toda, toda noite.', 'Desço um monte de escadas e espero o barco.'],
        spy: ['Meu ingresso. Conferem na entrada.', 'Gente rindo na mesa ao lado.', 'É só seguir a multidão.'],
      },
      theater: {
        name: 'Teatro',
        about: 'Um palco, uma cortina vermelha e poltronas no escuro.',
        local: ['Nada que toque. O pessoal fica uma fera.', 'Alguém abrindo uma bala bem, bem devagar.', 'Quando as luzes acendem, junto com todo mundo.'],
        spy: ['Botas e um par de meias extra.', 'Um motor. Depois de um tempo, você nem nota.', 'De barco, se o tempo deixar.'],
      },
      skiLodge: {
        name: 'Estação de esqui',
        about: 'Uma cabana quentinha ao lado das pistas, com a lareira acesa.',
        local: ['Dois pares de luvas. Um está sempre molhado.', 'A lenha estalando e botas pesadas chegando.', 'Ladeira abaixo e rápido, se as pernas deixarem.'],
        spy: ['Meu melhor terno. Aqui todo mundo se arruma.', 'Nada. É proibido conversar.', 'Subindo a escada, um de cada vez.'],
      },
      bakery: {
        name: 'Padaria',
        about: 'Fornos acesos antes do amanhecer e pão na vitrine.',
        local: ['Nada. Mas sempre saio de mãos cheias.', 'Um timer apita e todo mundo sai correndo.', 'Com um saco de papel quentinho.'],
        spy: ['Uma lanterna. Mal dá para enxergar aqui.', 'Aplausos, se der tudo certo.', 'Devagar. O caminho está congelado.'],
      },
    },
    verdict: {
      localWin: { stamp: 'Espião flagrado', line: 'Os outros dois sabiam o lugar o tempo todo.' },
      localLose: { stamp: 'O espião escapou', line: (agent) => `O ${agent} estava falando a verdade.` },
      spyWin: { stamp: 'O espião venceu', line: 'Diga o segredo e a rodada é sua.' },
      spyLose: { stamp: 'Caiu o disfarce', line: 'Um chute errado e todos sabem que é você.' },
      itWasAgent: (agent) => `Era o ${agent}`,
      itWasPlace: (place) => `Era ${the(place)}`,
    },
    again: 'Nova rodada',
    aria: {
      cardDown: 'Sua carta, virada para baixo. Revelar',
      cardUp: (what) => `Sua carta: ${what}`,
      youAreSpy: 'Você é o espião. Você não sabe o lugar.',
      youAreLocal: (place) => `Você é local. O lugar é ${the(place)}.`,
    },
  },
  twoGames: {
    title: 'Dois jogos,',
    mark: 'um mentiroso.',
    sketch: {
      line: 'Quatro pessoas desenharam isto. Uma delas não sabia o que era.',
      ask: 'Qual deles é o espião?',
      word: 'Caracol',
      right: 'Flagrado!',
      wrong: (agent) => `O ${agent} é inocente.`,
      truth: (spy) => `Era um caracol. O ${spy} botou rodas nele.`,
      spy: 'Espião',
      again: 'Desenhar de novo',
      alt: (a) => `Um desenho feito por quatro jogadores. ${a.coral}: uma espiral grande. ${a.teal}: um corpo comprido e baixo, de cabeça erguida. ${a.lilac}: duas rodas e uma nuvenzinha de fumaça. ${a.blue}: dois olhos em hastes e um sorriso.`,
    },
    talk: {
      line: 'Todo mundo sabe o lugar, menos um. Escute bem: alguém está blefando.',
      question: 'Quanto tempo o pessoal costuma ficar?',
      answer: 'Alguns?\nO dia todo.',
      doubt: 'Isso serve para qualquer lugar.',
      peek: 'Dê uma espiada',
      peekLabel: 'Espiar o lugar secreto',
      place: 'Cafeteria',
      placeIs: 'O lugar é a cafeteria.',
    },
  },
  watchIt: {
    title: (name) => [['Será que', name], ['descobre', 'o espião?']],
    lede: ['Três jogadores.', 'Um desenho.', 'E um deles nunca viu a palavra.'],
    paid: 'Parceria paga',
    youtube: 'Assistir no YouTube',
    player: 'Player de vídeo',
    resume: 'Reproduzir',
    pause: 'Pausar',
    mute: 'Desativar o som',
    unmute: 'Ativar o som',
    seek: 'Posição no vídeo',
    full: 'Tela cheia',
    exitFull: 'Sair da tela cheia',
    error: 'O vídeo não carregou.',
  },
  playWith: {
    crew: 'De 3 a 21 jogadores, cada um no próprio celular. Os amigos entram com um QR, um link ou o código da sala.',
    players: 'jogadores',
    strangers: 'Uma mesa de 4 ou 8. Ninguém vê seu nome, só sua cor.',
  },
  vault: {
    title: 'Vista',
    mark: 'o\u00A0personagem.',
    line: 'Chapéus, óculos, roupas, cenas de vitória. Você ganha tudo jogando. Nunca vendemos nada disso.',
    agent: 'Seu agente. Toque para experimentar outro visual.',
    wearing: (item) => `Agora usando: ${item}`,
    list: 'Alguns dos itens',
  },
  tongues: {
    line: 'Dez idiomas. Na mesa, cada um vê o jogo no seu.',
    pause: 'Parar os nomes',
    play: 'Mover os nomes de novo',
  },
  finale: { title: [['Desconfie', 'de todos.'], ['Convide', 'todo mundo.']] },
}

export default ptBR
