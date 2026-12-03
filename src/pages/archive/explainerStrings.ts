/**
 * The Archive home's explainer (archive-home-explainer-1202, owner Wed Dec 2 ~11:40): the hue's fifth digit (the Vault
 * effect, the app's lib/unique/vaultEffect), the "point at a digit" hint, the rows' titles, and the short tips beside
 * the page's headings. All ten languages. Every fact is one the app or the site already states: the Vault effects and
 * the origin words are the app's own (localization/translations/uniqueOrigin.ts, feat/unique-origin-1202), the ledger's
 * from /ledger, the codenames' from lib/archive codenameOf (128 per item, a round mark after).
 *
 * {n} in tips.rest: the number of possible hues (10^16), formatted for the reader. tips.codename: the example's codename
 * (site-unique-explain-1203, owner Thu Dec 3): 128 per item by number, a round mark after; two items can share a name.
 */
import type { LangCode } from '../../i18n'

/** The app's ten Vault effects, by digit (lib/unique/vaultEffect VAULT_EFFECTS). */
export const VAULT_EFFECTS = ['halo', 'edge', 'sheen', 'corners', 'seal', 'vignette', 'spotlight', 'deco', 'ticks', 'glint'] as const
export type VaultEffect = (typeof VAULT_EFFECTS)[number]

export type ExplainerStrings = {
  /** Under the example number: how to use it. */
  hint: string
  /** The fifth digit's card. */
  fifth: { n: string; what: string; text: string; tag: string }
  /** The example's line: "Vault effect, if Intercepted: Sheen". */
  fxExample: string
  detailsTitle: string
  fxTitle: string
  fxNote: string
  /** A tip button's name for a screen reader: "More about: {t}". */
  more: string
  /** The app's names: the origin words and the ten effects. */
  intercepted: string
  forged: string
  effects: Record<VaultEffect, string>
  tips: { hue: string; minted: string; numbered: string; ledger: string; rest: string; fifth: string; intercept: string; tradeUp: string; codename: string }
}

const en: ExplainerStrings = {
  hint: 'Point at a digit, or tap it, to see what it decides.',
  fifth: {
    n: '5th digit',
    what: 'Vault effect',
    text: "Only on a Unique pulled straight from an Intercept. It picks one of ten effects, a touch in the Unique's own colour round its card in the Vault and on its page. A Unique made by a Trade Up has none.",
    tag: 'Intercepted only',
  },
  fxExample: 'Vault effect, if Intercepted',
  detailsTitle: 'Digits 3 and 4: its details',
  fxTitle: 'Digit 5: ten Vault effects',
  fxNote: "Intercepted only. Each one is drawn in the Unique's own colour.",
  more: 'More about: {t}',
  intercepted: 'Intercepted',
  forged: 'Forged',
  effects: { halo: 'Halo', edge: 'Edge', sheen: 'Sheen', corners: 'Photo Corners', seal: 'Seal', vignette: 'Vignette', spotlight: 'Spotlight', deco: 'Deco', ticks: 'Ticks', glint: 'Glint' },
  tips: {
    hue: 'The server draws the hue once, when the Unique is minted, and it never changes. The same hue gives the same look on every phone, every computer and this page.',
    minted: 'There are two ways in: an Enigma Intercept, which holds a Unique 0.5% of the time, or a Trade Up of ten Legendary copies. The app marks which one: Intercepted or Forged.',
    numbered: 'Numbers count up from #00001 for each item. Each item has 128 codenames, handed out in a fixed order by number. Copy #00129 starts the list again, with a II after its name.',
    ledger: 'Each line ends with the fingerprint (SHA-256) of the line before it, so changing any old line would break every line after it. Every day at 00:00 UTC the day’s lines are published and stamped into the Bitcoin blockchain. Holders appear only as tags, never by name.',
    rest: 'Sixteen decimals give {n} possible hues for each item, so two copies landing on the same one is practically impossible.',
    fifth: 'The effect takes the first digit the look doesn’t use: the 5th on most items. On an item whose colour already uses the 5th and 6th, it is the 7th.',
    intercept: 'A Unique pulled straight from an Intercept is marked Intercepted, and its 5th digit gives it a Vault effect.',
    tradeUp: 'A Unique made by a Trade Up is marked Forged. It has no Vault effect.',
    codename: 'Every Unique also gets its own codename, made from its number. Names almost never repeat, but now and then two Uniques can share one.',
  },
}

