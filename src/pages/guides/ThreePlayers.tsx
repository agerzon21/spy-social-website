import GuidePage, { Jump } from '../../components/guides/GuidePage'
import s from '../../components/guides/guides.module.css'
import SiteLink from '../../components/SiteLink'
import ActionLink from '../../components/ui/ActionLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import { useLang } from '../../i18n'

const Folded = ({ alt, caption }: { alt: string; caption: string }) => (
  <figure className={s.figure}>
    <img className={s.paper} src="/images/guides/folded-person.svg" alt={alt} width={420} height={420} loading="lazy" />
    <figcaption className={s.caption}>{caption}</figcaption>
  </figure>
)

const English = () => (
  <GuidePage
    guide="three"
    title="10 games that really work with 3 people"
    lede="Many party games fall apart with three: no teams, nowhere to hide. These ten don’t. Full rules, nothing to buy, sorted by what you have at hand."
    facts={[
      ['Nothing', <><Jump to="#contact">Contact</Jump>, <Jump to="#fortunately">Fortunately</Jump>, <Jump to="#ghost">Ghost</Jump></>],
      ['Paper', <><Jump to="#folded">Folded person</Jump>, <Jump to="#categories">Categories</Jump>, <Jump to="#boxes">Dots and boxes</Jump>, <Jump to="#who">Who am I?</Jump></>],
      ['A phone', <Jump to="#imposter">Imposter for three</Jump>],
      ['Dice, cards', <><Jump to="#pig">Pig</Jump>, <Jump to="#nose">Nose</Jump></>],
    ]}
    next={<ActionLink to="/imposter-game-words#deal">Deal a word for three</ActionLink>}
  >
    <DisplayHeading size={3} id="nothing">With nothing at all</DisplayHeading>
    <h3 id="contact">1. Contact</h3>
    <p>Two people against one, which makes three the perfect number. Good in a car or on a walk.</p>
    <ol>
      <li>One person thinks of a word, say <b>planet</b>, and tells you only the first letter: P.</li>
      <li>You two want the next letter. One of you thinks of any word with P and describes it without saying it: “You sleep with your head on it.”</li>
      <li>If your partner knows what you mean, they say “Contact!” You count down from three together and both say the word.</li>
      <li>Did you both say <b>pillow</b>? Then the first person has to give you the next letter: PL. From now on your words start with PL.</li>
      <li>The first person can stop you. If they get it before you finish counting, they say “No, it’s not a pillow,” and you need a new idea.</li>
    </ol>
    <p>Guess the whole word and somebody else thinks of the next one.</p>

    <h3 id="fortunately">2. Fortunately, unfortunately</h3>
    <p>Tell a story one sentence at a time. Every sentence starts with the opposite of the last one: “Unfortunately, the plane had no pilot.” “Fortunately, the dog had taken lessons.” With three people you get both words in turn, so everybody has to save the hero and everybody has to ruin the day. Stop when somebody laughs too hard to go on.</p>

    <h3 id="ghost">3. Ghost</h3>
    <ol>
      <li>The first person says a letter. Each person after that adds one letter to the end.</li>
      <li>You must have a real word in mind, but you don’t want to be the one who finishes it. Finish a word of four letters or more and you lose the round.</li>
      <li>You think the last person is bluffing? Ask for their word. If they have none, they lose the round. If they have one, you do.</li>
      <li>Three lost rounds and you are out.</li>
    </ol>

    <DisplayHeading size={3} id="paper">With paper and pens</DisplayHeading>
    <h3 id="folded">4. The folded person</h3>
    <p>One sheet has three parts and you are three, so nobody waits.</p>
    <ol>
      <li>Everybody takes a sheet and draws a head at the top. Any head: a cat, a king, your uncle.</li>
      <li>Fold it back so that only the two lines of the neck show. Pass it on.</li>
      <li>Draw a body under the neck, down to the start of the legs. Fold, pass.</li>
      <li>Draw the legs. Fold, pass once more, and everybody opens one.</li>
    </ol>
    <Folded alt="A drawing in three parts: a pink cat’s head, a blue robot’s body and green bird’s legs" caption="Three people, three ideas. Nobody saw the other two." />

    <h3 id="categories">5. Categories</h3>
    <ol>
      <li>Agree on five categories, for example city, animal, food, job, thing in a kitchen. Everybody writes them at the top of a sheet.</li>
      <li>One person goes through the alphabet silently, another says “stop”. That is your letter.</li>
      <li>Write one word with that letter in each category. The first to finish says “stop” and all pens go down.</li>
      <li>Ten points for a word nobody else has, five if you share it, nothing for a gap. Play five letters and add up.</li>
    </ol>

    <h3 id="boxes">6. Dots and boxes with three colors</h3>
    <p>Draw a grid of six by six dots. In turn, connect two dots that are next to each other. Whoever draws the fourth side of a box puts their letter in it and goes again. The most boxes wins. With three, the two who are behind can work together, until one of them changes their mind.</p>

    <h3 id="who">7. Who am I?</h3>
    <p>Write a famous person on a piece of paper for the player on your left and stick it to their forehead. You see the other two names, not your own. Ask yes or no questions about yourself. After a yes you ask again, after a no it is the next person’s turn. The first to know who they are wins, and the other two play on.</p>

    <DisplayHeading size={3} id="phone">With one phone</DisplayHeading>
    <h3 id="imposter">8. Imposter for three</h3>
    <p>This one usually needs a host, and then only two would be left to play. Let a phone deal the word instead.</p>
    <ol>
      <li>Open the <SiteLink to="/imposter-game-words#deal">word dealer</SiteLink>, set it to 3 players and pass the phone around. Two of you see a word, one sees “You are the imposter”.</li>
      <li>In turn, say one word that fits. Go around twice.</li>
      <li>Count to three and point. Two fingers on the same person: that person is caught. Three different fingers: the imposter gets away.</li>
      <li>A caught imposter gets one guess at the word. A right guess wins.</li>
    </ol>
    <p>You can also <SiteLink to="/imposter-drawing-game">draw it on one sheet</SiteLink> instead of talking.</p>

    <DisplayHeading size={3} id="dice-cards">With a die or a deck of cards</DisplayHeading>
    <h3 id="pig">9. Pig</h3>
    <p>One die. On your turn, roll as often as you like and add up the points. Stop, and they are yours. Roll a 1, and everything from this turn is gone. The first to 100 wins. The whole game is one question: one more?</p>

    <h3 id="nose">10. Nose</h3>
    <ol>
      <li>Take three sets of four from a deck, for example all the kings, all the sevens and all the twos. Shuffle these 12 cards and deal four each.</li>
      <li>Everybody passes one card to the left at the same moment. Again, and faster.</li>
      <li>Four of a kind? Quietly put a finger on your nose. When the others see it, they do the same.</li>
      <li>The last one gets a letter: N, then O, S and E. Whoever spells NOSE has lost.</li>
    </ol>

    <DisplayHeading size={3} id="skip">What to skip with three</DisplayHeading>
    <p>Mafia and Werewolf, because there is nobody to hide among. Charades in teams, because there are no teams. The telephone whisper game, because the line is too short for a good mistake. Save them for a bigger evening.</p>
  </GuidePage>
)

