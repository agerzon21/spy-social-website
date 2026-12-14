import GuidePage, { Jump } from '../../components/guides/GuidePage'
import WordDealer from '../../components/guides/WordDealer'
import s from '../../components/guides/guides.module.css'
import SiteLink from '../../components/SiteLink'
import ActionLink from '../../components/ui/ActionLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import { useLang } from '../../i18n'

/** The pages of the printable, each a link to the PDF. */
const Sheets = ({ name, alts }: { name: string; alts: string[] }) => (
  <a href={`/print/${name}.pdf`} className={s.sheets}>
    {alts.map((alt, i) => (
      <img key={alt} className={s.paper} src={`/images/guides/${name}-${i + 1}.jpg`} alt={alt} width={660} height={854} loading="lazy" decoding="async" />
    ))}
  </a>
)

const English = () => (
  <GuidePage
    guide="paper"
    title="The imposter drawing game, on paper"
    lede="Everybody draws the same secret word on one sheet. One of you never saw the word and has to fake it. Then you point at the person you don’t believe."
    facts={[
      ['Players', '4 to 10. Three works if a phone deals the word'],
      ['You need', 'One sheet of paper per round and a pen each, in different colors if you have them'],
      ['Time', 'About 5 minutes a round'],
    ]}
    next={
      <>
        <ActionLink href="/print/imposter-drawing-game.pdf">Get the free PDF</ActionLink>
        <p className={s.nextNote}>3 pages: rules, words with slips to cut out, and a drawing sheet. No sign-up.</p>
      </>
    }
  >
    <DisplayHeading size={3} id="how">How to play</DisplayHeading>
    <ol>
      <li><b>Choose a host for this round.</b> The host runs the round and does not draw.</li>
      <li>The host takes one slip per player and writes the same word on all of them, <b>except one. That slip says IMPOSTER.</b></li>
      <li>Fold, shuffle, hand out. Read yours and show nobody.</li>
      <li>One sheet goes around the table. On your turn, <b>add one small part in your own color.</b> Go around twice, without talking about the word.</li>
      <li>The host counts to three. Everybody <b>points at the person they think is the imposter.</b></li>
      <li>The person with the most fingers opens their slip. If it is the imposter, the imposter gets <b>one guess at the word.</b></li>
    </ol>
    <figure className={s.figure}>
      <img className={s.paper} src="/images/guides/lighthouse.svg" alt="A drawing in four colors: green waves, a blue fish, an orange tower and a pink lamp with beams of light" width={420} height={420} />
      <figcaption className={s.caption}>The word was lighthouse. Blue had only seen the waves, so blue drew a fish.</figcaption>
    </figure>

    <DisplayHeading size={3} id="wins">Who wins</DisplayHeading>
    <ul>
      <li><b>The group,</b> if it finds the imposter and the imposter’s guess is wrong.</li>
      <li><b>The imposter,</b> if the group points at somebody else, if there is a tie, or if the guess is right.</li>
    </ul>

    <DisplayHeading size={3} id="tips">How to be good at it</DisplayHeading>
    <ul>
      <li><b>You know the word:</b> draw the tail, not the whole cat. If your part is too clear, the imposter can guess the word.</li>
      <li><b>You are the imposter:</b> look at what is on the paper and add something that could belong to it. A confident line looks more honest than a careful one.</li>
      <li><b>You go first:</b> start at the edge. A wave, a wheel or a bit of roof says a lot to the others and little to the imposter.</li>
    </ul>

    <DisplayHeading size={3} id="deal">Nobody wants to be the host?</DisplayHeading>
    <p>Then let one phone hand out the word. Everybody plays, and it works with three people too.</p>
    <WordDealer lang="en" />
    <p>The words come from our <SiteLink to="/imposter-game-words">list of 200 imposter game words</SiteLink>.</p>

    <DisplayHeading size={3} id="print">What you print</DisplayHeading>
    <p>Page 1 is the rules. Page 2 has 36 words and 15 slips, print it once. Page 3 is the drawing sheet, print one per round. Plain paper works just as well. You may copy it for family, friends, classes and clubs.</p>
    <Sheets name="imposter-drawing-game" alts={['Page 1 of the printable: the rules', 'Page 2: words and slips to cut out', 'Page 3: the drawing sheet']} />

    <DisplayHeading size={3} id="questions">Questions people ask</DisplayHeading>
    <h3>How many imposters?</h3>
    <p>One, up to seven players. With eight or more, try two, and don’t tell them about each other.</p>
    <h3>What if the imposter has to start?</h3>
    <p>Tell the imposter the kind of word before the round, for example “an animal”. Or let the host choose who starts.</p>
    <h3>We have only one pen</h3>
    <p>Put your first letter next to the lines you draw.</p>
    <h3>Small kids?</h3>
    <p>They play together with a grown-up, as one player. Take words from the easy list.</p>
    <h3>Is there a boxed game like this?</h3>
    <p>Yes. A Fake Artist Goes to New York by Oink Games is built on a similar idea, with its own rules and scoring. This page and the printable are ours and have nothing to do with it.</p>
    <p>Playing over a video call instead? Use the <SiteLink to="/games-for-video-calls">10-minute version where everybody draws on their own paper</SiteLink>.</p>
  </GuidePage>
)