const ru: ExplainerStrings = {
  hint: 'Наведите курсор на цифру или нажмите на неё, чтобы увидеть, за что она отвечает.',
  fifth: {
    n: '5-я цифра',
    what: 'Эффект Тайника',
    text: 'Только у уникального, выпавшего прямо из перехвата. Она выбирает один из десяти эффектов — штрих в собственном цвете предмета вокруг его карточки в Тайнике и на его странице. У уникального из «Улучшения» эффекта нет.',
    tag: 'Только «Перехвачен»',
  },
  fxExample: 'Эффект Тайника, если перехвачен',
  detailsTitle: '3-я и 4-я цифры: детали',
  fxTitle: '5-я цифра: десять эффектов Тайника',
  fxNote: 'Только у перехваченных. Каждый эффект рисуется в собственном цвете предмета.',
  more: 'Подробнее: {t}',
  intercepted: 'Перехвачен',
  forged: 'Выкован',
  effects: { halo: 'Ореол', edge: 'Кант', sheen: 'Блик', corners: 'Уголки', seal: 'Печать', vignette: 'Виньетка', spotlight: 'Прожектор', deco: 'Ар-деко', ticks: 'Засечки', glint: 'Искра' },
  tips: {
    hue: 'Сервер выбирает оттенок один раз, при выпуске, и он больше никогда не меняется. Один и тот же оттенок даёт один и тот же вид на любом телефоне, компьютере и на этой странице.',
    minted: 'Путей всего два: «Энигма», где уникальный выпадает с шансом 0,5 %, или «Улучшение» из десяти легендарных копий. Приложение помечает, какой из них: «Перехвачен» или «Выкован».',
    numbered: 'Номера в каждом предмете идут по порядку с #00001. У каждого предмета 128 кодовых имён, они выдаются по номеру в постоянном порядке. С экземпляра #00129 список начинается заново, с II после имени.',
    ledger: 'Каждая запись заканчивается отпечатком (SHA-256) предыдущей, поэтому изменить любую старую запись незаметно нельзя: сломаются все записи после неё. Каждый день в 00:00 UTC записи за сутки публикуются и заверяются в блокчейне Bitcoin. Владельцы видны только как метки, без имён.',
    rest: 'Шестнадцать знаков после запятой дают {n} возможных оттенков для каждого предмета, так что совпадение двух экземпляров практически невозможно.',
    fifth: 'Эффект берёт первую цифру, которую не использует внешний вид: у большинства предметов это 5-я. Если цвет предмета уже занимает 5-ю и 6-ю, эффект берёт 7-ю.',
    intercept: 'Уникальный, выпавший прямо из перехвата, помечается «Перехвачен», а его 5-я цифра даёт ему эффект Тайника.',
    tradeUp: 'Уникальный из «Улучшения» помечается «Выкован». Эффекта Тайника у него нет.',
    codename: 'Каждый уникальный предмет также получает своё кодовое имя, которое выводится из его номера. Имена почти никогда не повторяются, но изредка у двух уникальных может оказаться одно и то же.',
  },
}

