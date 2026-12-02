/**
 * The site's news (/news, and the Latest strip on the home page). THIS FILE IS THE WHOLE LIST.
 *
 * To add an announcement, add ONE entry to NEWS below (anywhere: the page sorts by date):
 *
 *   {
 *     id: 'beta-3',                      // its address: /news#beta-3 (lowercase letters, digits and dashes; never reuse one)
 *     date: 'November 24, 2026',         // the day it happens, in Eastern Time (or the day it was posted). The page adds the weekday.
 *     endDate: 'December 12, 2026',      // optional: the last day, for something that runs over several days
 *     links: [{ to: '/support', label: { en: 'Help' } }],   // optional, one or two: a page of this site or a full https:// address.
 *                                                            // Check the page really shows what you point at (the Help answer #tester-rewards is hidden until launch).
 *     text: {
 *       en: { title: 'A short title', body: 'Two or three lines. Times in Eastern Time, with the weekday.' },
 *       ru: { title: '…', body: '…' },   // optional, like every language but English: a language left out shows English
 *     },
 *   },
 *
 * What moves by itself: an entry is under "Coming up" until its day (its endDate, if it has one) is over in Eastern
 * Time, then under "Earlier". The home page shows the next three coming up (or the latest two, when nothing is ahead).
 *
 * Rules for the words: only what is already public and true; no names of testers; no money beyond what the Help
 * center already says; the app's own words for its screens (see src/i18n/locales).
 */

import { RESET_DONE } from '../lib/legalRelease'

/** The site's ten languages (src/i18n/languages.ts). */
export type NewsLang = 'en' | 'es' | 'ru' | 'zh-Hans' | 'hi' | 'ar' | 'fr' | 'bn' | 'pt-BR' | 'id'

export interface NewsText {
  title: string
  body: string
}

export interface NewsLink {
  /** A page of this site ('/roadmap', '/support#browser-play') or a full address ('https://…', opens in a new tab). */
  to: string
  label: { en: string } & Partial<Record<NewsLang, string>>
}

export interface NewsEntry {
  id: string
  /** 'stores': listed only while the site sends people to the stores (STORES_OPEN, src/lib/legalRelease.ts: the launch flip or the early store release). */
  gate?: 'stores'
  date: string
  /** True: the page shows no date for this entry (date still places it in the list). */
  undated?: boolean
  endDate?: string
  links?: NewsLink[]
  text: { en: NewsText } & Partial<Record<NewsLang, NewsText>>
  /** reset-done-1128: the same entry told in the past tense once the reset has run (RESET_DONE, LIVE.resetDone): NEWS below swaps it in. A language missing here keeps its `text`. */
  textDone?: { en: NewsText } & Partial<Record<NewsLang, NewsText>>
}

const DISCORD = 'https://www.spysocial.app/discord'

