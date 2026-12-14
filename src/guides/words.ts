/**
 * The guides' own words (site-guides-1214), written for these pages: none of them is in the game's free drawing packs
 * or in any other pack of ours, so a spy can't look a round's word up here. scripts/guides/check-words.mjs counts them
 * and checks them against the packs.
 *
 * A group's name is also the hint the dealer can give the imposter.
 */
export interface WordGroup {
  hint: string
  words: string[]
}
export interface WordLevel {
  id: 'easy' | 'medium' | 'hard' | 'winter'
  name: string
  groups: WordGroup[]
}

const en: WordLevel[] = [
  {
    id: 'easy',
    name: 'Easy',
    groups: [
      { hint: 'Animals', words: ['dragonfly', 'snail', 'crab', 'ant', 'zebra', 'hamster', 'camel', 'toucan', 'fox', 'hedgehog', 'starfish', 'caterpillar'] },
      { hint: 'Food', words: ['pear', 'tomato', 'peach', 'waffle', 'croissant', 'cotton candy', 'muffin', 'sausage', 'onion', 'cucumber', 'potato', 'broccoli'] },
      { hint: 'At home', words: ['vase', 'towel', 'cup', 'sofa', 'pillow', 'broom', 'trash can', 'balloon', 'teddy bear', 'bathtub', 'rocking chair', 'soap'] },
      { hint: 'Outside', words: ['sun', 'rainbow', 'cloud', 'palm tree', 'flower', 'cactus', 'moon', 'leaf', 'puddle', 'island', 'campfire', 'snowflake'] },
      { hint: 'Things to wear', words: ['sock', 'mitten', 'ring', 'necklace', 'boot', 'scarf', 'dress', 'belt', 'necktie', 'jeans', 'vest', 'bow tie'] },
      { hint: 'On the move', words: ['garbage truck', 'motorcycle', 'tricycle', 'ambulance', 'roller skates', 'fire truck', 'sailboat', 'canoe', 'sled', 'jet ski', 'stroller', 'scooter'] },
    ],
  },
  {
    id: 'medium',
    name: 'Medium',
    groups: [
      { hint: 'Nature', words: ['peacock', 'flamingo', 'lobster', 'scorpion', 'seahorse', 'chameleon', 'beehive', 'porcupine', 'iceberg', 'swan', 'dandelion', 'bird’s nest'] },
      { hint: 'Buildings and places', words: ['water tower', 'phone booth', 'windmill', 'log cabin', 'skyscraper', 'tent', 'barn', 'pyramid', 'fountain', 'doghouse', 'Ferris wheel', 'water slide'] },
      { hint: 'Objects', words: ['anchor', 'binoculars', 'telescope', 'microscope', 'typewriter', 'sewing machine', 'vacuum cleaner', 'washing machine', 'chandelier', 'hourglass', 'toolbox', 'mailbox'] },
      { hint: 'Music and play', words: ['drum', 'violin', 'trumpet', 'piano', 'spinning top', 'yo-yo', 'chessboard', 'dice', 'jigsaw puzzle', 'swing', 'trampoline', 'seesaw'] },
      { hint: 'People', words: ['viking', 'juggler', 'queen', 'clown', 'firefighter', 'cowboy', 'mermaid', 'ballerina', 'magician', 'knight', 'scuba diver', 'king'] },
      { hint: 'In the kitchen', words: ['colander', 'toaster', 'blender', 'whisk', 'lunch box', 'wedding cake', 'rolling pin', 'spatula', 'coconut', 'avocado', 'pretzel', 'cheese grater'] },
    ],
  },
  {
    id: 'hard',
    name: 'Hard',
    groups: [
      { hint: 'Scenes', words: ['traffic jam', 'picnic', 'birthday party', 'thunderstorm', 'garage sale', 'flat tire', 'treasure hunt', 'hide and seek', 'tug of war', 'wedding', 'snowball fight', 'fashion show', 'movie night', 'power outage'] },
      { hint: 'Jobs', words: ['dentist', 'plumber', 'beekeeper', 'lifeguard', 'photographer', 'tightrope walker', 'hairdresser', 'mail carrier', 'gardener', 'detective', 'surgeon', 'orchestra conductor', 'window cleaner', 'ventriloquist'] },
      { hint: 'Machines and gadgets', words: ['satellite dish', 'escalator', 'roller coaster', 'drawbridge', 'lawn mower', 'cuckoo clock', 'vending machine', 'mousetrap', 'metal detector', 'wrecking ball', 'revolving door', 'wheelbarrow', 'cement mixer', 'periscope'] },
      { hint: 'Ideas and feelings', words: ['gravity', 'echo', 'shadow', 'insomnia', 'daydream', 'jet lag', 'sneeze', 'hiccups', 'nightmare', 'déjà vu', 'lost luggage', 'stage fright', 'sunburn', 'brain freeze'] },
    ],
  },
  {
    id: 'winter',
    name: 'Christmas and New Year',
    groups: [
      { hint: 'Christmas and New Year', words: ['snowman', 'snow globe', 'stocking', 'gingerbread house', 'wreath', 'candy cane', 'mistletoe', 'reindeer', 'sleigh', 'elf', 'chimney', 'nutcracker', 'advent calendar', 'ugly sweater', 'hot chocolate', 'carol singers', 'wrapping paper', 'snow shovel', 'icicle', 'fireworks', 'countdown', 'confetti', 'party hat', 'midnight'] },
    ],
  },
]

const ru: WordLevel[] = [
  {
    id: 'easy',
    name: 'Простые',
    groups: [
      { hint: 'Животные', words: ['улитка', 'ёжик', 'краб', 'зебра', 'тукан', 'лиса', 'верблюд', 'снегирь', 'хомяк', 'страус', 'муравей', 'стрекоза'] },
      { hint: 'Еда', words: ['персик', 'помидор', 'груша', 'капуста', 'огурец', 'блины', 'картошка', 'пряник', 'слива', 'вареники', 'кокос', 'бублик'] },
      { hint: 'Дома', words: ['люстра', 'веник', 'подушка', 'тапочки', 'утюг', 'кастрюля', 'торшер', 'стремянка', 'ванна', 'самовар', 'пылесос', 'полотенце'] },
    ],
  },
  {
    id: 'medium',
    name: 'Посложнее',
    groups: [
      { hint: 'На улице', words: ['радуга', 'кактус', 'костёр', 'айсберг', 'фонтан', 'шалаш', 'колодец', 'крепость', 'качели', 'палатка', 'мельница', 'скворечник'] },
      { hint: 'Люди', words: ['викинг', 'жонглёр', 'почтальон', 'клоун', 'пожарный', 'рыцарь', 'русалка', 'балерина', 'фокусник', 'водолаз', 'пчеловод', 'дирижёр'] },
      { hint: 'Места и события', words: ['пикник', 'гроза', 'свадьба', 'игра в снежки', 'показ мод', 'эскалатор', 'очередь в кассу', 'карусель', 'перетягивание каната', 'день рождения', 'американские горки', 'пробка на дороге'] },
    ],
  },
  {
    id: 'winter',
    name: 'Новый год',
    groups: [{ hint: 'Новый год', words: ['снеговик', 'ёлка', 'варежка', 'санки', 'Снегурочка', 'гирлянда', 'бенгальский огонь', 'салют', 'мандарин', 'валенки', 'сосулька', 'снежинка'] }],
  },
]

export const WORDS: Record<'en' | 'ru', WordLevel[]> = { en, ru }