const es: ExplainerStrings = {
  hint: 'Pasa el cursor por un dígito o tócalo para ver qué decide.',
  fifth: {
    n: '5.º dígito',
    what: 'Efecto de la Bóveda',
    text: 'Solo en un Único sacado directamente de una intercepción. Elige uno de diez efectos, un toque en el color propio del Único alrededor de su tarjeta en la Bóveda y en su página. Un Único obtenido por canje no tiene ninguno.',
    tag: 'Solo Interceptado',
  },
  fxExample: 'Efecto de la Bóveda, si es Interceptado',
  detailsTitle: 'Dígitos 3 y 4: sus detalles',
  fxTitle: 'Dígito 5: diez efectos de la Bóveda',
  fxNote: 'Solo Interceptados. Cada uno se dibuja en el color propio del Único.',
  more: 'Más sobre: {t}',
  intercepted: 'Interceptado',
  forged: 'Forjado',
  effects: { halo: 'Halo', edge: 'Borde', sheen: 'Brillo', corners: 'Esquineros', seal: 'Lacre', vignette: 'Viñeta', spotlight: 'Foco', deco: 'Deco', ticks: 'Marcas', glint: 'Chispa' },
  tips: {
    hue: 'El servidor sortea el tono una sola vez, al acuñar el Único, y nunca cambia. El mismo tono da el mismo aspecto en cualquier teléfono, cualquier ordenador y esta página.',
    minted: 'Hay dos caminos: una intercepción Enigma, que trae un Único el 0,5 % de las veces, o un canje de diez copias Legendarias. La app indica cuál: Interceptado o Forjado.',
    numbered: 'Los números de cada objeto suben desde el #00001. Cada objeto tiene 128 nombres en clave, repartidos por número en un orden fijo. La copia #00129 empieza la lista de nuevo, con un II tras su nombre.',
    ledger: 'Cada línea termina con la huella (SHA-256) de la línea anterior, así que cambiar una línea antigua rompería todas las siguientes. Cada día a las 00:00 UTC se publican las líneas del día y se sellan en la cadena de bloques de Bitcoin. Los poseedores aparecen solo como etiquetas, nunca por su nombre.',
    rest: 'Dieciséis decimales dan {n} tonos posibles para cada objeto, así que es prácticamente imposible que dos copias caigan en el mismo.',
    fifth: 'El efecto toma el primer dígito que el aspecto no usa: el 5.º en la mayoría de objetos. En un objeto cuyo color ya usa el 5.º y el 6.º, es el 7.º.',
    intercept: 'Un Único sacado directamente de una intercepción se marca como Interceptado, y su 5.º dígito le da un efecto de la Bóveda.',
    tradeUp: 'Un Único obtenido por canje se marca como Forjado. No tiene efecto de la Bóveda.',
    codename: 'Cada Único también recibe su propio nombre en clave, que sale de su número. Los nombres casi nunca se repiten, pero de vez en cuando dos Únicos pueden compartir uno.',
  },
}

const ptBR: ExplainerStrings = {
  hint: 'Passe o cursor sobre um dígito, ou toque nele, para ver o que ele decide.',
  fifth: {
    n: '5º dígito',
    what: 'Efeito do Cofre',
    text: 'Só em um Único tirado direto de uma interceptação. Ele escolhe um entre dez efeitos, um toque na cor do próprio Único em volta do card dele no Cofre e na página dele. Um Único obtido por fusão não tem nenhum.',
    tag: 'Só Interceptado',
  },
  fxExample: 'Efeito do Cofre, se for Interceptado',
  detailsTitle: 'Dígitos 3 e 4: os detalhes',
  fxTitle: 'Dígito 5: dez efeitos do Cofre',
  fxNote: 'Só Interceptados. Cada um é desenhado na cor do próprio Único.',
  more: 'Mais sobre: {t}',
  intercepted: 'Interceptado',
  forged: 'Forjado',
  effects: { halo: 'Halo', edge: 'Borda', sheen: 'Lustro', corners: 'Cantoneiras', seal: 'Lacre', vignette: 'Vinheta', spotlight: 'Holofote', deco: 'Deco', ticks: 'Marcas', glint: 'Lampejo' },
  tips: {
    hue: 'O servidor sorteia o tom uma única vez, quando o Único é cunhado, e ele nunca muda. O mesmo tom dá o mesmo visual em qualquer celular, qualquer computador e nesta página.',
    minted: 'São dois caminhos: uma Interceptação Enigma, que traz um Único 0,5% das vezes, ou uma fusão de dez cópias Lendárias. O app mostra qual: Interceptado ou Forjado.',
    numbered: 'Os números de cada item sobem a partir do #00001. Cada item tem 128 codinomes, distribuídos pelo número numa ordem fixa. A cópia #00129 recomeça a lista, com um II depois do nome.',
    ledger: 'Cada linha termina com a impressão digital (SHA-256) da linha anterior, então mudar qualquer linha antiga quebraria todas as seguintes. Todo dia às 00:00 UTC as linhas do dia são publicadas e registradas na blockchain do Bitcoin. Os donos aparecem só como etiquetas, nunca pelo nome.',
    rest: 'Dezesseis casas decimais dão {n} tons possíveis para cada item, então é praticamente impossível duas cópias caírem no mesmo.',
    fifth: 'O efeito usa o primeiro dígito que o visual não usa: o 5º na maioria dos itens. Num item cuja cor já usa o 5º e o 6º, é o 7º.',
    intercept: 'Um Único tirado direto de uma interceptação é marcado como Interceptado, e o 5º dígito dá a ele um efeito do Cofre.',
    tradeUp: 'Um Único obtido por fusão é marcado como Forjado. Ele não tem efeito do Cofre.',
    codename: 'Cada Único também ganha um codinome próprio, tirado do seu número. Os nomes quase nunca se repetem, mas de vez em quando dois Únicos podem ter o mesmo.',
  },
}