const Russian = () => (
  <GuidePage
    guide="paper"
    title="Игра «Шпион» на бумаге"
    lede="Все рисуют одно секретное слово на одном листе. Один из вас его не видел и делает вид, что знает. Потом вы показываете на того, кому не верите."
    facts={[
      ['Игроки', 'От 4 до 10. Можно и втроём, если слово раздаёт телефон'],
      ['Нужно', 'Лист бумаги на раунд и ручка каждому, лучше разных цветов'],
      ['Время', 'Около 5 минут на раунд'],
    ]}
    next={
      <>
        <ActionLink href="/print/igra-shpion-na-bumage.pdf">Скачать PDF</ActionLink>
        <p className={s.nextNote}>3 страницы: правила, слова с карточками и лист для рисунка. Бесплатно, без регистрации.</p>
      </>
    }
  >
    <DisplayHeading size={3} id="how">Как играть</DisplayHeading>
    <ol>
      <li><b>Выберите ведущего на этот раунд.</b> Он ведёт игру и не рисует.</li>
      <li>Ведущий берёт по карточке на игрока и пишет на всех одно и то же слово, <b>кроме одной. На ней он пишет ШПИОН.</b></li>
      <li>Сложите карточки, перемешайте и раздайте. Прочитайте свою и никому не показывайте.</li>
      <li>Лист идёт по кругу. В свой ход <b>добавьте одну небольшую деталь своим цветом.</b> Два круга, слово вслух не обсуждать.</li>
      <li>Ведущий считает до трёх, и все <b>показывают пальцем на того, кого считают шпионом.</b></li>
      <li>Тот, на кого показало больше всего людей, открывает карточку. Если это шпион, у него есть <b>одна попытка назвать слово.</b></li>
    </ol>
    <figure className={s.figure}>
      <img className={s.paper} src="/images/guides/lighthouse.svg" alt="Рисунок в четыре цвета: зелёные волны, синяя рыба, оранжевая башня и розовый фонарь с лучами" width={420} height={420} />
      <figcaption className={s.caption}>Слово было «маяк». Синий видел только волны и нарисовал рыбу.</figcaption>
    </figure>

    <DisplayHeading size={3} id="wins">Кто победил</DisplayHeading>
    <ul>
      <li><b>Команда,</b> если нашла шпиона и он не угадал слово.</li>
      <li><b>Шпион,</b> если показали на другого, если голоса разделились поровну или если он угадал слово.</li>
    </ul>

    <DisplayHeading size={3} id="tips">Как играть хорошо</DisplayHeading>
    <ul>
      <li><b>Вы знаете слово:</b> рисуйте хвост, а не всю кошку. Если деталь слишком понятная, шпион угадает слово.</li>
      <li><b>Вы шпион:</b> посмотрите, что уже есть на листе, и добавьте то, что могло бы там быть. Уверенная линия выглядит честнее осторожной.</li>
      <li><b>Вы ходите первым:</b> начните с края. Волна, колесо или кусочек крыши много скажут своим и почти ничего шпиону.</li>
    </ul>

    <DisplayHeading size={3} id="deal">Никто не хочет быть ведущим?</DisplayHeading>
    <p>Тогда пусть слово раздаст телефон. Играют все, и хватит даже троих.</p>
    <WordDealer lang="ru" />

    <DisplayHeading size={3} id="print">Что печатать</DisplayHeading>
    <p>На первой странице правила. На второй 36 слов и 15 карточек, она нужна один раз. Третья страница для рисунка, по одной на раунд. Обычный лист тоже подойдёт. Можно копировать для семьи, друзей, класса и кружка.</p>
    <Sheets name="igra-shpion-na-bumage" alts={['Страница 1: правила', 'Страница 2: слова и карточки', 'Страница 3: лист для рисунка']} />

    <DisplayHeading size={3} id="questions">Частые вопросы</DisplayHeading>
    <h3>Это тот самый «Шпион» с локациями?</h3>
    <p>Идея та же: все что-то знают, а один нет. В «Шпионе» с локациями задают вопросы, а здесь рисуют. Хотите вопросы? Напишите на карточках место вместо слова, например «пляж» или «аэропорт», и спрашивайте друг друга по очереди.</p>
    <h3>Сколько нужно шпионов?</h3>
    <p>Один, если вас не больше семи. Если восемь или больше, попробуйте двух и не говорите им друг о друге.</p>
    <h3>Что делать, если шпион ходит первым?</h3>
    <p>Перед раундом назовите всем тему, например «животное». Или пусть ведущий сам решает, кто начинает.</p>
    <h3>А с маленькими детьми?</h3>
    <p>Они играют в паре со взрослым, как один игрок. Берите простые слова.</p>
    <p>Вас всего трое? Посмотрите <Jump to="/games-for-3-players">10 игр для троих</Jump>.</p>
  </GuidePage>
)

/** /imposter-drawing-game: the rules, the printable and the dealer, in English and Russian. */
const PaperGame = () => (useLang().lang === 'ru' ? <Russian /> : <English />)

export default PaperGame