const ALL_ENTRIES: NewsEntry[] = [
  {
    id: 'update-dec-1',
    date: 'December 1, 2026',
    text: {
      en: {
        title: 'App update: new welcome screen and smoother updates',
        body: 'A new welcome screen gives new and returning players their own door, and sign-up now checks your username as you type. When an update is ready, a pop-up offers Update now, and Settings shows “You’re up to date.” Before your first online game you play a short tutorial, and the Spy Sketch tutorial has two new tool tips. Short tips in the Vault explain Intercepts and Trade Up. The web version has the new welcome screen too.',
      },
      ru: {
        title: 'Обновление приложения: новый экран приветствия и более плавные обновления',
        body: 'Новый экран приветствия даёт новым и возвращающимся игрокам отдельный вход, а при регистрации имя пользователя проверяется прямо при вводе. Когда обновление готово, появляется окно с кнопкой «Обновить сейчас», а в настройках — строка «У вас последняя версия». Перед первой онлайн-игрой нужно пройти короткое обучение, а в обучении Spy Sketch появились две новые подсказки про инструменты. Короткие подсказки в Тайнике объясняют, что такое перехваты и «Улучшение». Веб-версия тоже получила новый экран приветствия.',
      },
    },
  },
  {
    id: 'practice-with-membership',
    date: 'December 1, 2026',
    undated: true,
    text: {
      en: {
        title: 'Practice Games come with membership',
        body: 'Practice Games are now included with every membership. Train your skills whenever you like.',
      },
      ru: {
        title: 'Тренировочные игры входят в подписку',
        body: 'Тренировочные игры теперь входят в каждую подписку. Оттачивайте навыки когда угодно.',
      },
    },
  },
  {
    id: 'update-nov-30',
    date: 'November 30, 2026',
    text: {
      en: {
        title: 'A big update for the app',
        body: 'A fresh Home screen, a new look for Compete and the menus, nicer role reveals, and a tidier Spy Talk header. Game Night, Vault, Black Market and trading got a polish too, and Practice now plays much closer to the real thing. It arrives by itself: close and reopen the app.',
      },
      ru: {
        title: 'Большое обновление приложения',
        body: 'Новый главный экран, свежий вид Compete и меню, более красивое раскрытие ролей и аккуратная шапка Spy Talk. Game Night, Vault, Black Market и обмен тоже стали лучше, а Practice теперь гораздо ближе к настоящей игре. Обновление приходит само: закройте и снова откройте приложение.',
      },
    },
  },
  {
    id: 'beta-preview-nov-29',
    date: 'November 29, 2026',
    text: {
      en: {
        title: 'Beta app update',
        body: 'Beta testers got an app update on Sunday, November 29. Close the app fully and reopen it to get it. The Russian Black Market now reads more clearly (offers and listings), Arabic text was fixed throughout, the Game Night page shows a Sign In button when you are signed out and Join Now works again, and the tutorial overlay no longer sits on top of the Android buttons. Wording was also fixed in several other languages.',
      },
      es: {
        title: 'Actualización de la app beta',
        body: 'Los beta testers recibieron una actualización de la app el domingo 29 de noviembre. Cierra la app por completo y ábrela de nuevo para recibirla. El Mercado Negro en ruso se lee con más claridad (ofertas y anuncios), se corrigieron los textos en árabe, la página de Noche de Juegos muestra el botón Iniciar sesión cuando no has entrado y Unirse ya funciona de nuevo, y la superposición del tutorial ya no tapa los botones de Android. También se corrigieron textos en otros idiomas.',
      },
      ru: {
        title: 'Обновление бета-приложения',
        body: 'В воскресенье, 29 ноября, бета-тестеры получили обновление приложения. Чтобы его получить, полностью закройте приложение и откройте снова. Чёрный рынок на русском теперь читается понятнее (предложения и лоты), тексты на арабском исправлены, на странице игрового вечера без входа в аккаунт появилась кнопка «Войти», а «Присоединиться» снова работает. Подсказка в обучении больше не закрывает кнопки на Android. Формулировки исправлены и в некоторых других языках.',
      },
      fr: {
        title: 'Mise à jour de l’app bêta',
        body: 'Les bêta-testeurs ont reçu une mise à jour de l’app le dimanche 29 novembre. Fermez complètement l’app et rouvrez-la pour l’obtenir. Le Marché noir en russe est plus clair (offres et annonces), les textes en arabe ont été corrigés, la page Soirée jeux affiche un bouton Se connecter quand vous n’êtes pas connecté et Rejoindre fonctionne de nouveau, et la superposition du tutoriel ne cache plus les boutons sur Android. Des formulations ont aussi été corrigées dans d’autres langues.',
      },
      'pt-BR': {
        title: 'Atualização do app beta',
        body: 'Os beta testers receberam uma atualização do app no domingo, 29 de novembro. Feche o app por completo e abra de novo para recebê-la. O Mercado Negro em russo ficou mais claro (ofertas e anúncios), os textos em árabe foram corrigidos, a página da Noite de Jogos mostra o botão Entrar quando você não está conectado e Participar voltou a funcionar, e a sobreposição do tutorial não cobre mais os botões no Android. Também corrigimos textos em outros idiomas.',
      },
      id: {
        title: 'Pembaruan aplikasi beta',
        body: 'Beta tester mendapat pembaruan aplikasi pada Minggu, 29 November. Tutup aplikasi sepenuhnya lalu buka lagi untuk mendapatkannya. Pasar Gelap dalam bahasa Rusia kini lebih jelas (penawaran dan daftar jual), teks bahasa Arab diperbaiki, halaman Malam Permainan menampilkan tombol Masuk saat kamu belum masuk dan Gabung Sekarang berfungsi lagi, dan lapisan tutorial tidak lagi menutupi tombol di Android. Teks di beberapa bahasa lain juga diperbaiki.',
      },
      'zh-Hans': {
        title: '测试版应用更新',
        body: '11 月 29 日星期日，测试玩家收到了应用更新。请完全关闭应用后重新打开即可获得。俄语黑市的文字更清晰（报价和上架商品），阿拉伯语文字已修正，未登录时游戏之夜页面会显示“登录”按钮，“立即加入”也恢复正常，教程的遮罩不再盖住安卓上的按钮。其他几种语言的措辞也已修正。',
      },
      hi: {
        title: 'बीटा ऐप अपडेट',
        body: 'रविवार, 29 नवंबर को बीटा टेस्टर्स को ऐप अपडेट मिला। इसे पाने के लिए ऐप को पूरी तरह बंद करके दोबारा खोलें। रूसी भाषा में काला बाज़ार अब ज़्यादा साफ़ पढ़ा जाता है (ऑफ़र और लिस्टिंग), अरबी टेक्स्ट ठीक किया गया, साइन इन न होने पर गेम नाइट पेज पर «साइन इन करें» बटन दिखता है और «अभी जुड़ें» फिर से काम करता है, और ट्यूटोरियल ओवरले अब Android के बटनों को नहीं ढकता। कुछ और भाषाओं के शब्द भी ठीक किए गए।',
      },
      ar: {
        title: 'تحديث تطبيق البيتا',
        body: 'تلقّى مختبرو البيتا تحديثًا للتطبيق يوم الأحد 29 نوفمبر. أغلقوا التطبيق تمامًا ثم افتحوه من جديد للحصول عليه. أصبحت السوق السوداء بالروسية أوضح (العروض والقوائم)، وصُحّحت النصوص العربية، وتعرض صفحة ليلة الألعاب زر «تسجيل الدخول» عندما لا تكونون مسجّلين، وعاد زر «الانضمام الآن» إلى العمل، ولم تعد طبقة الدرس التعليمي تغطي الأزرار على أندرويد. كما صُحّحت صياغات في لغات أخرى.',
      },
      bn: {
        title: 'বিটা অ্যাপ আপডেট',
        body: 'রবিবার, ২৯ নভেম্বর বিটা টেস্টাররা অ্যাপ আপডেট পেয়েছেন। এটি পেতে অ্যাপ পুরোপুরি বন্ধ করে আবার খুলুন। রুশ ভাষায় কালোবাজার এখন আরও পরিষ্কার পড়া যায় (অফার ও লিস্টিং), আরবি লেখা ঠিক করা হয়েছে, সাইন ইন করা না থাকলে গেম নাইট পেজে «সাইন ইন» বোতাম দেখা যায় এবং «এখনই যোগ দিন» আবার কাজ করে, আর টিউটোরিয়ালের ওভারলে এখন Android-এর বোতাম ঢেকে দেয় না। আরও কিছু ভাষার শব্দও ঠিক করা হয়েছে।',
      },
    },
  },
  {
    id: 'reset',
    date: 'December 7, 2026',
    undated: true,
    links: [
      {
        to: DISCORD,
        label: {
          en: 'Questions? Ask on Discord',
          ru: 'Вопросы? Спросите в Discord',
          es: '¿Dudas? Pregunta en Discord',
          fr: 'Des questions ? Sur Discord',
          'pt-BR': 'Dúvidas? Pergunte no Discord',
          id: 'Ada pertanyaan? Tanya di Discord',
          'zh-Hans': '有问题？到 Discord 提问',
          hi: 'सवाल? Discord पर पूछें',
          ar: 'للأسئلة: Discord',
          bn: 'প্রশ্ন? Discord-এ জিজ্ঞাসা করুন',
        },
      },
    ],
    text: {
      en: {
        title: 'The reset is on Thursday, Dec 3',
        body: 'SpySocial is in early release. Intel and items reset on Thursday, Dec 3. You keep your account, name and level; XP, game achievements and stats; store-bought membership; and the Game Night Intel you earned. Reset: all other Intel, Intercepts and items, your daily streak, and open trades and listings. Vault and trading achievements reset with the items.',
      },
      ru: {
        title: 'Сброс в четверг, 3 декабря',
        body: 'SpySocial в раннем релизе. Разведданные и предметы обнулятся в четверг, 3 декабря. Остаются: аккаунт, имя и уровень; опыт, игровые достижения и статистика; купленная в магазине подписка; заработанные разведданные игрового вечера. Обнуляются: все остальные разведданные, перехваты и предметы, ежедневная серия, открытые обмены и объявления. Достижения хранилища и обмена обнуляются вместе с предметами.',
      },
      es: {
        title: 'El reinicio llega antes del 7 de diciembre',
        body: 'SpySocial está en lanzamiento anticipado. El Intel y los objetos se reinician antes del 7 de diciembre, quizá antes. Conservas tu cuenta, nombre y nivel; XP, logros del juego y estadísticas; la membresía comprada en la tienda; y el Intel de Noche de Juegos que ganaste. Se reinician: todo el demás Intel, las intercepciones y los objetos, tu racha diaria, y los intercambios y anuncios abiertos. Los logros de la Bóveda y de intercambio se reinician con los objetos.',
      },
      fr: {
        title: 'La réinitialisation a lieu d’ici le 7 décembre',
        body: 'SpySocial est en sortie anticipée. L’Intel et les objets sont réinitialisés d’ici le 7 décembre, peut-être avant. Tu gardes ton compte, ton nom et ton niveau ; ton XP, tes succès de jeu et tes statistiques ; ton statut de membre acheté en boutique ; et l’Intel de Soirée jeux que tu as gagné. Réinitialisés : tout le reste de l’Intel, les interceptions et les objets, ta série quotidienne, et les échanges et annonces en cours. Les succès du Coffre et d’échange sont réinitialisés avec les objets.',
      },
      'pt-BR': {
        title: 'O reset acontece até 7 de dezembro',
        body: 'O SpySocial está em lançamento antecipado. O Intel e os itens são zerados até 7 de dezembro, talvez antes. Você mantém sua conta, nome e nível; XP, conquistas do jogo e estatísticas; o plano de membro comprado na loja; e o Intel da Noite de Jogos que você ganhou. São zerados: todo o outro Intel, interceptações e itens, sua sequência diária, e trocas e anúncios abertos. As conquistas do Cofre e de troca são zeradas com os itens.',
      },
      id: {
        title: 'Reset terjadi paling lambat 7 Desember',
        body: 'SpySocial sedang dalam rilis awal. Intel dan item direset paling lambat 7 Desember, mungkin lebih cepat. Kamu tetap memiliki akun, nama, dan level; XP, pencapaian permainan, dan statistik; keanggotaan yang kamu beli di toko; serta Intel Malam Permainan yang kamu dapat. Yang direset: semua Intel lainnya, sadapan dan item, rangkaian harian, serta perdagangan dan listing yang terbuka. Pencapaian Brankas dan perdagangan direset bersama item.',
      },
      'zh-Hans': {
        title: '重置将在12月7日前进行',
        body: 'SpySocial 正处于抢先发布阶段。情报和物品将在12月7日前重置，可能更早。你保留：账号、名字和等级；经验值、游戏成就和统计；在商店购买的会员；以及你获得的游戏之夜情报。重置：所有其他情报、密函和物品、每日连续记录，以及未完成的交易和挂单。保险库和交易成就会随物品一起重置。',
      },
      hi: {
        title: 'रीसेट 7 दिसंबर तक होगा',
        body: 'SpySocial अभी अर्ली रिलीज़ में है। इंटेल और आइटम 7 दिसंबर तक रीसेट होंगे, शायद उससे पहले। आपके पास रहेंगे: अकाउंट, नाम और लेवल; XP, गेम की उपलब्धियाँ और आँकड़े; स्टोर से खरीदी गई मेंबरशिप; और आपका कमाया गेम नाइट इंटेल। रीसेट होंगे: बाकी सारा इंटेल, इंटरसेप्ट और आइटम, रोज़ाना की स्ट्रीक, और खुले ट्रेड व लिस्टिंग। वॉल्ट और ट्रेडिंग की उपलब्धियाँ आइटम के साथ रीसेट होंगी।',
      },
      ar: {
        title: 'إعادة الضبط تتم قبل 7 ديسمبر',
        body: 'SpySocial في إصدار مبكر. يُعاد ضبط الإنتل والعناصر قبل 7 ديسمبر، وربما أبكر. تحتفظ بحسابك واسمك ومستواك؛ ونقاط الخبرة وإنجازات اللعبة والإحصاءات؛ وعضويتك المشتراة من المتجر؛ وإنتل ليلة الألعاب الذي كسبته. يُعاد ضبط: كل الإنتل الآخر، والملفات والعناصر، وسلسلتك اليومية، والمبادلات والعروض المفتوحة. وتُعاد إنجازات الخزنة والتبادل مع العناصر.',
      },
      bn: {
        title: 'রিসেট হবে ৭ ডিসেম্বরের মধ্যে',
        body: 'SpySocial এখন আর্লি রিলিজে আছে। ইন্টেল ও আইটেম ৭ ডিসেম্বরের মধ্যে রিসেট হবে, হয়তো আরও আগে। আপনার থাকবে: অ্যাকাউন্ট, নাম ও লেভেল; XP, গেমের অর্জন ও পরিসংখ্যান; স্টোর থেকে কেনা সদস্যপদ; এবং আপনার অর্জিত গেম নাইট ইন্টেল। রিসেট হবে: বাকি সব ইন্টেল, ইন্টারসেপ্ট ও আইটেম, দৈনিক স্ট্রিক, এবং খোলা ট্রেড ও লিস্টিং। ভল্ট ও ট্রেডিংয়ের অর্জন আইটেমের সাথে রিসেট হবে।',
      },
    },
    // reset-done-1128: past tense once the reset has run (swapped in at RESET_DONE = LIVE.resetDone, flipped after RESET GREEN Thu Dec 3).
    textDone: {
      en: {
        title: 'The reset happened on Thursday, Dec 3',
        body: 'SpySocial is in early release. Intel and items were reset on Thursday, Dec 3. You kept your account, name and level; XP, game achievements and stats; store-bought membership; and the Game Night Intel you earned. Reset: all other Intel, Intercepts and their items, your daily streak, and open trades and listings. Vault and trading achievements were reset with the items. Game Night ★ titles and titles from codes stayed, and testers kept the Beta Pin. Streak freezes were reset too, and collectible numbers started over.',
      },
      ru: {
        title: 'Сброс прошёл в четверг, 3 декабря',
        body: 'SpySocial в раннем релизе. Разведданные и предметы обнулились в четверг, 3 декабря. Остались: аккаунт, имя и уровень; опыт, игровые достижения и статистика; купленная в магазине подписка; заработанные разведданные игрового вечера. Обнулены: все остальные разведданные, перехваты и предметы, ежедневная серия, открытые обмены и объявления. Достижения хранилища и обмена обнулены вместе с предметами. Титулы ★ игрового вечера и титулы за коды остались, а тестеры сохранили бета-значок. Заморозки серии тоже обнулены, а нумерация коллекционных предметов началась заново.',
      },
      es: {
        title: 'El reinicio se hizo el jueves 3 de diciembre',
        body: 'SpySocial está en lanzamiento anticipado. El Intel y los objetos se reiniciaron el jueves 3 de diciembre. Conservaste tu cuenta, nombre y nivel; XP, logros del juego y estadísticas; la membresía comprada en la tienda; y el Intel de Noche de Juegos que ganaste. Se reiniciaron: todo el demás Intel, las intercepciones y los objetos, tu racha diaria, y los intercambios y anuncios abiertos. Los logros de la Bóveda y de intercambio se reiniciaron con los objetos. Los títulos ★ de Noche de Juegos y los títulos de códigos se quedaron, y los testers conservaron el Pin beta. Los protectores de racha también se reiniciaron, y la numeración de los coleccionables empezó de nuevo.',
      },
      fr: {
        title: 'La réinitialisation a eu lieu le jeudi 3 décembre',
        body: 'SpySocial est en sortie anticipée. L’Intel et les objets ont été réinitialisés le jeudi 3 décembre. Tu as gardé ton compte, ton nom et ton niveau ; ton XP, tes succès de jeu et tes statistiques ; ton statut de membre acheté en boutique ; et l’Intel de Soirée jeux que tu as gagné. Réinitialisés : tout le reste de l’Intel, les interceptions et les objets, ta série quotidienne, et les échanges et annonces en cours. Les succès du Coffre et d’échange ont été réinitialisés avec les objets. Les titres ★ de Soirée jeux et les titres obtenus par code sont restés, et les testeurs ont gardé le Pin bêta. Les gels de série ont aussi été remis à zéro, et la numérotation des objets de collection a recommencé.',
      },
      'pt-BR': {
        title: 'O reset aconteceu na quinta-feira, 3 de dezembro',
        body: 'O SpySocial está em lançamento antecipado. O Intel e os itens foram zerados na quinta-feira, 3 de dezembro. Você manteve sua conta, nome e nível; XP, conquistas do jogo e estatísticas; o plano de membro comprado na loja; e o Intel da Noite de Jogos que você ganhou. Foram zerados: todo o outro Intel, interceptações e itens, sua sequência diária, e trocas e anúncios abertos. As conquistas do Cofre e de troca foram zeradas com os itens. Os títulos ★ da Noite de Jogos e os títulos de códigos ficaram, e os testadores mantiveram o Pin beta. Os protetores de sequência também foram zerados, e a numeração dos colecionáveis recomeçou.',
      },
      id: {
        title: 'Reset sudah terjadi pada Kamis, 3 Desember',
        body: 'SpySocial sedang dalam rilis awal. Intel dan item sudah direset pada Kamis, 3 Desember. Kamu tetap memiliki akun, nama, dan level; XP, pencapaian permainan, dan statistik; keanggotaan yang kamu beli di toko; serta Intel Malam Permainan yang kamu dapat. Yang direset: semua Intel lainnya, sadapan dan item, rangkaian harian, serta perdagangan dan listing yang terbuka. Pencapaian Brankas dan perdagangan direset bersama item. Gelar ★ Malam Permainan dan gelar dari kode tetap ada, dan penguji tetap memiliki Pin Beta. Pembeku rentetan juga direset, dan nomor koleksi dimulai lagi.',
      },
      'zh-Hans': {
        title: '重置已于12月3日（星期四）完成',
        body: 'SpySocial 正处于抢先发布阶段。情报和物品已于12月3日（星期四）重置。你保留了：账号、名字和等级；经验值、游戏成就和统计；在商店购买的会员；以及你获得的游戏之夜情报。已重置：所有其他情报、密函和物品、每日连续记录，以及未完成的交易和挂单。保险库和交易成就已随物品一起重置。游戏之夜 ★ 称号和兑换码获得的称号都保留了，测试者也保留了内测徽章。连续保护也已清零，收藏品编号重新开始。',
      },
      hi: {
        title: 'रीसेट गुरुवार, 3 दिसंबर को हो गया',
        body: 'SpySocial अभी अर्ली रिलीज़ में है। इंटेल और आइटम गुरुवार, 3 दिसंबर को रीसेट हो गए। आपके पास रहे: अकाउंट, नाम और लेवल; XP, गेम की उपलब्धियाँ और आँकड़े; स्टोर से खरीदी गई मेंबरशिप; और आपका कमाया गेम नाइट इंटेल। रीसेट हुए: बाकी सारा इंटेल, इंटरसेप्ट और आइटम, रोज़ाना की स्ट्रीक, और खुले ट्रेड व लिस्टिंग। वॉल्ट और ट्रेडिंग की उपलब्धियाँ आइटम के साथ रीसेट हो गईं। गेम नाइट ★ टाइटल और कोड से मिले टाइटल बने रहे, और टेस्टर्स के पास बीटा पिन रहा। स्ट्रीक फ़्रीज़ भी रीसेट हो गए, और कलेक्टिबल आइटम के नंबर फिर से शुरू हुए।',
      },
      ar: {
        title: 'تمت إعادة الضبط يوم الخميس 3 ديسمبر',
        body: 'SpySocial في إصدار مبكر. أُعيد ضبط الإنتل والعناصر يوم الخميس 3 ديسمبر. احتفظتم بحساباتكم وأسمائكم ومستوياتكم؛ ونقاط الخبرة وإنجازات اللعبة والإحصاءات؛ والعضوية المشتراة من المتجر؛ وإنتل ليلة الألعاب الذي كسبتموه. أُعيد ضبط: كل الإنتل الآخر، والملفات والعناصر، والسلسلة اليومية، والمبادلات والعروض المفتوحة. وأُعيدت إنجازات الخزنة والتبادل مع العناصر. وبقيت ألقاب ★ ليلة الألعاب والألقاب التي حصلتم عليها بالرموز، واحتفظ المختبرون بدبوس بيتا. وأُعيد ضبط تجميدات السلسلة أيضًا، وبدأ ترقيم المقتنيات من جديد.',
      },
      bn: {
        title: 'রিসেট হয়ে গেছে বৃহস্পতিবার, ৩ ডিসেম্বর',
        body: 'SpySocial এখন আর্লি রিলিজে আছে। ইন্টেল ও আইটেম বৃহস্পতিবার, ৩ ডিসেম্বর রিসেট হয়েছে। আপনার থেকে গেছে: অ্যাকাউন্ট, নাম ও লেভেল; XP, গেমের অর্জন ও পরিসংখ্যান; স্টোর থেকে কেনা সদস্যপদ; এবং আপনার অর্জিত গেম নাইট ইন্টেল। রিসেট হয়েছে: বাকি সব ইন্টেল, ইন্টারসেপ্ট ও আইটেম, দৈনিক স্ট্রিক, এবং খোলা ট্রেড ও লিস্টিং। ভল্ট ও ট্রেডিংয়ের অর্জন আইটেমের সাথে রিসেট হয়েছে। গেম নাইট ★ খেতাব আর কোড থেকে পাওয়া খেতাব থেকে গেছে, আর টেস্টাররা বিটা পিন রেখেছেন। টানা-রক্ষাও রিসেট হয়েছে, আর সংগ্রহযোগ্য আইটেমের নম্বর আবার নতুন করে শুরু হয়েছে।',
      },
    },
  },
  {
    id: 'in-the-stores',
    gate: 'stores',
    date: 'December 3, 2026',
    undated: true,
    links: [
      {
        to: 'https://apps.apple.com/us/app/spysocial-a-party-game/id6746734390',
        label: {
          en: 'App Store',
          ru: 'App Store',
          es: 'App Store',
          fr: 'App Store',
          'pt-BR': 'App Store',
          id: 'App Store',
          'zh-Hans': 'App Store',
          hi: 'App Store',
          ar: 'App Store',
          bn: 'App Store',
        },
      },
      {
        to: 'https://play.google.com/store/apps/details?id=com.gerz.spysocial',
        label: {
          en: 'Google Play',
          ru: 'Google Play',
          es: 'Google Play',
          fr: 'Google Play',
          'pt-BR': 'Google Play',
          id: 'Google Play',
          'zh-Hans': 'Google Play',
          hi: 'Google Play',
          ar: 'Google Play',
          bn: 'Google Play',
        },
      },
    ],
    text: {
      en: {
        title: 'Store release: App Store and Google Play',
        body: 'SpySocial is now on the App Store and Google Play. Your account, level and store-bought membership stay. Questions? Ask in our Discord.',
      },
      ru: {
        title: 'Релиз в магазинах: App Store и Google Play',
        body: 'SpySocial теперь доступен в App Store и Google Play. Аккаунт, уровень и купленная в магазине подписка останутся. Вопросы? Пишите в наш Discord.',
      },
      es: {
        title: 'Lanzamiento en tiendas: App Store y Google Play',
        body: 'SpySocial ya está en el App Store y en Google Play. Tu cuenta, tu nivel y tu membresía comprada en la tienda se mantienen. ¿Dudas? Pregunta en nuestro Discord.',
      },
      fr: {
        title: 'Sortie sur les stores : App Store et Google Play',
        body: 'SpySocial est disponible sur l’App Store et Google Play. Ton compte, ton niveau et ton statut de membre acheté en boutique restent. Des questions ? Pose-les sur notre Discord.',
      },
      'pt-BR': {
        title: 'Lançamento nas lojas: App Store e Google Play',
        body: 'O SpySocial já está na App Store e no Google Play. Sua conta, seu nível e seu plano de membro comprado na loja continuam. Dúvidas? Pergunte no nosso Discord.',
      },
      id: {
        title: 'Rilis di toko: App Store dan Google Play',
        body: 'SpySocial kini hadir di App Store dan Google Play. Akun, level, dan keanggotaan yang kamu beli di toko tetap ada. Ada pertanyaan? Tanyakan di Discord kami.',
      },
      'zh-Hans': {
        title: '商店发布：App Store 和 Google Play',
        body: 'SpySocial 现已登陆 App Store 和 Google Play。你的账号、等级和在商店购买的会员保持不变。有问题？欢迎到我们的 Discord 提问。',
      },
      hi: {
        title: 'स्टोर रिलीज़: App Store और Google Play',
        body: 'SpySocial अब App Store और Google Play पर उपलब्ध है। आपका अकाउंट, लेवल और स्टोर से खरीदी गई मेंबरशिप बने रहेंगे। सवाल हैं? हमारे Discord पर पूछें।',
      },
      ar: {
        title: 'الإصدار في المتجرين: App Store وGoogle Play',
        body: 'أصبح SpySocial الآن على App Store وGoogle Play. ويبقى حسابك ومستواك وعضويتك المشتراة من المتجر. للأسئلة والأفكار: Discord الخاص بنا.',
      },
      bn: {
        title: 'স্টোর রিলিজ: App Store ও Google Play',
        body: 'SpySocial এখন App Store ও Google Play-তে আছে। আপনার অ্যাকাউন্ট, লেভেল আর স্টোর থেকে কেনা সদস্যপদ থাকবে। প্রশ্ন আছে? আমাদের Discord-এ জিজ্ঞাসা করুন।',
      },
    },
  },
  {
    id: 'beta-3',
    date: 'November 24, 2026',
    links: [
      {
        to: DISCORD,
        label: {
          en: 'Join on Discord',
          ru: 'Перейти в Discord',
          es: 'Únete en Discord',
          fr: 'Rejoindre le Discord',
          'pt-BR': 'Entrar no Discord',
          id: 'Gabung di Discord',
          'zh-Hans': '加入 Discord',
          hi: 'Discord से जुड़ें',
          ar: 'الانضمام عبر Discord',
          bn: 'Discord-এ যোগ দিন',
        },
      },
    ],
    text: {
      en: {
        title: 'Beta 3 is over: thank you',
        body: 'Beta 3 ran on Tuesday, November 24. Thank you to everyone who played, reported bugs and sent ideas. You helped us fix a lot before launch. Questions or ideas? Find us on Discord.',
      },
      ru: {
        title: 'Бета 3 закончилась: спасибо',
        body: 'Бета 3 прошла во вторник, 24 ноября. Спасибо всем, кто играл, сообщал об ошибках и присылал идеи. Вы помогли нам многое исправить до запуска. Вопросы или идеи? Пишите нам в Discord.',
      },
      es: {
        title: 'La Beta 3 terminó: gracias',
        body: 'La Beta 3 fue el martes 24 de noviembre. Gracias a todos los que jugaron, reportaron errores y enviaron ideas. Nos ayudaron a arreglar mucho antes del lanzamiento. ¿Dudas o ideas? Estamos en Discord.',
      },
      fr: {
        title: 'La bêta 3 est terminée : merci',
        body: 'La bêta 3 a eu lieu le mardi 24 novembre. Merci à toutes celles et ceux qui ont joué, signalé des bugs et envoyé des idées. Tu nous as aidés à corriger beaucoup de choses avant la sortie. Des questions ou des idées ? Retrouve-nous sur Discord.',
      },
      'pt-BR': {
        title: 'O Beta 3 acabou: obrigado',
        body: 'O Beta 3 foi na terça-feira, 24 de novembro. Obrigado a todo mundo que jogou, reportou bugs e mandou ideias. Vocês nos ajudaram a corrigir muita coisa antes do lançamento. Dúvidas ou ideias? Fale com a gente no Discord.',
      },
      id: {
        title: 'Beta 3 sudah selesai: terima kasih',
        body: 'Beta 3 berlangsung pada Selasa, 24 November. Terima kasih untuk semua yang bermain, melaporkan bug, dan mengirim ide. Kalian membantu kami memperbaiki banyak hal sebelum peluncuran. Ada pertanyaan atau ide? Temui kami di Discord.',
      },
      'zh-Hans': {
        title: '第 3 轮内测已结束：谢谢大家',
        body: '第 3 轮内测已于 11 月 24 日（星期二）举行。感谢每一位参与游玩、反馈问题和提出想法的人。你们帮我们在上线前修复了很多问题。有问题或想法？欢迎来 Discord 找我们。',
      },
      hi: {
        title: 'बीटा 3 पूरा हुआ: धन्यवाद',
        body: 'बीटा 3 मंगलवार, 24 नवंबर को हुआ। खेलने, बग बताने और आइडिया भेजने वाले सभी का धन्यवाद। आपने लॉन्च से पहले बहुत कुछ ठीक करने में हमारी मदद की। सवाल या आइडिया हैं? हमें Discord पर मिलें।',
      },
      ar: {
        title: 'انتهت بيتا 3: شكرًا للجميع',
        body: 'أُقيمت بيتا 3 يوم الثلاثاء 24 نوفمبر. شكرًا لكل من لعب وأبلغ عن الأخطاء وأرسل أفكاره وساهم في إصلاح الكثير قبل الإطلاق. للأسئلة والأفكار: Discord.',
      },
      bn: {
        title: 'বিটা 3 শেষ: ধন্যবাদ',
        body: 'বিটা 3 হয়েছিল মঙ্গলবার, 24 নভেম্বর। যাঁরা খেলেছেন, বাগ জানিয়েছেন আর আইডিয়া পাঠিয়েছেন, সবাইকে ধন্যবাদ। লঞ্চের আগে অনেক কিছু ঠিক করতে আপনারা আমাদের সাহায্য করেছেন। প্রশ্ন বা আইডিয়া আছে? আমাদের Discord-এ আসুন।',
      },
    },
  },
  {
    id: 'launch',
    date: '2026-12-08',   // sort key only (undated): the full launch
    undated: true,
    links: [
      {
        to: '/roadmap',
        label: {
          en: 'See what’s in 2.2',
          ru: 'Что нового в версии 2.2',
          es: 'Mira lo que trae la 2.2',
          fr: 'Voir ce qu’apporte la 2.2',
          'pt-BR': 'Veja o que vem na 2.2',
          id: 'Lihat isi versi 2.2',
          'zh-Hans': '看看 2.2 有什么',
          hi: 'देखिए 2.2 में क्या है',
          ar: 'التعرّف على ما في 2.2',
          bn: 'দেখুন 2.2-এ কী আছে',
        },
      },
    ],
    text: {
      en: {
        title: 'Full launch',
        body: 'The new SpySocial (version 2.2) is out on iPhone and Android: Play Online, Spy Sketch, your own agent and more.',
      },
      ru: {
        title: 'Официальный запуск',
        body: 'Новый SpySocial (версия 2.2) вышел на iPhone и Android: «Играть онлайн», Spy Sketch, собственный агент и многое другое.',
      },
      es: {
        title: 'Lanzamiento completo',
        body: 'El nuevo SpySocial (versión 2.2) ya está en iPhone y Android: Jugar en línea, Spy Sketch, tu propio agente y más.',
      },
      fr: {
        title: 'Lancement complet',
        body: 'Le nouveau SpySocial (version 2.2) est disponible sur iPhone et Android : Jouer en ligne, Spy Sketch, ton propre agent et plus encore.',
      },
      'pt-BR': {
        title: 'Lançamento completo',
        body: 'O novo SpySocial (versão 2.2) já está no iPhone e no Android: Jogar online, Spy Sketch, seu próprio agente e mais.',
      },
      id: {
        title: 'Peluncuran penuh',
        body: 'SpySocial baru (versi 2.2) kini hadir di iPhone dan Android: Main online, Spy Sketch, agenmu sendiri, dan lainnya.',
      },
      'zh-Hans': {
        title: '正式上线',
        body: '全新 SpySocial（2.2 版）已在 iPhone 和 Android 上推出：在线游戏、Spy Sketch、属于你自己的特工，还有更多。',
      },
      hi: {
        title: 'पूर्ण लॉन्च',
        body: 'नया SpySocial (वर्ज़न 2.2) iPhone और Android पर आ गया है: ऑनलाइन खेलें, Spy Sketch, आपका अपना एजेंट और भी बहुत कुछ।',
      },
      ar: {
        title: 'الإطلاق الكامل',
        body: 'النسخة الجديدة من SpySocial (الإصدار 2.2) متاحة الآن على iPhone وAndroid: اللعب عبر الإنترنت وSpy Sketch وعميلك الخاص والمزيد.',
      },
      bn: {
        title: 'অফিশিয়াল লঞ্চ',
        body: 'নতুন SpySocial (ভার্সন 2.2) এখন iPhone ও Android-এ: অনলাইনে খেলা, Spy Sketch, আপনার নিজের এজেন্ট এবং আরও অনেক কিছু।',
      },
    },
  },
  {
    id: 'opening-night',
    date: 'December 11, 2026',   // sort key only (undated): after the full launch, the first Friday
    undated: true,
    links: [
      {
        to: '/game-night-rules',
        label: {
          en: 'Game Night rules',
          ru: 'Правила игрового вечера',
          es: 'Reglas de la Noche de Juegos',
          fr: 'Règles de la soirée jeux',
          'pt-BR': 'Regras da Noite de Jogos',
          id: 'Aturan Malam Permainan',
          'zh-Hans': '游戏之夜规则',
          hi: 'गेम नाइट के नियम',
          ar: 'قواعد ليلة الألعاب',
          bn: 'গেম নাইটের নিয়ম',
        },
      },
    ],
    text: {
      en: {
        title: 'Opening Night',
        body: 'The first Game Night after the full launch runs twice: the first Friday after it, 8 to 10 PM Eastern, and again the first Saturday after it, 2 to 4 PM Eastern. It’s the same Spy Talk night both days, so come to either or play both.',
      },
      ru: {
        title: 'Вечер открытия',
        body: 'Первый игровой вечер после официального запуска пройдёт дважды: в первую пятницу после запуска, с 20:00 до 22:00 по восточному времени США, и ещё раз в первую субботу после запуска, с 14:00 до 16:00 по восточному времени. Оба дня — это один и тот же вечер Spy Talk: приходите в любой или на оба.',
      },
      es: {
        title: 'Noche de Estreno',
        body: 'La primera Noche de Juegos tras el lanzamiento completo se juega dos veces: el primer viernes después, de 8 a 10 p. m., hora del Este de EE. UU., y otra vez el primer sábado después, de 2 a 4 p. m., hora del Este. Es la misma noche de Spy Talk los dos días: ven a una o a las dos.',
      },
      fr: {
        title: 'Soirée de première',
        body: 'La première soirée jeux après le lancement complet a lieu deux fois : le premier vendredi qui suit, de 20 h à 22 h, heure de l’Est américain, puis à nouveau le premier samedi qui suit, de 14 h à 16 h, heure de l’Est. C’est la même soirée Spy Talk les deux jours : viens à l’une ou aux deux.',
      },
      'pt-BR': {
        title: 'Noite de Estreia',
        body: 'A primeira Noite de Jogos depois do lançamento completo acontece duas vezes: na primeira sexta depois dele, das 20h às 22h no horário do leste dos EUA, e de novo no primeiro sábado depois dele, das 14h às 16h no horário do leste. É a mesma noite de Spy Talk nos dois dias: venha a uma ou às duas.',
      },
      id: {
        title: 'Malam Pembukaan',
        body: 'Malam Permainan pertama setelah peluncuran penuh digelar dua kali: Jumat pertama setelahnya, pukul 20.00–22.00 waktu bagian timur AS, dan sekali lagi Sabtu pertama setelahnya, pukul 14.00–16.00 waktu bagian timur AS. Keduanya malam Spy Talk yang sama, jadi pilih salah satu atau main di keduanya.',
      },
      'zh-Hans': {
        title: '首映之夜',
        body: '正式上线后的第一场游戏之夜共两场：正式上线后的第一个周五美国东部时间晚上 8 点至 10 点，以及第一个周六美国东部时间下午 2 点至 4 点。两场是同一场 Spy Talk 之夜，任选一场或两场都来。',
      },
      hi: {
        title: 'ओपनिंग नाइट',
        body: 'पूर्ण लॉन्च के बाद की पहली गेम नाइट दो बार होगी: उसके बाद के पहले शुक्रवार को अमेरिकी ईस्टर्न टाइम के मुताबिक रात 8 से 10 बजे तक, और फिर उसके बाद के पहले शनिवार को दोपहर 2 से 4 बजे तक (ईस्टर्न टाइम)। दोनों दिन वही Spy Talk नाइट है, तो कोई भी एक चुनें या दोनों खेलें।',
      },
      ar: {
        title: 'ليلة الافتتاح',
        body: 'أول ليلة ألعاب بعد الإطلاق الكامل تُقام مرتين: يوم الجمعة الأول بعده، من 8 إلى 10 مساءً بتوقيت شرق الولايات المتحدة، ومرة أخرى يوم السبت الأول بعده، من 2 إلى 4 عصرًا بتوقيت شرق الولايات المتحدة. هي ليلة Spy Talk نفسها في اليومين، فيمكن اختيار إحداهما أو اللعب في الاثنتين.',
      },
      bn: {
        title: 'উদ্বোধনী রাত',
        body: 'অফিশিয়াল লঞ্চের পর প্রথম গেম নাইট হবে দুবার: তার পরের প্রথম শুক্রবার, মার্কিন ইস্টার্ন টাইম রাত 8টা থেকে 10টা, আবার তার পরের প্রথম শনিবার, ইস্টার্ন টাইম দুপুর 2টা থেকে বিকেল 4টা। দুই দিনই একই Spy Talk রাত, তাই যেকোনো একটিতে আসুন বা দুটোতেই খেলুন।',
      },
    },
  },
  {
    id: 'beta-2',
    date: 'November 12, 2026',
    text: {
      en: {
        title: 'Beta 2',
        body: 'Our second live playtest ran on Thursday, November 12, 7 to 8 PM Eastern. Thank you to everyone who played and sent us bugs and ideas.',
      },
      ru: {
        title: 'Бета 2',
        body: 'Второй живой плейтест прошёл в четверг, 12 ноября, с 19:00 до 20:00 по восточному времени США. Спасибо всем, кто играл и присылал нам ошибки и идеи.',
      },
      es: {
        title: 'Beta 2',
        body: 'Nuestra segunda prueba de juego en vivo fue el jueves 12 de noviembre, de 7 a 8 p. m., hora del Este de EE. UU. Gracias a todos los que jugaron y nos enviaron errores e ideas.',
      },
      fr: {
        title: 'Bêta 2',
        body: 'Notre deuxième test de jeu en direct a eu lieu le jeudi 12 novembre, de 19 h à 20 h, heure de l’Est américain. Merci à tous ceux qui ont joué et nous ont envoyé des bugs et des idées.',
      },
      'pt-BR': {
        title: 'Beta 2',
        body: 'Nosso segundo teste de jogo ao vivo foi na quinta-feira, 12 de novembro, das 19h às 20h no horário do leste dos EUA. Obrigado a todo mundo que jogou e mandou bugs e ideias.',
      },
      id: {
        title: 'Beta 2',
        body: 'Playtest langsung kedua kami berlangsung pada Kamis, 12 November, pukul 19.00–20.00 waktu bagian timur AS. Terima kasih untuk semua yang bermain dan mengirim laporan bug serta ide.',
      },
      'zh-Hans': {
        title: '第 2 轮内测',
        body: '第二次线上试玩已于 11 月 12 日（星期四）美国东部时间晚上 7 点至 8 点进行。感谢每一位参与并向我们反馈问题和点子的玩家。',
      },
      hi: {
        title: 'बीटा 2',
        body: 'हमारा दूसरा लाइव प्लेटेस्ट गुरुवार, 12 नवंबर को अमेरिकी ईस्टर्न टाइम के मुताबिक शाम 7 से 8 बजे तक हुआ। खेलने और हमें बग व आइडिया भेजने वाले सभी लोगों का शुक्रिया।',
      },
      ar: {
        title: 'بيتا 2',
        body: 'أُقيم اختبار اللعب المباشر الثاني يوم الخميس 12 نوفمبر، من 7 إلى 8 مساءً بتوقيت شرق الولايات المتحدة. شكرًا لكل من لعب وأرسل لنا الأخطاء والأفكار.',
      },
      bn: {
        title: 'বিটা 2',
        body: 'আমাদের দ্বিতীয় লাইভ প্লেটেস্ট হয়েছে বৃহস্পতিবার, 12 নভেম্বর, মার্কিন ইস্টার্ন টাইম সন্ধ্যা 7টা থেকে 8টা। যাঁরা খেলেছেন এবং আমাদের বাগ ও আইডিয়া পাঠিয়েছেন, সবাইকে ধন্যবাদ।',
      },
    },
  },
  {
    id: 'beta-1',
    date: 'October 29, 2026',
    text: {
      en: { title: 'Beta 1', body: 'Our first live playtest ran on Thursday, October 29.' },
      ru: { title: 'Бета 1', body: 'Первый живой плейтест прошёл в четверг, 29 октября.' },
      es: { title: 'Beta 1', body: 'Nuestra primera prueba de juego en vivo fue el jueves 29 de octubre.' },
      fr: { title: 'Bêta 1', body: 'Notre premier test de jeu en direct a eu lieu le jeudi 29 octobre.' },
      'pt-BR': { title: 'Beta 1', body: 'Nosso primeiro teste de jogo ao vivo foi na quinta-feira, 29 de outubro.' },
      id: { title: 'Beta 1', body: 'Playtest langsung pertama kami berlangsung pada Kamis, 29 Oktober.' },
      'zh-Hans': { title: '第 1 轮内测', body: '第一次线上试玩已于 10 月 29 日（星期四）进行。' },
      hi: { title: 'बीटा 1', body: 'हमारा पहला लाइव प्लेटेस्ट गुरुवार, 29 अक्टूबर को हुआ।' },
      ar: { title: 'بيتا 1', body: 'أُقيم اختبار اللعب المباشر الأول يوم الخميس 29 أكتوبر.' },
      bn: { title: 'বিটা 1', body: 'আমাদের প্রথম লাইভ প্লেটেস্ট হয়েছে বৃহস্পতিবার, 29 অক্টোবর।' },
    },
  },
]

/** Every entry, with the past-tense text of an entry that has one (textDone) once the reset has run (RESET_DONE, reset-done-1128). Off = the entries as written. */
export const NEWS: NewsEntry[] = RESET_DONE ? ALL_ENTRIES.map((e) => (e.textDone ? { ...e, text: { ...e.text, ...e.textDone } } : e)) : ALL_ENTRIES