const fr: ExplainerStrings = {
  hint: 'Survole un chiffre, ou touche-le, pour voir ce qu’il décide.',
  fifth: {
    n: '5e chiffre',
    what: 'Effet du Coffre',
    text: 'Seulement sur un Unique tiré directement d’une interception. Il choisit un effet parmi dix, une touche dans la couleur propre de l’Unique autour de sa carte dans le Coffre et sur sa page. Un Unique obtenu par fusion n’en a pas.',
    tag: 'Intercepté seulement',
  },
  fxExample: 'Effet du Coffre, s’il est Intercepté',
  detailsTitle: '3e et 4e chiffres : ses détails',
  fxTitle: '5e chiffre : dix effets du Coffre',
  fxNote: 'Interceptés seulement. Chacun est dessiné dans la couleur propre de l’Unique.',
  more: 'En savoir plus : {t}',
  intercepted: 'Intercepté',
  forged: 'Forgé',
  effects: { halo: 'Halo', edge: 'Liseré', sheen: 'Reflet', corners: 'Coins photo', seal: 'Sceau', vignette: 'Vignette', spotlight: 'Projecteur', deco: 'Déco', ticks: 'Repères', glint: 'Étincelle' },
  tips: {
    hue: 'Le serveur tire la teinte une seule fois, quand l’Unique est frappé, et elle ne change jamais. La même teinte donne le même look sur chaque téléphone, chaque ordinateur et cette page.',
    minted: 'Il y a deux voies : une interception Enigma, qui contient un Unique 0,5 % du temps, ou une fusion de dix exemplaires Légendaires. L’appli indique laquelle : Intercepté ou Forgé.',
    numbered: 'Les numéros de chaque objet partent de #00001. Chaque objet a 128 noms de code, attribués par numéro dans un ordre fixe. L’exemplaire #00129 reprend la liste, avec un II après son nom.',
    ledger: 'Chaque ligne se termine par l’empreinte (SHA-256) de la ligne précédente : modifier une ancienne ligne casserait toutes les suivantes. Chaque jour à 00:00 UTC, les lignes du jour sont publiées et horodatées dans la blockchain Bitcoin. Les détenteurs n’apparaissent que sous forme d’étiquettes, jamais par leur nom.',
    rest: 'Seize décimales donnent {n} teintes possibles pour chaque objet : que deux exemplaires tombent sur la même est pratiquement impossible.',
    fifth: 'L’effet prend le premier chiffre que le look n’utilise pas : le 5e sur la plupart des objets. Sur un objet dont la couleur utilise déjà le 5e et le 6e, c’est le 7e.',
    intercept: 'Un Unique tiré directement d’une interception est marqué Intercepté, et son 5e chiffre lui donne un effet du Coffre.',
    tradeUp: 'Un Unique obtenu par fusion est marqué Forgé. Il n’a pas d’effet du Coffre.',
    codename: 'Chaque Unique reçoit aussi son propre nom de code, tiré de son numéro. Les noms ne se répètent presque jamais, mais il arrive que deux Uniques partagent le même.',
  },
}

const zh: ExplainerStrings = {
  hint: '把指针移到某一位数字上或点一下，看看它决定什么。',
  fifth: {
    n: '第 5 位',
    what: '宝库特效',
    text: '只有直接从密函中开出的唯一物品才有。它从十种特效中选出一种：在宝库里的卡片和物品页面周围，以这件唯一物品自己的颜色添上一抹点缀。合成升级得到的唯一物品没有特效。',
    tag: '仅限截获',
  },
  fxExample: '宝库特效（若为截获）',
  detailsTitle: '第 3、4 位：细节',
  fxTitle: '第 5 位：十种宝库特效',
  fxNote: '仅限截获。每种特效都以这件唯一物品自己的颜色绘制。',
  more: '了解更多：{t}',
  intercepted: '截获',
  forged: '锻造',
  effects: { halo: '光晕', edge: '描边', sheen: '光泽', corners: '包角', seal: '火漆印', vignette: '暗角', spotlight: '聚光灯', deco: '装饰艺术', ticks: '刻度', glint: '星芒' },
  tips: {
    hue: '色相在唯一物品铸造时由服务器抽取一次，此后永不改变。同一个色相在任何手机、任何电脑和这个页面上都呈现同样的外观。',
    minted: '只有两种途径：恩尼格玛密函（有 0.5% 的几率开出唯一物品），或用十件传说副本合成升级。应用会标明是哪一种：截获或锻造。',
    numbered: '每件物品的编号从 #00001 开始依次递增。每件物品有 128 个代号，按编号以固定顺序分配。第 #00129 份从头开始，名字后加上 II。',
    ledger: '每一行末尾都带有上一行的指纹（SHA-256），因此改动任何一行旧记录，都会让其后的每一行对不上。每天 UTC 00:00，当天的记录会被公开，并在比特币区块链上加盖时间戳。持有者只以标签出现，从不显示名字。',
    rest: '十六位小数让每件物品有 {n} 种可能的色相，两份副本落在同一个色相上几乎不可能。',
    fifth: '特效取外观没有用到的第一位数字：大多数物品是第 5 位。若物品的颜色已经用到第 5、6 位，则取第 7 位。',
    intercept: '直接从密函中开出的唯一物品标为“截获”，它的第 5 位数字赋予它一种宝库特效。',
    tradeUp: '合成升级得到的唯一物品标为“锻造”，没有宝库特效。',
    codename: '每件唯一物品还会有一个自己的代号，由它的编号生成。代号几乎不会重复，但偶尔也会有两件唯一物品同名。',
  },
}