const Russian = () => (
  <GuidePage
    guide="three"
    title={'10 игр, в\u00a0которые хорошо играть втроём'}
    lede="Многие игры для компании втроём не работают: нет команд, негде спрятаться. Эти десять работают. Полные правила, покупать ничего не нужно, разложено по тому, что есть под рукой."
    facts={[
      ['Без ничего', <><Jump to="#contact">Контакт</Jump>, <Jump to="#fortunately">К счастью, к сожалению</Jump>, <Jump to="#cities">Города</Jump></>],
      ['Бумага', <><Jump to="#folded">Складной человечек</Jump>, <Jump to="#categories">Стоп</Jump>, <Jump to="#boxes">Точки и квадраты</Jump>, <Jump to="#who">Кто я?</Jump></>],
      ['Телефон', <Jump to="#imposter">Шпион на троих</Jump>],
      ['Кубик, карты', <><Jump to="#pig">Жадность</Jump>, <Jump to="#nose">Нос</Jump></>],
    ]}
    next={<ActionLink to="/imposter-drawing-game#deal">Раздать слово на троих</ActionLink>}
  >
    <DisplayHeading size={3} id="nothing">Без ничего</DisplayHeading>
    <h3 id="contact">1. Контакт</h3>
    <p>Двое против одного, так что трое здесь идеальное число. Хорошо в дороге и на прогулке.</p>
    <ol>
      <li>Ведущий загадывает слово, например <b>планета</b>, и называет только первую букву: П.</li>
      <li>Вы двое хотите узнать следующую. Один придумывает любое слово на П и объясняет его, не называя: «На ней спят».</li>
      <li>Если второй понял, он говорит «Есть контакт!». Вы вместе считаете до трёх и одновременно называете слово.</li>
      <li>Оба сказали <b>подушка</b>? Ведущий открывает следующую букву: ПЛ. Теперь ваши слова начинаются на ПЛ.</li>
      <li>Ведущий может помешать. Если он догадался раньше, чем вы досчитали, он говорит: «Нет, это не подушка», и нужна новая идея.</li>
    </ol>
    <p>Назвали загаданное слово целиком? Загадывает другой.</p>

    <h3 id="fortunately">2. К счастью, к сожалению</h3>
    <p>Рассказывайте историю по одному предложению. Начинать нужно по очереди то с «к сожалению», то с «к счастью»: «К сожалению, в самолёте не было пилота». «К счастью, собака ходила на курсы». Втроём вам достаётся то одно начало, то другое, поэтому каждый и спасает героя, и портит ему день.</p>

    <h3 id="cities">3. Города</h3>
    <p>Первый называет город, следующий называет город на его последнюю букву: Москва, Астрахань, Нальчик. Если слово кончается на ь, ъ или ы, берите букву перед ней. Повторяться нельзя. Не вспомнили за полминуты, получаете штрафное очко. Три очка, и вы выбыли. Чтобы было труднее, играйте не городами, а едой или фильмами.</p>

    <DisplayHeading size={3} id="paper">С бумагой и ручкой</DisplayHeading>
    <h3 id="folded">4. Складной человечек</h3>
    <p>У рисунка три части, и вас трое, поэтому никто не ждёт.</p>
    <ol>
      <li>Каждый берёт лист и рисует наверху голову. Любую: кота, короля, дядю.</li>
      <li>Отогните лист назад так, чтобы были видны только две линии шеи. Передайте дальше.</li>
      <li>Нарисуйте под шеей туловище до начала ног. Отогните, передайте.</li>
      <li>Нарисуйте ноги. Отогните, передайте ещё раз, и каждый разворачивает один лист.</li>
    </ol>
    <Folded alt="Рисунок из трёх частей: розовая голова кота, синее туловище робота и зелёные птичьи ноги" caption="Трое рисовали, и никто не видел чужих частей." />

    <h3 id="categories">5. Стоп (категории)</h3>
    <ol>
      <li>Выберите пять категорий, например город, животное, еда, профессия, предмет на кухне. Каждый пишет их вверху листа.</li>
      <li>Один про себя перебирает алфавит, другой говорит «стоп». Это ваша буква.</li>
      <li>Напишите по слову на эту букву в каждой категории. Кто закончил первым, говорит «стоп», и все кладут ручки.</li>
      <li>Десять очков за слово, которого нет у других, пять за совпавшее, ноль за пропуск. Сыграйте пять букв и сложите очки.</li>
    </ol>

    <h3 id="boxes">6. Точки и квадраты в три цвета</h3>
    <p>Нарисуйте поле шесть на шесть точек. По очереди соединяйте две соседние точки. Кто провёл четвёртую сторону квадрата, ставит в нём свою букву и ходит ещё раз. Побеждает тот, у кого больше квадратов. Втроём есть своя хитрость: двое отстающих могут объединиться, пока один из них не передумает.</p>

    <h3 id="who">7. Кто я?</h3>
    <p>Напишите известного человека или героя для игрока слева и приклейте листок ему на лоб. Вы видите два чужих имени, но не своё. Задавайте вопросы о себе, на которые отвечают «да» или «нет». Ответили «да», спрашивайте ещё. Ответили «нет», ход переходит дальше. Побеждает тот, кто первым понял, кто он, а двое доигрывают.</p>

    <DisplayHeading size={3} id="phone">С одним телефоном</DisplayHeading>
    <h3 id="imposter">8. Шпион на троих</h3>
    <p>Обычно здесь нужен ведущий, и тогда играть осталось бы двое. Пусть слово раздаст телефон.</p>
    <ol>
      <li>Откройте <SiteLink to="/imposter-drawing-game#deal">раздачу слов</SiteLink>, поставьте 3 игроков и передавайте телефон по кругу. Двое увидят слово, один увидит «Вы шпион».</li>
      <li>По очереди называйте по одному слову, которое подходит. Два круга.</li>
      <li>Посчитайте до трёх и покажите пальцем. Двое показали на одного, значит, он пойман. Все показали на разных, значит, шпион ушёл.</li>
      <li>У пойманного шпиона есть одна попытка назвать слово. Угадал, значит, победил.</li>
    </ol>
    <p>Вместо слов можно <SiteLink to="/imposter-drawing-game">рисовать на одном листе</SiteLink>.</p>

    <DisplayHeading size={3} id="dice-cards">С кубиком или картами</DisplayHeading>
    <h3 id="pig">9. Жадность</h3>
    <p>Нужен один кубик. В свой ход бросайте сколько хотите и складывайте очки. Остановились, очки ваши. Выпала единица, и всё, что набрано за этот ход, сгорело. Побеждает тот, кто первым набрал 100. Вся игра в одном вопросе: ещё раз?</p>

    <h3 id="nose">10. Нос</h3>
    <ol>
      <li>Возьмите из колоды три набора по четыре одинаковые карты, например всех королей, все семёрки и всех дам. Перемешайте эти 12 карт и раздайте по четыре.</li>
      <li>Все одновременно передают одну карту налево. Ещё раз, и быстрее.</li>
      <li>Собрали четыре одинаковые? Незаметно приложите палец к носу. Кто увидел, делает то же самое.</li>
      <li>Последний получает букву: Н, потом О, потом С. Кто собрал слово НОС, проиграл.</li>
    </ol>

    <DisplayHeading size={3} id="skip">Во что втроём лучше не играть</DisplayHeading>
    <p>В «Мафию»: не за кем спрятаться. В «Крокодила» командами: нет команд. В испорченный телефон: цепочка слишком короткая для хорошей ошибки. Оставьте их для большой компании.</p>
  </GuidePage>
)

/** /games-for-3-players: ten games for exactly three, in English and Russian (Cities stands in for Ghost there). */
const ThreePlayers = () => (useLang().lang === 'ru' ? <Russian /> : <English />)

export default ThreePlayers