const hi: ExplainerStrings = {
  hint: 'किसी अंक पर पॉइंटर ले जाएँ या उसे टैप करें, और देखें कि वह क्या तय करता है।',
  fifth: {
    n: 'पाँचवाँ अंक',
    what: 'तिजोरी इफ़ेक्ट',
    text: 'सिर्फ़ उस अद्वितीय आइटम पर जो सीधे किसी इंटरसेप्ट से निकला हो। यह दस इफ़ेक्ट में से एक चुनता है: तिजोरी में उसके कार्ड और उसके पेज के चारों ओर, उसी के रंग में एक खास स्पर्श। ट्रेड-अप से बने अद्वितीय आइटम पर कोई इफ़ेक्ट नहीं होता।',
    tag: 'सिर्फ़ इंटरसेप्टेड',
  },
  fxExample: 'तिजोरी इफ़ेक्ट, अगर इंटरसेप्टेड हो',
  detailsTitle: 'तीसरा और चौथा अंक: बारीकियाँ',
  fxTitle: 'पाँचवाँ अंक: दस तिजोरी इफ़ेक्ट',
  fxNote: 'सिर्फ़ इंटरसेप्टेड। हर इफ़ेक्ट अद्वितीय आइटम के अपने रंग में बनता है।',
  more: 'और जानें: {t}',
  intercepted: 'इंटरसेप्टेड',
  forged: 'गढ़ा हुआ',
  effects: { halo: 'आभा', edge: 'किनारा', sheen: 'झिलमिल', corners: 'फ़ोटो कोने', seal: 'मुहर', vignette: 'विनेट', spotlight: 'स्पॉटलाइट', deco: 'डेको', ticks: 'निशान', glint: 'चिंगारी' },
  tips: {
    hue: 'अद्वितीय आइटम मिंट होते समय सर्वर रंगत एक ही बार निकालता है, और वह कभी नहीं बदलती। एक ही रंगत हर फ़ोन, हर कंप्यूटर और इस पेज पर एक जैसा रूप देती है।',
    minted: 'रास्ते दो ही हैं: एनिग्मा इंटरसेप्ट, जिसमें 0.5% बार एक अद्वितीय आइटम होता है, या दस लेजेंडरी कॉपियों का ट्रेड-अप। ऐप बताता है कि कौन-सा: इंटरसेप्टेड या गढ़ा हुआ।',
    numbered: 'हर आइटम के नंबर #00001 से आगे बढ़ते हैं। हर आइटम के 128 कोडनेम हैं, जो नंबर के हिसाब से एक तय क्रम में मिलते हैं। कॉपी #00129 से सूची फिर से शुरू होती है, नाम के बाद II के साथ।',
    ledger: 'हर लाइन के अंत में पिछली लाइन का फ़िंगरप्रिंट (SHA-256) होता है, इसलिए कोई भी पुरानी लाइन बदलने से उसके बाद की हर लाइन टूट जाएगी। हर दिन 00:00 UTC पर उस दिन की लाइनें प्रकाशित होती हैं और बिटकॉइन ब्लॉकचेन में दर्ज की जाती हैं। मालिक सिर्फ़ टैग के रूप में दिखते हैं, नाम से कभी नहीं।',
    rest: 'दशमलव के बाद सोलह अंक हर आइटम के लिए {n} संभावित रंगतें देते हैं, इसलिए दो कॉपियों का एक ही रंगत पर आना लगभग असंभव है।',
    fifth: 'इफ़ेक्ट वह पहला अंक लेता है जिसे रूप इस्तेमाल नहीं करता: ज़्यादातर आइटम पर पाँचवाँ। जिस आइटम का रंग पहले से पाँचवाँ और छठा अंक लेता है, उस पर सातवाँ।',
    intercept: 'सीधे इंटरसेप्ट से निकले अद्वितीय आइटम पर इंटरसेप्टेड लिखा होता है, और उसका पाँचवाँ अंक उसे तिजोरी इफ़ेक्ट देता है।',
    tradeUp: 'ट्रेड-अप से बने अद्वितीय आइटम पर गढ़ा हुआ लिखा होता है। उस पर तिजोरी इफ़ेक्ट नहीं होता।',
    codename: 'हर अद्वितीय आइटम को उसके नंबर से बना अपना एक कोडनेम भी मिलता है। नाम लगभग कभी नहीं दोहराए जाते, पर कभी-कभार दो अद्वितीय आइटम का नाम एक हो सकता है।',
  },
}

const ar: ExplainerStrings = {
  hint: 'مرّروا المؤشر على رقم أو انقروا عليه لتروا ما يحدده.',
  fifth: {
    n: 'الرقم الخامس',
    what: 'تأثير الخزنة',
    text: 'للقطعة الفريدة المسحوبة مباشرة من ملف فقط. يختار تأثيرًا من عشرة: لمسة بلون القطعة نفسها حول بطاقتها في الخزنة وفي صفحتها. أما القطعة الفريدة الناتجة عن مقايضة فلا تأثير لها.',
    tag: 'المُعترَضة فقط',
  },
  fxExample: 'تأثير الخزنة، إن كانت مُعترَضة',
  detailsTitle: 'الرقمان الثالث والرابع: تفاصيلها',
  fxTitle: 'الرقم الخامس: عشرة تأثيرات للخزنة',
  fxNote: 'للمُعترَضة فقط. يُرسم كل تأثير بلون القطعة الفريدة نفسها.',
  more: 'المزيد عن: {t}',
  intercepted: 'مُعترَض',
  forged: 'مُصاغ',
  effects: { halo: 'هالة', edge: 'حافة', sheen: 'لمعان', corners: 'زوايا الصور', seal: 'ختم', vignette: 'تظليل', spotlight: 'بقعة ضوء', deco: 'آرت ديكو', ticks: 'علامات', glint: 'شرارة' },
  tips: {
    hue: 'يسحب الخادم درجة اللون مرة واحدة عند صكّ القطعة الفريدة، ولا تتغير أبدًا. تعطي درجة اللون نفسها المظهر نفسه على كل هاتف وكل حاسوب وفي هذه الصفحة.',
    minted: 'هناك طريقان فقط: ملف «إنيغما» يحوي قطعة فريدة في 0.5% من المرات، أو مقايضة عشر نسخ أسطورية. ويبيّن التطبيق أيّهما: مُعترَض أو مُصاغ.',
    numbered: 'تتصاعد أرقام كل عنصر بدءًا من ‎#00001. لكل عنصر 128 اسمًا رمزيًا تُوزَّع حسب الرقم بترتيب ثابت. ومع النسخة ‎#00129 تبدأ القائمة من جديد، مع II بعد الاسم.',
    ledger: 'ينتهي كل سطر ببصمة (SHA-256) السطر الذي قبله، لذا فإن تغيير أي سطر قديم يُفسد كل ما بعده. وفي الساعة 00:00 بالتوقيت العالمي من كل يوم تُنشر أسطر اليوم وتُختم في سلسلة كتل Bitcoin. ولا يظهر المالكون إلا كوسوم، لا بأسمائهم أبدًا.',
    rest: 'تعطي الخانات العشرية الست عشرة {n} درجة لون ممكنة لكل عنصر، فيكاد يستحيل أن تقع نسختان على الدرجة نفسها.',
    fifth: 'يأخذ التأثير أول رقم لا يستخدمه المظهر: الخامس في معظم العناصر. أما العنصر الذي يستخدم لونه الخامس والسادس أصلًا، فيأخذ السابع.',
    intercept: 'القطعة الفريدة المسحوبة مباشرة من ملف تُوسم بـ«مُعترَض»، ويمنحها رقمها الخامس تأثيرًا للخزنة.',
    tradeUp: 'القطعة الفريدة الناتجة عن مقايضة تُوسم بـ«مُصاغ»، ولا تأثير خزنة لها.',
    codename: 'تحصل كل قطعة فريدة أيضًا على اسم رمزي خاص بها يُشتق من رقمها. نادرًا ما تتكرر الأسماء، لكن قد تحمل قطعتان فريدتان الاسم نفسه أحيانًا.',
  },
}

const bn: ExplainerStrings = {
  hint: 'কোনো অঙ্কের ওপর পয়েন্টার রাখুন বা ট্যাপ করুন, দেখুন সেটি কী ঠিক করে।',
  fifth: {
    n: 'পঞ্চম অঙ্ক',
    what: 'ভল্ট ইফেক্ট',
    text: 'শুধু সেই অনন্যে, যা সরাসরি কোনো ইন্টারসেপ্ট থেকে পাওয়া। এটি দশটি ইফেক্টের একটি বেছে নেয়: ভল্টে এর কার্ড আর এর পেজের চারপাশে, এর নিজের রঙে একটি বিশেষ ছোঁয়া। ট্রেড-আপে পাওয়া অনন্যে কোনো ইফেক্ট থাকে না।',
    tag: 'শুধু ইন্টারসেপ্টেড',
  },
  fxExample: 'ভল্ট ইফেক্ট, যদি ইন্টারসেপ্টেড হয়',
  detailsTitle: 'তৃতীয় ও চতুর্থ অঙ্ক: খুঁটিনাটি',
  fxTitle: 'পঞ্চম অঙ্ক: দশটি ভল্ট ইফেক্ট',
  fxNote: 'শুধু ইন্টারসেপ্টেড। প্রতিটি ইফেক্ট অনন্যটির নিজের রঙে আঁকা হয়।',
  more: 'আরও জানুন: {t}',
  intercepted: 'ইন্টারসেপ্টেড',
  forged: 'গড়া',
  effects: { halo: 'আভা', edge: 'কিনারা', sheen: 'দ্যুতি', corners: 'ফটো কোণ', seal: 'সিলমোহর', vignette: 'ভিনিয়েট', spotlight: 'স্পটলাইট', deco: 'ডেকো', ticks: 'দাগ', glint: 'ফুলকি' },
  tips: {
    hue: 'অনন্য মিন্ট হওয়ার সময় সার্ভার একবারই এর রং বেছে নেয়, আর তা কখনো বদলায় না। একই রং প্রতিটি ফোন, প্রতিটি কম্পিউটার আর এই পেজে একই চেহারা দেয়।',
    minted: 'পথ মাত্র দুটি: এনিগমা ইন্টারসেপ্ট, যাতে 0.5% ক্ষেত্রে একটি অনন্য থাকে, অথবা দশটি লেজেন্ডারি কপির ট্রেড-আপ। অ্যাপ জানিয়ে দেয় কোনটি: ইন্টারসেপ্টেড না গড়া।',
    numbered: 'প্রতিটি আইটেমের নম্বর #00001 থেকে বাড়তে থাকে। প্রতিটি আইটেমের 128টি কোডনেম আছে, নম্বর অনুযায়ী একটি নির্দিষ্ট ক্রমে দেওয়া হয়। কপি #00129 থেকে তালিকা আবার শুরু হয়, নামের পরে II সহ।',
    ledger: 'প্রতিটি লাইনের শেষে আগের লাইনের ফিঙ্গারপ্রিন্ট (SHA-256) থাকে, তাই কোনো পুরোনো লাইন বদলালে তার পরের সব লাইন ভেঙে যাবে। প্রতিদিন 00:00 UTC-তে সেদিনের লাইনগুলো প্রকাশ করা হয় আর বিটকয়েন ব্লকচেইনে স্ট্যাম্প করা হয়। মালিকরা শুধু ট্যাগ হিসেবে দেখা যান, কখনো নামে নয়।',
    rest: 'দশমিকের পরে ষোলো ঘর প্রতিটি আইটেমের জন্য {n}টি সম্ভাব্য রং দেয়, তাই দুটি কপির একই রঙে পড়া প্রায় অসম্ভব।',
    fifth: 'ইফেক্ট সেই প্রথম অঙ্কটি নেয় যা চেহারায় ব্যবহার হয় না: বেশিরভাগ আইটেমে পঞ্চম। যে আইটেমের রং আগেই পঞ্চম ও ষষ্ঠ অঙ্ক নেয়, তাতে সপ্তম।',
    intercept: 'সরাসরি ইন্টারসেপ্ট থেকে পাওয়া অনন্যে ইন্টারসেপ্টেড লেখা থাকে, আর এর পঞ্চম অঙ্ক এটিকে একটি ভল্ট ইফেক্ট দেয়।',
    tradeUp: 'ট্রেড-আপে পাওয়া অনন্যে গড়া লেখা থাকে। এতে কোনো ভল্ট ইফেক্ট নেই।',
    codename: 'প্রতিটি অনন্য তার নম্বর থেকে তৈরি নিজের একটি কোডনেমও পায়। নাম প্রায় কখনো একই হয় না, তবে মাঝে মাঝে দুটি অনন্যের একই নাম হতে পারে।',
  },
}

const id: ExplainerStrings = {
  hint: 'Arahkan kursor ke sebuah digit, atau ketuk, untuk melihat apa yang ditentukannya.',
  fifth: {
    n: 'Digit ke-5',
    what: 'Efek Brankas',
    text: 'Hanya pada Unik yang didapat langsung dari sadapan. Digit ini memilih satu dari sepuluh efek, sentuhan dalam warna Unik itu sendiri di sekeliling kartunya di Brankas dan di halamannya. Unik hasil tukar tambah tidak punya efek.',
    tag: 'Hanya Disadap',
  },
  fxExample: 'Efek Brankas, jika Disadap',
  detailsTitle: 'Digit ke-3 dan ke-4: detailnya',
  fxTitle: 'Digit ke-5: sepuluh Efek Brankas',
  fxNote: 'Hanya yang Disadap. Setiap efek digambar dalam warna Unik itu sendiri.',
  more: 'Selengkapnya: {t}',
  intercepted: 'Disadap',
  forged: 'Ditempa',
  effects: { halo: 'Halo', edge: 'Tepi', sheen: 'Pendar', corners: 'Sudut Foto', seal: 'Segel', vignette: 'Vinyet', spotlight: 'Sorot', deco: 'Deko', ticks: 'Tanda', glint: 'Kerlip' },
  tips: {
    hue: 'Server mengundi rona sekali saja, saat Unik dicetak, dan rona itu tidak pernah berubah. Rona yang sama memberi tampilan yang sama di setiap ponsel, setiap komputer, dan halaman ini.',
    minted: 'Hanya ada dua jalan: sadapan Enigma, yang berisi Unik dengan peluang 0,5%, atau tukar tambah sepuluh salinan Legendaris. Aplikasi menandai yang mana: Disadap atau Ditempa.',
    numbered: 'Nomor setiap item naik mulai dari #00001. Setiap item punya 128 nama sandi, dibagikan menurut nomor dalam urutan tetap. Salinan #00129 memulai daftar lagi, dengan II di belakang namanya.',
    ledger: 'Setiap baris diakhiri sidik (SHA-256) baris sebelumnya, jadi mengubah baris lama mana pun akan merusak semua baris sesudahnya. Setiap hari pukul 00:00 UTC, baris hari itu diterbitkan dan dicap di blockchain Bitcoin. Pemilik hanya tampil sebagai tag, tidak pernah dengan nama.',
    rest: 'Enam belas desimal memberi {n} kemungkinan rona untuk setiap item, jadi dua salinan jatuh di rona yang sama praktis mustahil.',
    fifth: 'Efek memakai digit pertama yang tidak dipakai tampilan: digit ke-5 pada kebanyakan item. Pada item yang warnanya sudah memakai digit ke-5 dan ke-6, efek memakai digit ke-7.',
    intercept: 'Unik yang didapat langsung dari sadapan ditandai Disadap, dan digit ke-5-nya memberinya Efek Brankas.',
    tradeUp: 'Unik hasil tukar tambah ditandai Ditempa. Unik itu tidak punya Efek Brankas.',
    codename: 'Setiap Unik juga mendapat nama sandinya sendiri, yang dibuat dari nomornya. Nama hampir tidak pernah sama, tetapi sesekali dua Unik bisa berbagi satu nama.',
  },
}

const ALL: Record<LangCode, ExplainerStrings> = { en, ru, es, 'pt-BR': ptBR, fr, 'zh-Hans': zh, hi, ar, bn, id }

export const explainerStrings = (lang: LangCode): ExplainerStrings => ALL[lang] ?? en
