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

import { LIVE, RESET_DONE } from '../lib/legalRelease'

/** The site's ten languages (src/i18n/languages.ts). */
export type NewsLang = 'en' | 'es' | 'ru' | 'zh-Hans' | 'hi' | 'ar' | 'fr' | 'bn' | 'pt-BR' | 'id'

export interface NewsText {
  title: string
  body: string
  /** Optional short points shown as a list under the body (an update's changes, one line each). */
  points?: string[]
}

export interface NewsLink {
  /** A page of this site ('/roadmap', '/support#browser-play') or a full address ('https://…', opens in a new tab). */
  to: string
  label: { en: string } & Partial<Record<NewsLang, string>>
}

export interface NewsEntry {
  id: string
  /** 'stores': listed only while the site sends people to the stores (STORES_OPEN, src/lib/legalRelease.ts: the launch flip or the early store release). */
  gate?: 'stores' | 'news222'
  date: string
  /** True: the page shows no date for this entry (date still places it in the list). */
  undated?: boolean
  endDate?: string
  links?: NewsLink[]
  text: { en: NewsText } & Partial<Record<NewsLang, NewsText>>
  /** reset-done-1128: the same entry told in the past tense once the reset has run (RESET_DONE, LIVE.resetDone): NEWS below swaps it in. A language missing here keeps its `text`. */
  textDone?: { en: NewsText } & Partial<Record<NewsLang, NewsText>>
  /** SITE-WEBCLOSE-GAPS-1206: the text shown until the launch flip (LIVE.launchSite), so a Coming up card never says "is out". NEWS below swaps it in while launchSite is off. A language missing here keeps its `text`. */
  textAhead?: { en: NewsText } & Partial<Record<NewsLang, NewsText>>
}

const DISCORD = 'https://www.spysocial.app/discord'

const ALL_ENTRIES: NewsEntry[] = [
  {
    // Full launch (RELEASE-POSTS 12:45, `release drafts ok` GIVEN): DISCORD-RELEASE-DRAFTS-1204 Entry A, English verbatim; RU = the draft's RU line. No AI chat translation, no browser-play point (TUE-DRYREAD #22). Undated: no launch date in player text.
    id: 'full-launch',
    date: 'December 8, 2026',
    undated: true,
    text: {
      en: {
        title: 'SpySocial is out now',
        body: 'The full launch is here. Play online, climb the ranks and make your agent yours.',
        points: [
          'Play online in public rooms or with friends',
          'Membership unlocks Practice Games and more',
          'Trade items in the Black Market',
        ],
      },
      ru: {
        title: 'SpySocial вышла',
        body: 'SpySocial вышла: играйте онлайн, обменивайтесь предметами на «Чёрном рынке» и занимайтесь в «Тренировке» с подпиской.',
      },
    },
  },
  {
    // S28 app update (OTA Mon Dec 7). Owner word `news ok` (MON-LOG 00:15) on the Open Items card "Update: fixes and polish" = S28-PLAYER-NOTE-DRAFT-1206 (a), English verbatim. Push only after S28 R1 is published and only if the R1 tip holds g10 320d68fd4d + d5747dfa85 (bullets 2-3). No body line on the approved card.
    id: 'update-dec-7',
    date: 'December 7, 2026',
    text: {
      en: {
        title: 'Update: fixes and polish',
        body: '',
        points: [
          'Fixed: new players no longer see the wrong card flash for a moment on Home when the app opens.',
          'Fixed: with a large phone text size, the break screen buttons and the vote panel now fit all their words.',
          'Fixed: a false “Failed to update ready status” message after tapping Ready twice.',
          'Fixed: on the update screen, Check Again now tells you when you are offline.',
          'Fixed: the trade pause message now shows the end time as well as the date.',
          'Fixed: small phones no longer clip the Welcome logo or the tutorial cards.',
          'Fixed: Arabic chat lines with @mentions and question marks no longer flip around.',
          'Fixed: the lobby no longer pops up the translate card on its own; it still asks when you find a game.',
          'Fixed: on PC, top bar tab names in Russian are shortened with “...” instead of losing their names.',
          'Russian text fixes.',
        ],
      },
      ru: {
        title: 'Обновление: исправления и доработки',
        body: '',
        points: [
          'Исправлено: у новых игроков при открытии приложения на «Главной» больше не мелькает на мгновение не та карточка.',
          'Исправлено: при крупном шрифте на телефоне кнопки на экране паузы в рисовании и панель голосования теперь вмещают весь текст.',
          'Исправлено: ложное сообщение «Не удалось обновить статус готовности» после двойного нажатия кнопки готовности.',
          'Исправлено: на экране обновления кнопка «Проверить снова» теперь сообщает, если нет подключения к интернету.',
          'Исправлено: в сообщении о блокировке обменов теперь указана не только дата, но и время окончания.',
          'Исправлено: на маленьких телефонах больше не обрезаются логотип на экране приветствия и карточки обучения.',
          'Исправлено: в арабских строках чата с @упоминаниями и вопросительными знаками символы больше не перескакивают на другую сторону.',
          'Исправлено: в лобби больше не появляется само по себе предложение перевода; при поиске игры приложение, как и раньше, спрашивает о переводе.',
          'Исправлено: на ПК русские названия вкладок в верхней панели теперь сокращаются многоточием («...»), а не пропадают.',
          'Исправления в русских текстах.',
        ],
      },
      es: {
        title: 'Actualización: correcciones y mejoras',
        body: '',
        points: [
          'Corregido: los jugadores nuevos ya no ven por un momento la tarjeta equivocada en Inicio al abrir la app.',
          'Corregido: con un tamaño de texto grande en el teléfono, los botones de la pantalla de la pausa de dibujo y el panel de votación ahora muestran todo su texto.',
          'Corregido: un falso mensaje “No se pudo actualizar el estado de preparación” después de tocar Listo dos veces.',
          'Corregido: en la pantalla de actualización, Verificar de nuevo ahora te avisa cuando no tienes conexión.',
          'Corregido: el mensaje de bloqueo de intercambios ahora muestra la hora de fin además de la fecha.',
          'Corregido: en teléfonos pequeños ya no se cortan el logo de la pantalla de bienvenida ni las tarjetas del tutorial.',
          'Corregido: las líneas del chat en árabe con @menciones y signos de interrogación ya no se desordenan.',
          'Corregido: el lobby ya no abre por su cuenta la tarjeta de traducción; sigue preguntando cuando buscas una partida.',
          'Corregido: en PC, los nombres de las pestañas de la barra superior en ruso se acortan con “...” en lugar de perder su nombre.',
          'Correcciones en los textos en ruso.',
        ],
      },
      fr: {
        title: 'Mise à jour : corrections et finitions',
        body: '',
        points: [
          'Corrigé : les nouveaux joueurs ne voient plus la mauvaise carte s’afficher un instant sur l’Accueil à l’ouverture de l’app.',
          'Corrigé : avec une grande taille de texte sur le téléphone, les boutons de l’écran de la Pause dessin et le panneau de vote affichent maintenant tout leur texte.',
          'Corrigé : un faux message « Impossible de mettre à jour ton statut » après avoir touché deux fois Prêt.',
          'Corrigé : sur l’écran de mise à jour, Vérifier à nouveau t’indique maintenant quand tu es hors ligne.',
          'Corrigé : le message de verrouillage des échanges affiche maintenant l’heure de fin en plus de la date.',
          'Corrigé : sur les petits téléphones, le logo de l’écran de bienvenue et les cartes du tutoriel ne sont plus coupés.',
          'Corrigé : les messages du chat en arabe avec des @mentions et des points d’interrogation ne s’affichent plus dans le désordre.',
          'Corrigé : le salon n’ouvre plus tout seul la carte de traduction ; elle est toujours proposée quand tu cherches une partie.',
          'Corrigé : sur PC, les noms des onglets de la barre du haut en russe sont abrégés avec « ... » au lieu de perdre leur nom.',
          'Corrections des textes en russe.',
        ],
      },
      'pt-BR': {
        title: 'Atualização: correções e ajustes',
        body: '',
        points: [
          'Corrigido: novos jogadores não veem mais o cartão errado piscar por um instante no Início quando o app abre.',
          'Corrigido: com o texto do celular em tamanho grande, os botões da tela da pausa no desenho e o painel de votação agora mostram todo o texto.',
          'Corrigido: uma falsa mensagem “Não foi possível atualizar seu status” depois de tocar duas vezes em Pronto.',
          'Corrigido: na tela de atualização, Verificar de novo agora avisa quando você está offline.',
          'Corrigido: a mensagem de bloqueio de trocas agora mostra o horário de término, além da data.',
          'Corrigido: celulares pequenos não cortam mais o logo da tela de boas-vindas nem os cartões do tutorial.',
          'Corrigido: mensagens do chat em árabe com @menções e pontos de interrogação não ficam mais embaralhadas.',
          'Corrigido: o lobby não abre mais sozinho o cartão de tradução; ele ainda pergunta quando você procura uma partida.',
          'Corrigido: no PC, os nomes das abas da barra superior em russo são encurtados com “...” em vez de perderem o nome.',
          'Correções nos textos em russo.',
        ],
      },
      id: {
        title: 'Pembaruan: perbaikan dan penyempurnaan',
        body: '',
        points: [
          'Diperbaiki: pemain baru tidak lagi melihat kartu yang salah muncul sesaat di Beranda saat aplikasi dibuka.',
          'Diperbaiki: dengan ukuran teks besar di ponsel, tombol di layar jeda menggambar dan panel voting kini memuat semua teksnya.',
          'Diperbaiki: pesan keliru “Gagal memperbarui status siap” setelah mengetuk Siap dua kali.',
          'Diperbaiki: di layar pembaruan, Periksa lagi kini memberi tahu saat kamu offline.',
          'Diperbaiki: pesan kunci pertukaran kini menampilkan jam berakhirnya, bukan hanya tanggalnya.',
          'Diperbaiki: di ponsel kecil, logo layar sambutan dan kartu tutorial tidak lagi terpotong.',
          'Diperbaiki: baris obrolan berbahasa Arab dengan @mention dan tanda tanya tidak lagi terbalik urutannya.',
          'Diperbaiki: lobi tidak lagi memunculkan kartu terjemahan dengan sendirinya; kartu itu tetap muncul saat kamu mencari permainan.',
          'Diperbaiki: di PC, nama tab di bilah atas dalam bahasa Rusia dipendekkan dengan “...” alih-alih kehilangan namanya.',
          'Perbaikan teks bahasa Rusia.',
        ],
      },
      'zh-Hans': {
        title: '更新：问题修复与细节打磨',
        body: '',
        points: [
          '已修复：新玩家打开应用时，“首页”上不会再短暂闪现错误的卡片。',
          '已修复：手机字号调大时，绘画暂停界面的按钮和投票面板现在能完整显示文字。',
          '已修复：连点两次“准备”后误报“准备状态更新失败”。',
          '已修复：在更新界面，“再次检查”现在会在你离线时提示你。',
          '已修复：交易锁定的提示现在除了日期，也会显示结束时间。',
          '已修复：小屏手机上，欢迎界面的标志和教程卡片不再被截断。',
          '已修复：含有 @提及和问号的阿拉伯语聊天消息不再错乱。',
          '已修复：房间里不会再自行弹出翻译卡片；开始匹配时仍会询问。',
          '已修复：在 PC 上，顶栏的俄语标签名会用“...”缩略显示，不再丢失名称。',
          '俄语文字修正。',
        ],
      },
      hi: {
        title: 'अपडेट: सुधार और निखार',
        body: '',
        points: [
          'ठीक किया गया: ऐप खुलते समय नए खिलाड़ियों को होम पर अब पल भर के लिए गलत कार्ड नहीं दिखता।',
          'ठीक किया गया: फ़ोन में बड़े टेक्स्ट साइज़ पर स्केच ब्रेक स्क्रीन के बटन और वोट पैनल अब अपने पूरे शब्द दिखाते हैं।',
          'ठीक किया गया: “तैयार” पर दो बार टैप करने के बाद बेवजह दिखने वाला संदेश “तैयार होने की स्थिति अपडेट नहीं हो सकी”।',
          'ठीक किया गया: अपडेट स्क्रीन पर “फिर से जाँचें” अब ऑफ़लाइन होने पर आपको बताता है।',
          'ठीक किया गया: ट्रेडिंग लॉक का संदेश अब तारीख के साथ खत्म होने का समय भी दिखाता है।',
          'ठीक किया गया: छोटे फ़ोन पर वेलकम स्क्रीन का लोगो और ट्यूटोरियल कार्ड अब कटते नहीं हैं।',
          'ठीक किया गया: @मेंशन और प्रश्नचिह्न वाली अरबी चैट लाइनें अब उलट-पलट नहीं होतीं।',
          'ठीक किया गया: लॉबी अब अपने आप अनुवाद कार्ड नहीं खोलती; गेम ढूँढते समय यह अब भी पूछती है।',
          'ठीक किया गया: PC पर, ऊपर की बार में रूसी टैब नाम अब नाम खोने के बजाय “...” के साथ छोटे होकर दिखते हैं।',
          'रूसी टेक्स्ट में सुधार।',
        ],
      },
      ar: {
        title: 'تحديث: إصلاحات وتحسينات',
        body: '',
        points: [
          'تم الإصلاح: لم يعد اللاعبون الجدد يرون بطاقة خاطئة تظهر للحظة في «الرئيسية» عند فتح التطبيق.',
          'تم الإصلاح: مع حجم الخط الكبير في الهاتف، تعرض أزرار شاشة استراحة الرسم ولوحة التصويت الآن كل كلماتها.',
          'تم الإصلاح: رسالة خاطئة «تعذّر تحديث حالة الجاهزية» بعد الضغط على «جاهز» مرتين.',
          'تم الإصلاح: في شاشة التحديث، يخبركم زر «التحقق مجددًا» الآن عندما تكونون غير متصلين.',
          'تم الإصلاح: رسالة إيقاف المبادلة تعرض الآن وقت الانتهاء إلى جانب التاريخ.',
          'تم الإصلاح: لم تعد الهواتف الصغيرة تقصّ شعار شاشة الترحيب أو بطاقات الدرس التعليمي.',
          'تم الإصلاح: لم تعد أسطر الدردشة العربية التي فيها إشارات @ وعلامات استفهام تنقلب.',
          'تم الإصلاح: لم تعد الردهة تفتح بطاقة الترجمة من تلقاء نفسها؛ وما زالت تسأل عند البحث عن لعبة.',
          'تم الإصلاح: على الكمبيوتر، تُختصر أسماء علامات التبويب الروسية في الشريط العلوي بـ «...» بدل أن تختفي أسماؤها.',
          'إصلاحات في النصوص الروسية.',
        ],
      },
      bn: {
        title: 'আপডেট: সংশোধন ও ঘষামাজা',
        body: '',
        points: [
          'ঠিক করা হয়েছে: অ্যাপ খোলার সময় নতুন খেলোয়াড়রা হোম-এ আর এক মুহূর্তের জন্য ভুল কার্ড দেখেন না।',
          'ঠিক করা হয়েছে: ফোনে বড় লেখার আকারে স্কেচ বিরতির স্ক্রিনের বোতাম ও ভোট প্যানেলে এখন পুরো লেখা আঁটে।',
          'ঠিক করা হয়েছে: “প্রস্তুত”-এ দুবার ট্যাপ করার পর ভুয়া “প্রস্তুতির অবস্থা আপডেট করা যায়নি” বার্তা।',
          'ঠিক করা হয়েছে: আপডেট স্ক্রিনে “আবার দেখুন” আপনি অফলাইনে থাকলে এখন তা জানিয়ে দেয়।',
          'ঠিক করা হয়েছে: ট্রেড লকের বার্তা এখন তারিখের পাশাপাশি শেষ হওয়ার সময়ও দেখায়।',
          'ঠিক করা হয়েছে: ছোট ফোনে স্বাগত স্ক্রিনের লোগো ও টিউটোরিয়াল কার্ড আর কেটে যায় না।',
          'ঠিক করা হয়েছে: @মেনশন ও প্রশ্নচিহ্নসহ আরবি চ্যাটের লাইন আর উল্টে যায় না।',
          'ঠিক করা হয়েছে: লবি আর নিজে থেকে অনুবাদ কার্ড খোলে না; গেম খুঁজলে এখনও জিজ্ঞাসা করে।',
          'ঠিক করা হয়েছে: PC-তে উপরের বারে রুশ ট্যাবের নাম এখন হারিয়ে না গিয়ে “...” দিয়ে ছোট করে দেখানো হয়।',
          'রুশ লেখায় সংশোধন।',
        ],
      },
    },
  },
  {
    // App 2.2.1 on the stores (store What's New: WHATSNEW-221-1201). Dated the day it went out; one entry for the store version.
    id: 'app-221-dec-2',
    date: 'December 2, 2026',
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
        title: 'App update 2.2.1 is in the stores',
        body: 'Version 2.2.1 is out on iPhone and Android. Update in the App Store or Google Play.',
        points: [
          'Smoother play: Performance settings, with Big moments separate.',
          'Free chat translation on your phone, marked “Translated by your phone”, with Show original, and a clear note when your phone can’t translate yet.',
          'A tidier Home layout and spacing.',
          'Hold a player’s card to Report or Block, in any mode.',
          'One Sort & Filter sheet wherever items are listed, with a new Source filter.',
          'Match Found on top, and an optional Quick Open for Intercepts.',
          'Translation fixes and other bug fixes.',
        ],
      },
      ru: {
        title: 'Приложение 2.2.1 вышло в магазинах',
        body: 'Версия 2.2.1 уже доступна на iPhone и Android. Обновитесь в App Store или Google Play.',
        points: [
          'Игра плавнее: настройки производительности, «Яркие моменты» отдельно.',
          'Бесплатный перевод чата на телефоне с пометкой «Перевёл телефон» и кнопкой «Показать оригинал», а также понятная пометка, если телефон ещё не переводит.',
          'Главный экран выглядит аккуратнее.',
          'Удерживайте карточку игрока, чтобы пожаловаться или заблокировать, в любом режиме.',
          'Единое окно «Сортировка и фильтр» везде, где есть список предметов, и новый фильтр «Источник».',
          '«Игра найдена» поверх всего и необязательное «Быстрое открытие» перехватов.',
          'Исправлены переводы и другие ошибки.',
        ],
      },
      es: {
        title: 'La actualización 2.2.1 de la app ya está en las tiendas',
        body: 'La versión 2.2.1 ya está en iPhone y Android. Actualiza desde la App Store o Google Play.',
        points: [
          'Juego más fluido: Rendimiento, con Grandes momentos aparte.',
          'Traducción gratuita del chat en tu teléfono, marcada «Traducido por tu teléfono», con «Ver original», y un aviso claro si el teléfono aún no traduce.',
          'Inicio con mejor diseño y espaciado.',
          'Mantén pulsada la tarjeta de un jugador para Denunciar o Bloquear, en cualquier modo.',
          'Una sola hoja de Ordenar y filtrar donde haya objetos, con un nuevo filtro de Origen.',
          '«Partida encontrada» encima de todo, y Apertura rápida opcional para Intercepciones.',
          'Arreglos de traducción y otros fallos.',
        ],
      },
      fr: {
        title: 'La mise à jour 2.2.1 de l’appli est dans les stores',
        body: 'La version 2.2.1 est disponible sur iPhone et Android. Mets à jour depuis l’App Store ou Google Play.',
        points: [
          'Jeu plus fluide : Performances, avec Grands moments à part.',
          'Traduction gratuite du chat sur ton téléphone, marquée « Traduit par ton téléphone », avec « Voir l’original », et un message clair si ton téléphone ne traduit pas encore.',
          'Accueil : mise en page et espacement revus.',
          'Appui long sur la carte d’un joueur pour le signaler ou le bloquer, dans tous les modes.',
          'Une seule fenêtre Trier et filtrer pour tous les objets, avec un filtre Provenance.',
          '« Partie trouvée » au premier plan, et Ouverture rapide facultative des Interceptions.',
          'Traductions et bugs corrigés.',
        ],
      },
      'pt-BR': {
        title: 'A atualização 2.2.1 do app já está nas lojas',
        body: 'A versão 2.2.1 já está no iPhone e no Android. Atualize na App Store ou no Google Play.',
        points: [
          'Jogo mais fluido: Desempenho, com Grandes momentos à parte.',
          'Tradução gratuita do chat no seu celular, marcada “Traduzido pelo seu celular”, com “Ver original”, e um aviso claro se o celular ainda não traduz.',
          'Início com layout e espaçamento melhores.',
          'Segure o cartão de um jogador para Denunciar ou Bloquear, em qualquer modo.',
          'Uma só tela de Ordenar e filtrar onde houver itens, com novo filtro de Origem.',
          '“Partida encontrada” por cima, e Abertura rápida opcional de Interceptações.',
          'Correções de tradução e outros bugs.',
        ],
      },
      id: {
        title: 'Pembaruan aplikasi 2.2.1 sudah ada di toko',
        body: 'Versi 2.2.1 kini tersedia di iPhone dan Android. Perbarui lewat App Store atau Google Play.',
        points: [
          'Permainan lebih lancar: Performa, dengan Momen besar terpisah.',
          'Terjemahan chat gratis di ponselmu, bertanda “Diterjemahkan oleh ponselmu”, dengan “Lihat aslinya”, plus pesan jelas jika ponselmu belum bisa menerjemahkan.',
          'Beranda lebih rapi.',
          'Tekan lama kartu pemain untuk Laporkan atau Blokir, di mode apa pun.',
          'Satu lembar Urutkan & filter di semua daftar item, dengan filter Sumber baru.',
          '“Permainan ditemukan” di atas, dan Buka Cepat opsional untuk Sadapan.',
          'Perbaikan terjemahan dan bug lainnya.',
        ],
      },
      'zh-Hans': {
        title: '应用 2.2.1 版已上架',
        body: '2.2.1 版已在 iPhone 和 Android 上架。请到 App Store 或 Google Play 更新。',
        points: [
          '游戏更流畅：“性能”设置，“重要时刻”单独设置。',
          '聊天翻译现可直接在手机上免费完成，标有“由你的手机翻译”，并可“查看原文”；手机暂时无法翻译时会有明确提示。',
          '首页布局和间距更舒适。',
          '长按玩家卡片即可举报或拉黑，所有模式通用。',
          '所有物品列表统一使用“排序和筛选”面板，并新增“来源”筛选。',
          '“找到对局”提醒始终显示在最上层；设置中可选“快速开启”密函。',
          '修复翻译问题及其他问题。',
        ],
      },
      hi: {
        title: 'ऐप का अपडेट 2.2.1 स्टोर में आ गया है',
        body: 'वर्शन 2.2.1 iPhone और Android पर आ गया है। App Store या Google Play से अपडेट करें।',
        points: [
          'गेम ज़्यादा स्मूद: परफ़ॉर्मेंस, “बड़े पल” अलग से।',
          'चैट का मुफ़्त अनुवाद अब आपके फ़ोन पर, “आपके फ़ोन द्वारा अनुवादित” चिह्न और “मूल देखें” के साथ; फ़ोन अभी अनुवाद न कर सके तो साफ़ संदेश दिखता है।',
          'होम का लेआउट और दूरी बेहतर।',
          'किसी भी मोड में खिलाड़ी के कार्ड को देर तक दबाकर रिपोर्ट या ब्लॉक करें।',
          'जहाँ भी आइटम की सूची है, वहाँ एक ही “क्रम और फ़िल्टर” शीट, साथ में नया “स्रोत” फ़िल्टर।',
          '“मैच मिल गया” सबसे ऊपर; इंटरसेप्ट के लिए वैकल्पिक “क्विक ओपन”।',
          'अनुवाद सुधार व अन्य गड़बड़ियाँ ठीक कीं।',
        ],
      },
      ar: {
        title: 'تحديث التطبيق 2.2.1 متاح في المتاجر',
        body: 'الإصدار 2.2.1 متاح الآن على iPhone وAndroid. حدّثوا من App Store أو Google Play.',
        points: [
          'لعب أسلس: الأداء، مع «اللحظات الكبرى» منفصلة.',
          'ترجمة مجانية للدردشة على هاتفكم مباشرةً، بعلامة «تُرجمت بواسطة هاتفكم»، مع «عرض الأصل»، ورسالة واضحة إن تعذّرت الترجمة على هاتفكم بعد.',
          'تخطيط ومسافات أفضل للرئيسية.',
          'الضغط مطولًا على بطاقة لاعب للإبلاغ عنه أو حظره في أي وضع.',
          'نافذة «الترتيب والتصفية» واحدة في كل قائمة عناصر، مع تصفية «المصدر» الجديدة.',
          '«العثور على لعبة» في الأعلى، و«فتح سريع» اختياري لعمليات الاعتراض.',
          'إصلاحات للترجمة وأخطاء أخرى.',
        ],
      },
      bn: {
        title: 'অ্যাপের আপডেট 2.2.1 স্টোরে এসেছে',
        body: 'ভার্সন 2.2.1 এখন iPhone ও Android-এ পাওয়া যাচ্ছে। App Store বা Google Play থেকে আপডেট করুন।',
        points: [
          'খেলা আরও মসৃণ: পারফরম্যান্স, “বড় মুহূর্ত” আলাদা।',
          'চ্যাটের বিনামূল্যে অনুবাদ এখন আপনার ফোনেই, “আপনার ফোন দিয়ে অনূদিত” চিহ্নসহ, “মূল দেখুন” সহ; ফোন এখনো অনুবাদ করতে না পারলে স্পষ্ট বার্তা।',
          'হোমের লেআউট ও ফাঁক আরও পরিপাটি।',
          'যেকোনো মোডে খেলোয়াড়ের কার্ড চেপে ধরে রিপোর্ট বা ব্লক করুন।',
          'যেখানেই আইটেমের তালিকা, সেখানে একটাই “সাজান ও ফিল্টার” শিট, সঙ্গে নতুন “উৎস” ফিল্টার।',
          '“ম্যাচ পাওয়া গেছে” সবার উপরে; ইন্টারসেপ্টের জন্য ঐচ্ছিক “দ্রুত খোলা”।',
          'অনুবাদের উন্নতি ও অন্যান্য ত্রুটি ঠিক করা হয়েছে।',
        ],
      },
    },
  },
  {
    id: 'store-2-2-2',
    gate: 'stores',
    date: 'December 5, 2026',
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
        title: 'Version 2.2.2 is in the stores',
        body: 'Version 2.2.2 is now on the App Store and Google Play. Update SpySocial from your store to get it.',
        points: [
          'Each item shows where it came from, and the Vault and Rare Finds can filter by origin.', // O
          'Smoother updates: if a download stalls, the app tries again by itself.',
          'A clearer hint to tap the gift and claim your streak day.',
          'A tip the first time you pick a shape tool while drawing.',
          'Easier-to-read text on the blue screens.',
          'Other fixes and polish.',
        ],
      },
      ru: {
        title: 'Версия 2.2.2 уже в магазинах',
        body: 'Версия 2.2.2 вышла в App Store и Google Play. Чтобы её получить, обновите SpySocial в своём магазине приложений.',
        points: [
          'У каждого предмета указано, откуда он взялся, а в «Тайнике» и «Редких находках» можно фильтровать по происхождению.', // O
          'Обновления стали надёжнее: если загрузка зависла, приложение само повторяет попытку.',
          'Понятнее подсказка: нажмите на подарок, чтобы забрать награду за день серии.',
          'Подсказка при первом выборе фигуры во время рисования.',
          'Текст на синих экранах читается легче.',
          'Другие исправления и улучшения.',
        ],
      },
      es: {
        title: 'La versión 2.2.2 ya está en las tiendas',
        body: 'La versión 2.2.2 ya está en el App Store y en Google Play. Actualiza SpySocial desde tu tienda para tenerla.',
        points: [
          'Cada objeto muestra su procedencia, y en la Bóveda y Rarezas puedes filtrar por ella.', // O
          'Actualizaciones más fiables: si una descarga se detiene, la app lo vuelve a intentar sola.',
          'Una pista más clara para tocar el regalo y reclamar el día de tu racha.',
          'Un consejo la primera vez que eliges una forma mientras dibujas.',
          'Texto más fácil de leer en las pantallas azules.',
          'Otros arreglos y mejoras.',
        ],
      },
      fr: {
        title: 'La version 2.2.2 est sur les stores',
        body: 'La version 2.2.2 est disponible sur l’App Store et Google Play. Mets SpySocial à jour depuis ton store pour l’avoir.',
        points: [
          'Chaque objet indique son origine, et tu peux filtrer par origine dans le Coffre et les Trouvailles rares.', // O
          'Mises à jour plus fiables : si un téléchargement bloque, l’app réessaie toute seule.',
          'Un indice plus clair pour toucher le cadeau et récupérer ton jour de série.',
          'Un conseil la première fois que tu choisis une forme pendant ton tour de dessin.',
          'Texte plus lisible sur les écrans bleus.',
          'Autres corrections et améliorations.',
        ],
      },
      'pt-BR': {
        title: 'A versão 2.2.2 chegou às lojas',
        body: 'A versão 2.2.2 já está na App Store e no Google Play. Atualize o SpySocial pela sua loja para receber.',
        points: [
          'Cada item mostra sua procedência, e no Cofre e nos Achados raros você pode filtrar por ela.', // O
          'Atualizações mais confiáveis: se um download travar, o app tenta de novo sozinho.',
          'Uma dica mais clara para tocar no presente e resgatar o dia da sua sequência.',
          'Uma dica na primeira vez que você escolhe uma forma enquanto desenha.',
          'Texto mais fácil de ler nas telas azuis.',
          'Outras correções e melhorias.',
        ],
      },
      id: {
        title: 'Versi 2.2.2 sudah ada di toko',
        body: 'Versi 2.2.2 kini ada di App Store dan Google Play. Perbarui SpySocial dari tokomu untuk mendapatkannya.',
        points: [
          'Setiap item menunjukkan asalnya, dan di Brankas serta Temuan Langka kamu bisa memfilter menurut asal.', // O
          'Pembaruan lebih andal: jika unduhan macet, aplikasi mencoba lagi sendiri.',
          'Petunjuk lebih jelas untuk mengetuk hadiah dan mengambil hari Rentetan-mu.',
          'Tips saat pertama kali kamu memilih alat bentuk ketika menggambar.',
          'Teks lebih mudah dibaca di layar biru.',
          'Perbaikan dan penyempurnaan lainnya.',
        ],
      },
      'zh-Hans': {
        title: '2.2.2 版已上架',
        body: '2.2.2 版现已登陆 App Store 和 Google Play。在你的应用商店中更新 SpySocial 即可获取。',
        points: [
          '每件物品都会显示来历，在宝库和稀有珍品中还可按来历筛选。', // O
          '更新更稳：下载卡住时，应用会自动重试。',
          '更清晰的提示：点按礼物即可领取当天的连续游玩奖励。',
          '画画时第一次选择形状工具，会看到一条小提示。',
          '蓝色界面上的文字更易阅读。',
          '其他修复和优化。',
        ],
      },
      hi: {
        title: 'वर्ज़न 2.2.2 स्टोर में आ गया',
        body: 'वर्ज़न 2.2.2 अब App Store और Google Play पर है। इसे पाने के लिए अपने स्टोर से SpySocial अपडेट करें।',
        points: [
          'हर चीज़ अब बताती है कि वह कहाँ से आई, और तिजोरी व दुर्लभ चीज़ों में आप मूल के हिसाब से फ़िल्टर कर सकते हैं।', // O
          'अपडेट ज़्यादा भरोसेमंद: डाउनलोड अटक जाए तो ऐप खुद दोबारा कोशिश करता है।',
          'स्ट्रीक का दिन पाने के लिए गिफ़्ट पर टैप करने का संकेत अब ज़्यादा साफ़ है।',
          'ड्रॉ करते समय पहली बार शेप टूल चुनने पर एक सुझाव।',
          'नीली स्क्रीन पर टेक्स्ट पढ़ना आसान।',
          'अन्य सुधार और बेहतर अनुभव।',
        ],
      },
      ar: {
        title: 'الإصدار 2.2.2 في المتجرين',
        body: 'أصبح الإصدار 2.2.2 متاحًا على App Store وGoogle Play. حدّثوا SpySocial من متجركم للحصول عليه.',
        points: [
          'تعرض كل قطعة أصلها، ويمكنكم التصفية بحسب الأصل في الخزنة والنوادر.', // O
          'تحديثات أكثر موثوقية: إن تعثّر التنزيل، يعيد التطبيق المحاولة تلقائيًا.',
          'تلميح أوضح للضغط على الهدية والحصول على يوم السلسلة.',
          'نصيحة عند اختيار أداة الأشكال أول مرة أثناء الرسم.',
          'نص أسهل قراءةً على الشاشات الزرقاء.',
          'إصلاحات وتحسينات أخرى.',
        ],
      },
      bn: {
        title: 'ভার্সন 2.2.2 এখন স্টোরে',
        body: 'ভার্সন 2.2.2 এখন App Store ও Google Play-তে আছে। পেতে আপনার স্টোর থেকে SpySocial আপডেট করুন।',
        points: [
          'প্রতিটি জিনিস এখন তার উৎস দেখায়, আর ভল্ট ও দুর্লভ জিনিসে আপনি উৎস ধরে ফিল্টার করতে পারেন।', // O
          'আপডেট আরও নির্ভরযোগ্য: ডাউনলোড আটকে গেলে অ্যাপ নিজেই আবার চেষ্টা করে।',
          'টানা খেলার দিনের পুরস্কার নিতে উপহারে চাপার ইঙ্গিত এখন আরও স্পষ্ট।',
          'আঁকার সময় প্রথমবার শেপ টুল বেছে নিলে একটি টিপ।',
          'নীল স্ক্রিনে লেখা পড়া আরও সহজ।',
          'অন্যান্য ত্রুটি সংশোধন ও উন্নতি।',
        ],
      },
    },
  },
  {
    id: 'store-2-2-3',
    gate: 'stores',
    date: 'December 6, 2026',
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
        title: 'Version 2.2.3 is in the stores',
        body: 'Version 2.2.3 is now on the App Store and Google Play: faster to open, a new Spy Talk table and fewer stuck moments. Update SpySocial from your store to get it.',
        points: [
          'The app opens faster after the first launch.',
          'Spy Talk has a new look: a walnut frame around a green felt board.',
          'Tutorials: Back now asks to leave instead of getting stuck.',
          'After a bad connection, chats show a loader instead of "No messages yet", and you no longer see yourself as Away.',
          'New Close and Back buttons on every screen.',
          'Other fixes and polish.',
        ],
      },
      ru: {
        title: 'Версия 2.2.3 уже в магазинах',
        body: 'Версия 2.2.3 вышла в App Store и Google Play: приложение быстрее открывается, у Spy Talk новый вид стола, меньше зависаний. Чтобы её получить, обновите SpySocial в своём магазине приложений.',
        points: [
          'Приложение быстрее открывается после первого запуска.',
          'У Spy Talk новый вид: ореховая рамка вокруг зелёного сукна.',
          'Обучение: «Назад» теперь спрашивает, выйти ли, а не зависает.',
          'После перебоев со связью в чатах показывается загрузка вместо «Пока нет сообщений», а вы больше не видите себя со статусом «Офлайн».',
          'Новые кнопки «Закрыть» и «Назад» на всех экранах.',
          'Другие исправления и улучшения.',
        ],
      },
      es: {
        title: 'La versión 2.2.3 ya está en las tiendas',
        body: 'La versión 2.2.3 ya está en el App Store y en Google Play: se abre más rápido, tiene una mesa nueva en Spy Talk y menos bloqueos. Actualiza SpySocial desde tu tienda para tenerla.',
        points: [
          'La app se abre más rápido después del primer inicio.',
          'Spy Talk estrena look: un marco de nogal alrededor de un tablero de fieltro verde.',
          'Tutoriales: Atrás ahora pregunta si quieres salir, en vez de quedarse bloqueado.',
          'Tras una mala conexión, los chats muestran un indicador de carga en vez de «Aún no hay mensajes», y ya no te ves como «Ausente».',
          'Botones nuevos de Cerrar y Atrás en todas las pantallas.',
          'Otros arreglos y mejoras.',
        ],
      },
      fr: {
        title: 'La version 2.2.3 est sur les stores',
        body: 'La version 2.2.3 est disponible sur l’App Store et Google Play : elle s’ouvre plus vite, Spy Talk a une nouvelle table et il y a moins de blocages. Mets SpySocial à jour depuis ton store pour l’avoir.',
        points: [
          'L’app s’ouvre plus vite après le premier lancement.',
          'Spy Talk change de look : un cadre en noyer autour d’un plateau en feutre vert.',
          'Tutoriels : « Retour » demande maintenant si tu veux quitter, au lieu de rester bloqué.',
          'Après une mauvaise connexion, les discussions affichent un chargement au lieu de « Aucun message pour l\'instant », et tu ne te vois plus comme « Pas là ».',
          'Nouveaux boutons Fermer et Retour sur tous les écrans.',
          'Autres corrections et améliorations.',
        ],
      },
      'pt-BR': {
        title: 'A versão 2.2.3 chegou às lojas',
        body: 'A versão 2.2.3 já está na App Store e no Google Play: abre mais rápido, tem uma mesa nova no Spy Talk e menos travamentos. Atualize o SpySocial pela sua loja para receber.',
        points: [
          'O app abre mais rápido depois da primeira vez.',
          'O Spy Talk ganhou visual novo: uma moldura de nogueira em volta de um tampo de feltro verde.',
          'Tutoriais: Voltar agora pergunta se você quer sair, em vez de travar.',
          'Depois de uma conexão ruim, os chats mostram um carregamento em vez de “Nenhuma mensagem ainda”, e você não se vê mais como “Ausente”.',
          'Novos botões Fechar e Voltar em todas as telas.',
          'Outras correções e melhorias.',
        ],
      },
      id: {
        title: 'Versi 2.2.3 sudah ada di toko',
        body: 'Versi 2.2.3 kini ada di App Store dan Google Play: lebih cepat dibuka, meja baru di Spy Talk, dan lebih sedikit momen macet. Perbarui SpySocial dari tokomu untuk mendapatkannya.',
        points: [
          'Aplikasi terbuka lebih cepat setelah peluncuran pertama.',
          'Spy Talk tampil baru: bingkai kayu walnut di sekeliling papan felt hijau.',
          'Tutorial: tombol Kembali kini menanyakan apakah mau keluar, bukan macet.',
          'Setelah koneksi buruk, obrolan menampilkan indikator memuat, bukan “Belum ada pesan”, dan kamu tidak lagi melihat dirimu sebagai “Tak aktif”.',
          'Tombol Tutup dan Kembali baru di setiap layar.',
          'Perbaikan dan penyempurnaan lainnya.',
        ],
      },
      'zh-Hans': {
        title: '2.2.3 版已上架',
        body: '2.2.3 版现已登陆 App Store 和 Google Play：打开更快，Spy Talk 换上新牌桌，卡住的情况更少。在你的应用商店中更新 SpySocial 即可获取。',
        points: [
          '首次启动后，应用打开更快。',
          'Spy Talk 焕然一新：绿色毡面桌板，外围是胡桃木边框。',
          '教程：点“返回”现在会询问是否退出，不会再卡住。',
          '网络不好之后，聊天会显示加载动画而不是“还没有消息”，你也不会再看到自己显示为“暂离”。',
          '每个界面都有全新的“关闭”和“返回”按钮。',
          '其他修复和优化。',
        ],
      },
      hi: {
        title: 'वर्ज़न 2.2.3 स्टोर में आ गया',
        body: 'वर्ज़न 2.2.3 अब App Store और Google Play पर है: ऐप ज़्यादा तेज़ खुलता है, Spy Talk में नई टेबल है और अटकने के मौके कम हैं। इसे पाने के लिए अपने स्टोर से SpySocial अपडेट करें।',
        points: [
          'पहले लॉन्च के बाद ऐप अब ज़्यादा तेज़ी से खुलता है।',
          'Spy Talk का नया लुक: हरे फ़ेल्ट बोर्ड के चारों ओर अखरोट की लकड़ी का फ़्रेम।',
          'ट्यूटोरियल: “वापस” अब अटकने के बजाय पूछता है कि बाहर निकलना है या नहीं।',
          'खराब कनेक्शन के बाद चैट में “अभी कोई मैसेज नहीं” की जगह लोडर दिखता है, और आप खुद को “गैरहाज़िर” नहीं देखते।',
          'हर स्क्रीन पर नए “बंद करें” और “वापस” बटन।',
          'अन्य सुधार और बेहतर अनुभव।',
        ],
      },
      ar: {
        title: 'الإصدار 2.2.3 في المتجرين',
        body: 'أصبح الإصدار 2.2.3 متاحًا على App Store وGoogle Play: فتح أسرع، وطاولة جديدة في Spy Talk، ولحظات تعليق أقل. حدّثوا SpySocial من متجركم للحصول عليه.',
        points: [
          'يفتح التطبيق بشكل أسرع بعد أول تشغيل.',
          'مظهر جديد لـ Spy Talk: إطار من خشب الجوز حول لوح من اللباد الأخضر.',
          'التدريبات: زر «رجوع» يسألكم الآن إن كنتم تريدون الخروج بدل أن يعلق.',
          'بعد ضعف الاتصال تعرض الدردشات مؤشر تحميل بدل «لا رسائل بعد»، ولن تروا أنفسكم بحالة «غياب» بعد الآن.',
          'أزرار «إغلاق» و«رجوع» جديدة في كل شاشة.',
          'إصلاحات وتحسينات أخرى.',
        ],
      },
      bn: {
        title: 'ভার্সন 2.2.3 এখন স্টোরে',
        body: 'ভার্সন 2.2.3 এখন App Store ও Google Play-তে আছে: অ্যাপ আরও দ্রুত খোলে, Spy Talk-এ নতুন টেবিল, আর আটকে যাওয়া কম। পেতে আপনার স্টোর থেকে SpySocial আপডেট করুন।',
        points: [
          'প্রথমবারের পর অ্যাপ এখন আরও দ্রুত খোলে।',
          'Spy Talk-এর নতুন চেহারা: সবুজ ফেল্ট বোর্ডের চারপাশে আখরোট কাঠের ফ্রেম।',
          'টিউটোরিয়াল: “ফিরে যান” এখন আটকে যাওয়ার বদলে জিজ্ঞেস করে বেরোতে চান কি না।',
          'খারাপ সংযোগের পরে চ্যাটে “এখনো কোনো মেসেজ নেই”-র বদলে লোডার দেখায়, আর আপনি নিজেকে “অনুপস্থিত” হিসেবে দেখেন না।',
          'প্রতিটি স্ক্রিনে নতুন “বন্ধ করুন” ও “ফিরে যান” বোতাম।',
          'অন্যান্য ত্রুটি সংশোধন ও উন্নতি।',
        ],
      },
    },
  },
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
      es: {
        title: 'Actualización de la app: nueva pantalla de bienvenida y actualizaciones más fluidas',
        body: 'Una nueva pantalla de bienvenida da a los jugadores nuevos y a los que vuelven su propia entrada, y el registro ahora comprueba tu nombre de usuario mientras escribes. Cuando hay una actualización lista, una ventana ofrece Actualizar ahora, y Ajustes muestra “Tienes la última versión”. Antes de tu primera partida en línea juegas un tutorial corto, y el tutorial de Spy Sketch tiene dos consejos nuevos sobre las herramientas. Consejos breves en la Bóveda explican las intercepciones y el canje. La versión web también tiene la nueva pantalla de bienvenida.',
      },
      fr: {
        title: 'Mise à jour de l’app : nouvel écran de bienvenue et mises à jour plus fluides',
        body: 'Un nouvel écran de bienvenue donne aux nouveaux joueurs et à ceux qui reviennent leur propre entrée, et l’inscription vérifie maintenant ton nom d’utilisateur pendant que tu le tapes. Quand une mise à jour est prête, une fenêtre propose Mettre à jour, et Réglages affiche « Ton appli est à jour ». Avant ta première partie en ligne, tu joues un court tutoriel, et le tutoriel de Spy Sketch a deux nouvelles astuces sur les outils. De courtes astuces dans le Coffre expliquent les interceptions et la fusion. La version web a aussi le nouvel écran de bienvenue.',
      },
      'pt-BR': {
        title: 'Atualização do app: nova tela de boas-vindas e atualizações mais suaves',
        body: 'Uma nova tela de boas-vindas dá a quem chega e a quem volta uma entrada própria, e o cadastro agora confere seu nome de usuário enquanto você digita. Quando uma atualização está pronta, uma janela oferece Atualizar agora, e Configurações mostra “Você está com a versão mais recente”. Antes da sua primeira partida online você joga um tutorial curto, e o tutorial do Spy Sketch ganhou duas dicas novas sobre as ferramentas. Dicas curtas no Cofre explicam as interceptações e a fusão. A versão web também tem a nova tela de boas-vindas.',
      },
      id: {
        title: 'Pembaruan aplikasi: layar sambutan baru dan pembaruan yang lebih mulus',
        body: 'Layar sambutan baru memberi pemain baru dan pemain yang kembali pintu masuk masing-masing, dan pendaftaran sekarang memeriksa nama penggunamu saat kamu mengetik. Saat pembaruan siap, jendela pop-up menawarkan Perbarui sekarang, dan Pengaturan menampilkan “Aplikasimu sudah versi terbaru”. Sebelum permainan online pertamamu, kamu memainkan tutorial singkat, dan tutorial Spy Sketch punya dua tips alat baru. Tips singkat di Brankas menjelaskan sadapan dan tukar tambah. Versi web juga punya layar sambutan baru.',
      },
      'zh-Hans': {
        title: '应用更新：全新欢迎界面，更新更顺畅',
        body: '全新的欢迎界面为新玩家和回归玩家各自准备了入口，注册时也会在你输入的同时检查用户名。有更新可用时，会弹出“立即更新”的提示，设置里会显示“已是最新版本”。第一次在线对局前，你会先玩一个简短的教程；Spy Sketch 教程新增了两条工具提示。宝库里的简短提示会解释密函和合成升级。网页版也换上了新的欢迎界面。',
      },
      hi: {
        title: 'ऐप अपडेट: नई वेलकम स्क्रीन और आसान अपडेट',
        body: 'नई वेलकम स्क्रीन नए और लौटने वाले खिलाड़ियों को अपना-अपना रास्ता देती है, और साइन-अप अब टाइप करते समय ही आपका यूज़रनेम जाँचता है। अपडेट तैयार होने पर एक पॉप-अप “अभी अपडेट करें” दिखाता है, और सेटिंग्स में “आपका ऐप अप-टू-डेट है” दिखता है। पहले ऑनलाइन गेम से पहले आप एक छोटा ट्यूटोरियल खेलते हैं, और Spy Sketch ट्यूटोरियल में टूल के दो नए टिप हैं। तिजोरी में छोटे टिप इंटरसेप्ट और ट्रेड-अप समझाते हैं। वेब वर्ज़न में भी नई वेलकम स्क्रीन है।',
      },
      ar: {
        title: 'تحديث التطبيق: شاشة ترحيب جديدة وتحديثات أسلس',
        body: 'تمنح شاشة الترحيب الجديدة اللاعبين الجدد والعائدين مدخلًا خاصًا بكل منهم، ويتحقق التسجيل الآن من اسم المستخدم أثناء الكتابة. عندما يجهز تحديث، تعرض نافذة منبثقة «التحديث الآن»، وتُظهر الإعدادات «لديكم أحدث إصدار». قبل أول لعبة عبر الإنترنت تلعبون درسًا تعليميًا قصيرًا، وفي الدرس التعليمي لـ Spy Sketch نصيحتان جديدتان عن الأدوات. وتشرح نصائح قصيرة في الخزنة الملفات والمقايضة. ونسخة الويب فيها شاشة الترحيب الجديدة أيضًا.',
      },
      bn: {
        title: 'অ্যাপ আপডেট: নতুন ওয়েলকাম স্ক্রিন আর আরও মসৃণ আপডেট',
        body: 'নতুন ওয়েলকাম স্ক্রিন নতুন আর ফিরে আসা খেলোয়াড়দের আলাদা পথ দেয়, আর সাইন-আপ এখন টাইপ করার সময়ই আপনার ইউজারনেম যাচাই করে। আপডেট তৈরি হলে একটি পপ-আপ “এখনই আপডেট করুন” দেখায়, আর সেটিংসে দেখা যায় “আপনার অ্যাপ আপ-টু-ডেট আছে”। প্রথম অনলাইন গেমের আগে আপনি একটি ছোট টিউটোরিয়াল খেলেন, আর Spy Sketch টিউটোরিয়ালে টুলের দুটি নতুন টিপ আছে। ভল্টের ছোট টিপগুলো ইন্টারসেপ্ট আর ট্রেড-আপ বোঝায়। ওয়েব ভার্সনেও নতুন ওয়েলকাম স্ক্রিন আছে।',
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
      es: {
        title: 'Las partidas de práctica vienen con la membresía',
        body: 'Las partidas de práctica ahora están incluidas en todas las membresías. Entrena tus habilidades cuando quieras.',
      },
      fr: {
        title: 'Les parties d’entraînement viennent avec le statut de membre',
        body: 'Les parties d’entraînement sont maintenant incluses avec chaque statut de membre. Entraîne-toi quand tu veux.',
      },
      'pt-BR': {
        title: 'As partidas de treino vêm com o plano de membro',
        body: 'As partidas de treino agora estão incluídas em todos os planos de membro. Treine suas habilidades quando quiser.',
      },
      id: {
        title: 'Permainan Latihan kini termasuk dalam keanggotaan',
        body: 'Permainan Latihan sekarang termasuk dalam setiap keanggotaan. Latih kemampuanmu kapan saja.',
      },
      'zh-Hans': {
        title: '练习赛现已包含在会员中',
        body: '练习赛现已包含在所有会员方案中。随时都能练练手。',
      },
      hi: {
        title: 'प्रैक्टिस गेम अब मेंबरशिप के साथ',
        body: 'प्रैक्टिस गेम अब हर मेंबरशिप में शामिल हैं। जब चाहें, अपना हुनर निखारें।',
      },
      ar: {
        title: 'ألعاب التدريب مع العضوية',
        body: 'أصبحت ألعاب التدريب مشمولة في كل عضوية. درّبوا مهاراتكم متى شئتم.',
      },
      bn: {
        title: 'প্র্যাকটিস গেম এখন সদস্যপদের সঙ্গে',
        body: 'প্র্যাকটিস গেম এখন প্রতিটি সদস্যপদে অন্তর্ভুক্ত। যখন খুশি নিজের দক্ষতা ঝালিয়ে নিন।',
      },
    },
  },
  {
    // Updates this week (phone updates Dec 1-2 + the web). Dated Dec 1 and undated so it sits under Earlier, on top of the
    // Dec 1 entries, and never takes a Coming up place on Home. Points marked S14 went out with the Dec 2 night update.
    id: 'updates-this-week-dec-2',
    date: 'December 1, 2026',
    undated: true,
    links: [
      {
        to: DISCORD,
        label: {
          en: 'Questions? Ask on Discord',
          ru: 'Вопросы? Спросите в Discord',
          es: '¿Dudas? Pregunta en Discord',
          fr: 'Des questions ? Sur Discord',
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
        title: 'Updates this week',
        body: 'Several small app updates arrived this week. They come by themselves: tap Update now when the app asks, or the update bar on Home.',
        points: [
          '“Time to Update” now waits until your game, tutorial or Practice Game is over, so an update never cuts into a round.',
          'When an update is waiting, online play stays locked until you update, and a clear update bar on Home takes you to it.', // S14
          'The tutorial now says it takes a few minutes, and Back to How to Play on its last card takes you back to How to Play.',
          'Friendlier messages when something goes wrong, and empty Vault, Trades and Rare Finds pages now show what to do next.',
          'If Community Packs can’t load, you now get Try Again. In the Black Market, a short line tells you how Offers, Listings and History open when your birth year is missing.',
          'Better screen-reader support in games, and polished wording in all 10 languages.',
          'Find Players on Home opens our Discord. On a computer, Home and Create Room fit laptop screens better, and Esc closes pop-ups.',
          'On a Unique item, the replay button now says Watch Reveal, and after the reset the early-release note goes away by itself.', // S14
        ],
      },
      ru: {
        title: 'Обновления этой недели',
        body: 'На этой неделе приложение получило несколько небольших обновлений. Они приходят сами: нажмите «Обновить сейчас», когда приложение предложит, или на полосу обновления на главном экране.',
        points: [
          'Окно «Пора обновиться» теперь ждёт конца игры, обучения или тренировочной игры, так что обновление не прервёт раунд.',
          'Пока обновление ждёт установки, онлайн-игра закрыта, а понятная полоса обновления на главном экране ведёт прямо к нему.', // S14
          'В обучении теперь сказано, что оно займёт несколько минут, а кнопка «Назад к „Как играть“» на последней карточке возвращает в раздел «Как играть».',
          'Сообщения об ошибках стали понятнее и дружелюбнее, а пустые страницы «Тайника», обменов и «Редких находок» теперь подсказывают, что делать дальше.',
          'Если «Наборы сообщества» не загрузились, появляется кнопка повтора. На «Чёрном рынке», если год рождения не указан, короткая строка объясняет, как открыть предложения, лоты и историю.',
          'Программы чтения с экрана лучше работают в игре, а тексты на всех 10 языках стали точнее.',
          '«Найти игроков» на главном экране открывает наш Discord. На компьютере главный экран и создание комнаты лучше помещаются на экране ноутбука, а Esc закрывает всплывающие окна.',
          'У уникального предмета кнопка повтора теперь называется «Смотреть превращение», а после сброса пометка о раннем релизе исчезает сама.', // S14
        ],
      },
      es: {
        title: 'Novedades de esta semana',
        body: 'Esta semana llegaron varias actualizaciones pequeñas de la app. Llegan solas: toca Actualizar ahora cuando la app te lo pida, o la barra de actualización en Inicio.',
        points: [
          '“Hora de actualizar” ahora espera a que termine tu partida, el tutorial o la partida de práctica, así que una actualización nunca corta una ronda.',
          'Si hay una actualización pendiente, el juego en línea queda bloqueado hasta que actualices, y una barra de actualización clara en Inicio te lleva a ella.', // S14
          'El tutorial ahora dice que dura unos minutos, y Volver a Cómo jugar en su última tarjeta te devuelve a Cómo jugar.',
          'Mensajes más amables cuando algo falla, y las páginas vacías de Bóveda, Intercambios y Rarezas ahora te muestran qué hacer después.',
          'Si los Paquetes de la comunidad no cargan, ahora aparece un botón para reintentar. En el Mercado Negro, si falta tu año de nacimiento, una línea corta explica cómo se abren Ofertas, Anuncios e Historial.',
          'Mejor soporte para lectores de pantalla en las partidas y textos pulidos en los 10 idiomas.',
          'Buscar jugadores en Inicio abre nuestro Discord. En la computadora, Inicio y Crear sala caben mejor en pantallas de portátil, y Esc cierra las ventanas emergentes.',
          'En un objeto Único, el botón para repetir ahora dice Ver revelación, y después del reinicio la nota de lanzamiento anticipado desaparece sola.', // S14
        ],
      },
      fr: {
        title: 'Les mises à jour de la semaine',
        body: 'Plusieurs petites mises à jour de l’app sont arrivées cette semaine. Elles arrivent toutes seules : touche Mettre à jour quand l’app te le propose, ou la barre de mise à jour sur l’accueil.',
        points: [
          '« Mise à jour nécessaire » attend désormais la fin de ta partie, du tutoriel ou de la partie d’entraînement : une mise à jour ne coupe plus jamais une manche.',
          'Quand une mise à jour attend, le jeu en ligne reste verrouillé jusqu’à la mise à jour, et une barre claire sur l’accueil t’y mène.', // S14
          'Le tutoriel indique maintenant qu’il dure quelques minutes, et Retour à Comment jouer, sur sa dernière carte, te ramène à Comment jouer.',
          'Des messages plus aimables quand quelque chose ne va pas, et les pages vides Coffre, Échanges et Trouvailles rares te montrent maintenant quoi faire ensuite.',
          'Si les Packs de la communauté ne se chargent pas, un bouton pour réessayer apparaît. Au Marché noir, si ton année de naissance manque, une courte ligne explique comment ouvrir les offres, les annonces et l’historique.',
          'Meilleure prise en charge des lecteurs d’écran en partie, et textes peaufinés dans les 10 langues.',
          'Trouver des joueurs, sur l’accueil, ouvre notre Discord. Sur ordinateur, l’accueil et la création de salon tiennent mieux sur un écran de portable, et Échap ferme les fenêtres.',
          'Sur un objet Unique, le bouton de rediffusion s’appelle maintenant Voir la révélation, et après la réinitialisation la note de sortie anticipée disparaît d’elle-même.', // S14
        ],
      },
      'pt-BR': {
        title: 'Novidades da semana',
        body: 'Várias pequenas atualizações do app chegaram nesta semana. Elas chegam sozinhas: toque em Atualizar agora quando o app pedir, ou na barra de atualização no Início.',
        points: [
          '“Hora de atualizar” agora espera o fim da sua partida, do tutorial ou da partida de treino, então uma atualização nunca interrompe uma rodada.',
          'Quando há uma atualização esperando, o jogo online fica bloqueado até você atualizar, e uma barra de atualização clara no Início leva você até ela.', // S14
          'O tutorial agora diz que leva alguns minutos, e Voltar para Como jogar no último cartão leva você de volta a Como jogar.',
          'Mensagens mais gentis quando algo dá errado, e as páginas vazias de Cofre, Trocas e Achados raros agora mostram o que fazer em seguida.',
          'Se os Pacotes da comunidade não carregarem, agora aparece um botão para tentar de novo. No Mercado Negro, se faltar seu ano de nascimento, uma linha curta explica como abrir Ofertas, Anúncios e Histórico.',
          'Melhor suporte a leitores de tela nas partidas e textos revisados nos 10 idiomas.',
          'Achar jogadores no Início abre nosso Discord. No computador, o Início e Criar sala cabem melhor em telas de notebook, e Esc fecha as janelas.',
          'Num item Único, o botão de repetir agora se chama Ver revelação, e depois do reset o aviso de lançamento antecipado some sozinho.', // S14
        ],
      },
      id: {
        title: 'Pembaruan minggu ini',
        body: 'Beberapa pembaruan kecil aplikasi datang minggu ini. Semuanya datang sendiri: ketuk Perbarui sekarang saat aplikasi memintanya, atau bilah pembaruan di Beranda.',
        points: [
          '“Saatnya memperbarui” sekarang menunggu sampai permainan, tutorial, atau Permainan Latihan selesai, jadi pembaruan tidak pernah memotong ronde.',
          'Saat ada pembaruan yang menunggu, main online terkunci sampai kamu memperbarui, dan bilah pembaruan yang jelas di Beranda membawamu ke sana.', // S14
          'Tutorial sekarang menyebut waktunya beberapa menit, dan Kembali ke Cara bermain di kartu terakhirnya membawamu kembali ke Cara bermain.',
          'Pesan yang lebih ramah saat ada masalah, dan halaman Brankas, Pertukaran, dan Temuan Langka yang kosong sekarang menunjukkan langkah berikutnya.',
          'Jika Paket Komunitas gagal dimuat, sekarang ada tombol untuk mencoba lagi. Di Pasar Gelap, jika tahun lahirmu belum diisi, satu baris singkat menjelaskan cara membuka Penawaran, Daftar Jual, dan Riwayat.',
          'Dukungan pembaca layar yang lebih baik dalam permainan, dan teks yang dirapikan di 10 bahasa.',
          'Cari pemain di Beranda membuka Discord kami. Di komputer, Beranda dan Buat Ruang lebih pas di layar laptop, dan Esc menutup jendela pop-up.',
          'Pada item Unik, tombol putar ulang sekarang bernama Tonton pengungkapan, dan setelah reset catatan rilis awal hilang dengan sendirinya.', // S14
        ],
      },
      'zh-Hans': {
        title: '本周更新',
        body: '本周应用推出了几次小更新。更新会自动到来：应用提示时点按“立即更新”，或点按主页上的更新栏。',
        points: [
          '“该更新了”现在会等你的对局、教程或练习赛结束后再出现，更新不会再打断回合。',
          '有更新等待安装时，在线游戏会先锁定，主页上清晰的更新栏会带你去更新。', // S14
          '教程现在注明只需几分钟，最后一张卡片上的“返回玩法说明”会带你回到“玩法说明”。',
          '出错时的提示更友好；宝库、交易和稀有珍品页面为空时，现在会告诉你下一步做什么。',
          '社区主题包加载失败时，现在会显示重试按钮。在黑市中，如果还没填写出生年份，会有一行简短说明告诉你如何打开“我的报价”“我的在售”和“记录”。',
          '对局中的读屏支持更好，10 种语言的文字也都经过润色。',
          '主页上的“找玩家”会打开我们的 Discord。在电脑上，主页和创建房间更适合笔记本屏幕，按 Esc 可关闭弹窗。',
          '唯一物品的重播按钮现在叫“观看揭晓”；重置之后，抢先发布提示会自动消失。', // S14
        ],
      },
      hi: {
        title: 'इस हफ़्ते के अपडेट',
        body: 'इस हफ़्ते ऐप में कई छोटे अपडेट आए। ये अपने आप आते हैं: ऐप के पूछने पर “अभी अपडेट करें” पर टैप करें, या होम पर अपडेट बार पर।',
        points: [
          '“अपडेट का समय आ गया” अब आपका गेम, ट्यूटोरियल या प्रैक्टिस गेम खत्म होने तक रुकता है, इसलिए अपडेट कभी राउंड के बीच नहीं आता।',
          'जब कोई अपडेट इंतज़ार कर रहा हो, तो अपडेट करने तक ऑनलाइन खेल बंद रहता है, और होम पर साफ़ अपडेट बार आपको वहाँ ले जाता है।', // S14
          'ट्यूटोरियल अब बताता है कि इसमें कुछ मिनट लगते हैं, और आख़िरी कार्ड पर “कैसे खेलें” पर वापस जाएँ बटन आपको “कैसे खेलें” पर ही वापस ले जाता है।',
          'कुछ गड़बड़ होने पर ज़्यादा दोस्ताना संदेश, और तिजोरी, ट्रेड और दुर्लभ चीज़ों के खाली पेज अब बताते हैं कि आगे क्या करें।',
          'अगर कम्युनिटी पैक लोड न हों, तो अब दोबारा कोशिश करने का बटन दिखता है। काला बाज़ार में, अगर आपका जन्म का साल नहीं जुड़ा है, तो एक छोटी लाइन बताती है कि ऑफ़र, लिस्टिंग और हिस्ट्री कैसे खुलेंगे।',
          'गेम में स्क्रीन रीडर का बेहतर साथ, और सभी 10 भाषाओं में बेहतर शब्द।',
          'होम पर “खिलाड़ी खोजें” हमारा Discord खोलता है। कंप्यूटर पर होम और रूम बनाना लैपटॉप स्क्रीन पर बेहतर फ़िट होते हैं, और Esc पॉप-अप बंद करता है।',
          'अद्वितीय चीज़ पर दोबारा चलाने वाला बटन अब खुलासा देखें कहलाता है, और रीसेट के बाद अर्ली रिलीज़ वाला नोट अपने आप हट जाता है।', // S14
        ],
      },
      ar: {
        title: 'تحديثات هذا الأسبوع',
        body: 'وصلت هذا الأسبوع عدة تحديثات صغيرة للتطبيق. تصل تلقائيًا: اضغطوا «التحديث الآن» عندما يطلب التطبيق ذلك، أو شريط التحديث في الشاشة الرئيسية.',
        points: [
          'أصبحت نافذة «حان وقت التحديث» تنتظر انتهاء اللعبة أو الدرس التعليمي أو لعبة التدريب، فلا يقطع التحديث أي جولة.',
          'عندما يكون هناك تحديث بالانتظار، يبقى اللعب عبر الإنترنت مقفلًا حتى التحديث، ويأخذكم شريط تحديث واضح في الشاشة الرئيسية إليه.', // S14
          'يذكر الدرس التعليمي الآن أنه يستغرق بضع دقائق، وزر «العودة إلى طريقة اللعب» في بطاقته الأخيرة يعيدكم إلى طريقة اللعب.',
          'رسائل ألطف عند حدوث خطأ، وصفحات الخزنة والمبادلات والنوادر الفارغة تُظهر الآن ما يمكن فعله بعد ذلك.',
          'إذا لم تُحمَّل حزم المجتمع، يظهر الآن زر لإعادة المحاولة. وفي السوق السوداء، إذا لم تكن سنة الميلاد مضافة، يشرح سطر قصير كيف تُفتح العروض والقوائم والسجل.',
          'دعم أفضل لقارئات الشاشة أثناء اللعب، وصياغة محسّنة في اللغات العشر كلها.',
          'زر «البحث عن لاعبين» في الشاشة الرئيسية يفتح خادمنا على Discord. وعلى الكمبيوتر، تتسع الشاشة الرئيسية وإنشاء الغرفة بشكل أفضل لشاشات الحواسيب المحمولة، ويغلق Esc النوافذ المنبثقة.',
          'في القطعة الفريدة، أصبح زر الإعادة يحمل اسم «مشاهدة الكشف»، وبعد إعادة التعيين تختفي ملاحظة الإصدار المبكر تلقائيًا.', // S14
        ],
      },
      bn: {
        title: 'এই সপ্তাহের আপডেট',
        body: 'এই সপ্তাহে অ্যাপে কয়েকটি ছোট আপডেট এসেছে। এগুলো নিজে থেকেই আসে: অ্যাপ জানতে চাইলে “এখনই আপডেট করুন”-এ ট্যাপ করুন, বা হোমের আপডেট বারে।',
        points: [
          '“আপডেটের সময় হয়েছে” এখন আপনার গেম, টিউটোরিয়াল বা প্র্যাকটিস গেম শেষ হওয়া পর্যন্ত অপেক্ষা করে, তাই আপডেট কখনো রাউন্ডের মাঝে আসে না।',
          'কোনো আপডেট অপেক্ষায় থাকলে, আপডেট না করা পর্যন্ত অনলাইন খেলা বন্ধ থাকে, আর হোমের স্পষ্ট আপডেট বার আপনাকে সেখানে নিয়ে যায়।', // S14
          'টিউটোরিয়াল এখন জানায় যে এতে কয়েক মিনিট লাগে, আর শেষ কার্ডের “কীভাবে খেলবেন”-এ ফিরে যান বোতাম আপনাকে “কীভাবে খেলবেন”-এই ফিরিয়ে নেয়।',
          'কিছু ভুল হলে আরও বন্ধুত্বপূর্ণ বার্তা, আর ভল্ট, ট্রেড ও দুর্লভ জিনিসের খালি পেজ এখন জানায় এরপর কী করবেন।',
          'কমিউনিটি প্যাক লোড না হলে এখন আবার চেষ্টা করার বোতাম দেখা যায়। কালোবাজারে জন্মসাল দেওয়া না থাকলে একটি ছোট লাইন জানায় অফার, লিস্টিং আর হিস্ট্রি কীভাবে খুলবে।',
          'গেমে স্ক্রিন রিডারের আরও ভালো সাপোর্ট, আর ১০টি ভাষাতেই লেখা আরও মসৃণ।',
          'হোমের “খেলোয়াড় খুঁজুন” আমাদের Discord খোলে। কম্পিউটারে হোম আর রুম তৈরি ল্যাপটপের স্ক্রিনে আরও ভালোভাবে ধরে, আর Esc পপ-আপ বন্ধ করে।',
          'অনন্য জিনিসে আবার চালানোর বোতামের নাম এখন প্রকাশ দেখুন, আর রিসেটের পর আর্লি রিলিজের নোট নিজে থেকেই সরে যায়।', // S14
        ],
      },
    },
  },
  {
    // App updates of Dec 2 (stack-17 + stack-18 of the phone line, and the web). Dated the day it goes live: set the date to the push day
    // (Eastern Time) before pushing. One combined entry per day.
    id: 'update-dec-2',
    date: 'December 2, 2026',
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
        title: 'App update: a smoother lobby and small fixes',
        body: 'Today’s app updates come by themselves: tap Update now when the app asks, or the update bar on Home.',
        points: [
          'The tagline on the start screen now sits in the right place.',
          'On a computer, the lobby bars now run the full width, and the Same Room and Online buttons are the same size on a computer and on the web.',
          '“Time to Update” now tries again by itself if the check doesn’t go through.',
          'If a Game Night ends early, you now get a message that says so.',
          'Spy Sketch’s shape tool now has a short hint.',
          'On your daily streak, the gift now says “Tap the gift to claim.”',
        ],
      },
      ru: {
        title: 'Обновление приложения: комната удобнее и мелкие исправления',
        body: 'Сегодняшние обновления приложения приходят сами: нажмите «Обновить сейчас», когда приложение предложит, или на полосу обновления на главном экране.',
        points: [
          'Слоган на стартовом экране теперь стоит на своём месте.',
          'На компьютере полосы в комнате теперь занимают всю ширину, а кнопки «В одной комнате» и «Онлайн» одинакового размера и на компьютере, и в браузере.',
          'Окно «Пора обновиться» теперь само повторяет проверку, если она не прошла.',
          'Если «Игровой вечер» заканчивается раньше срока, вы теперь увидите сообщение об этом.',
          'У инструмента «Фигуры» в Spy Sketch появилась короткая подсказка.',
          'В ежедневной серии у подарка теперь написано «Нажмите на подарок, чтобы забрать».',
        ],
      },
      es: {
        title: 'Actualización de la app: un lobby más cómodo y pequeños arreglos',
        body: 'Las actualizaciones de hoy llegan solas: toca Actualizar ahora cuando la app te lo pida, o la barra de actualización en Inicio.',
        points: [
          'El lema de la pantalla de inicio ahora está en su sitio.',
          'En la computadora, las barras del lobby ocupan todo el ancho, y los botones Misma sala y En línea tienen el mismo tamaño en la computadora y en la web.',
          '“Hora de actualizar” ahora vuelve a intentarlo sola si la comprobación no se completa.',
          'Si una Noche de Juegos termina antes de tiempo, ahora recibes un mensaje que lo avisa.',
          'La herramienta de formas de Spy Sketch ahora tiene una breve pista.',
          'En tu racha diaria, el regalo ahora dice “Toca el regalo para reclamarlo”.',
        ],
      },
      fr: {
        title: 'Mise à jour de l’app : un salon plus confortable et de petits correctifs',
        body: 'Les mises à jour d’aujourd’hui arrivent toutes seules : touche Mettre à jour quand l’app te le propose, ou la barre de mise à jour sur l’accueil.',
        points: [
          'Le slogan de l’écran de démarrage est maintenant bien placé.',
          'Sur ordinateur, les barres du salon prennent toute la largeur, et les boutons Même pièce et En ligne ont la même taille sur ordinateur et sur le web.',
          '« Mise à jour nécessaire » réessaie maintenant toute seule si la vérification n’aboutit pas.',
          'Si une Soirée jeux se termine plus tôt que prévu, tu reçois maintenant un message qui le dit.',
          'L’outil de formes de Spy Sketch a maintenant une courte astuce.',
          'Sur ta série quotidienne, le cadeau indique maintenant « Touche le cadeau pour le récupérer ».',
        ],
      },
      'pt-BR': {
        title: 'Atualização do app: um lobby mais confortável e pequenos ajustes',
        body: 'As atualizações de hoje chegam sozinhas: toque em Atualizar agora quando o app pedir, ou na barra de atualização no Início.',
        points: [
          'O slogan da tela inicial agora fica no lugar certo.',
          'No computador, as barras do lobby ocupam toda a largura, e os botões Mesma sala e Online têm o mesmo tamanho no computador e na web.',
          '“Hora de atualizar” agora tenta de novo sozinho se a verificação não funcionar.',
          'Se uma Noite de Jogos terminar mais cedo, agora você recebe uma mensagem avisando.',
          'A ferramenta de formas do Spy Sketch agora tem uma dica curta.',
          'Na sua sequência diária, o presente agora diz “Toque no presente para resgatar”.',
        ],
      },
      id: {
        title: 'Pembaruan aplikasi: lobi lebih nyaman dan perbaikan kecil',
        body: 'Pembaruan aplikasi hari ini datang sendiri: ketuk Perbarui sekarang saat aplikasi memintanya, atau bilah pembaruan di Beranda.',
        points: [
          'Slogan di layar awal sekarang berada di tempat yang tepat.',
          'Di komputer, bilah lobi sekarang selebar layar, dan tombol Satu Ruangan dan Online berukuran sama di komputer maupun di web.',
          '“Saatnya memperbarui” sekarang mencoba lagi sendiri jika pemeriksaan tidak berhasil.',
          'Jika Malam Permainan berakhir lebih awal, sekarang kamu mendapat pesan yang memberi tahu.',
          'Alat bentuk di Spy Sketch sekarang punya petunjuk singkat.',
          'Di rentetan harianmu, hadiahnya sekarang bertuliskan “Ketuk hadiah untuk mengklaim”.',
        ],
      },
      'zh-Hans': {
        title: '应用更新：更顺手的大厅和一些小修复',
        body: '今天的应用更新会自动到来：应用提示时点按“立即更新”，或点按主页上的更新栏。',
        points: [
          '启动页上的标语现在位置正确。',
          '在电脑上，大厅的横栏现在占满整个宽度；“同一房间”和“在线”两个按钮在电脑和网页上大小一致。',
          '“该更新了”在检查没有成功时，现在会自己重试。',
          '如果游戏之夜提前结束，现在会收到一条说明。',
          'Spy Sketch 的形状工具现在有一条简短提示。',
          '每日连续登录里的礼物现在写着“点按礼物领取”。',
        ],
      },
      hi: {
        title: 'ऐप अपडेट: ज़्यादा आसान लॉबी और छोटे सुधार',
        body: 'आज के ऐप अपडेट अपने आप आते हैं: ऐप के पूछने पर “अभी अपडेट करें” पर टैप करें, या होम पर अपडेट बार पर।',
        points: [
          'स्टार्ट स्क्रीन की टैगलाइन अब सही जगह पर है।',
          'कंप्यूटर पर लॉबी की बार अब पूरी चौड़ाई में आती हैं, और “एक ही कमरे में” और “ऑनलाइन” बटन कंप्यूटर और वेब पर एक ही आकार के हैं।',
          '“अपडेट का समय आ गया” अब जाँच पूरी न हो तो अपने आप दोबारा कोशिश करता है।',
          'अगर गेम नाइट जल्दी ख़त्म हो जाए, तो अब आपको इसका संदेश मिलता है।',
          'Spy Sketch के शेप टूल में अब एक छोटा सुझाव है।',
          'रोज़ की स्ट्रीक में गिफ़्ट पर अब “क्लेम करने के लिए गिफ़्ट पर टैप करें” लिखा है।',
        ],
      },
      ar: {
        title: 'تحديث التطبيق: ردهة أريح وإصلاحات صغيرة',
        body: 'تصل تحديثات التطبيق اليوم تلقائيًا: اضغطوا «التحديث الآن» عندما يطلب التطبيق ذلك، أو شريط التحديث في الشاشة الرئيسية.',
        points: [
          'الشعار في شاشة البداية أصبح في مكانه الصحيح.',
          'على الكمبيوتر، تمتد أشرطة الردهة الآن على كامل العرض، وزرّا «في الغرفة نفسها» و«عبر الإنترنت» بالحجم نفسه على الكمبيوتر وعلى الويب.',
          'نافذة «حان وقت التحديث» تعيد المحاولة الآن بنفسها إذا لم ينجح الفحص.',
          'إذا انتهت ليلة الألعاب مبكرًا، تصلكم الآن رسالة تخبركم بذلك.',
          'أداة الأشكال في Spy Sketch صار لها الآن تلميح قصير.',
          'في سلسلة الأيام اليومية، صار مكتوبًا على الهدية «اضغطوا على الهدية للمطالبة بها».',
        ],
      },
      bn: {
        title: 'অ্যাপ আপডেট: আরও সহজ লবি আর ছোট ঠিকঠাক',
        body: 'আজকের অ্যাপ আপডেটগুলো নিজে থেকেই আসে: অ্যাপ জানতে চাইলে “এখনই আপডেট করুন”-এ ট্যাপ করুন, বা হোমের আপডেট বারে।',
        points: [
          'স্টার্ট স্ক্রিনের ট্যাগলাইন এখন ঠিক জায়গায় বসে।',
          'কম্পিউটারে লবির বারগুলো এখন পুরো প্রস্থে আসে, আর “একই ঘরে” ও “অনলাইন” বোতাম কম্পিউটার ও ওয়েবে একই মাপের।',
          '“আপডেটের সময় হয়েছে” যাচাই না হলে এখন নিজে থেকেই আবার চেষ্টা করে।',
          'গেম নাইট আগে শেষ হয়ে গেলে এখন আপনি সে বিষয়ে একটি বার্তা পান।',
          'Spy Sketch-এর আকার টুলে এখন একটি ছোট ইঙ্গিত আছে।',
          'দৈনিক স্ট্রিকে উপহারে এখন লেখা থাকে “নিতে উপহারে ট্যাপ করুন”।',
        ],
      },
    },
  },
  {
    // DRAFT (stack-19, item origin): publish only after STACK-19 PUBLISHED (MON-LOG-1130.md). Until then this commit stays out of
    // any push to main. Origin words = the app's (localization/translations/uniqueOrigin.ts). Play Effect is left out: effects ship OFF
    // until the owner's 'effects ok'.
    id: 'item-origin-dec-2',
    date: 'December 2, 2026',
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
        title: 'New in the app: where every item came from',
        body: 'Every item now shows its origin, so you can see how it came to be. Update when the app asks, or from the update bar on Home.',
        points: [
          'Each item shows its origin: Intercepted, Forged, Commissioned or Earned.',
          'The Vault and Rare Finds have an Origin filter, so you can show only the items that came one way.',
          'On a Unique item, Watch Reveal replays how it was revealed.',
        ],
      },
      ru: {
        title: 'Новое в приложении: откуда взялся каждый предмет',
        body: 'Теперь у каждого предмета указано происхождение, так что видно, как он появился. Обновитесь, когда приложение предложит, или через полосу обновления на главном экране.',
        points: [
          'У каждого предмета указано происхождение: Перехвачен, Выкован, Пожалован или Заработан.',
          'В «Тайнике» и «Редких находках» есть фильтр «Происхождение», чтобы показать только предметы, появившиеся одним путём.',
          'У уникального предмета кнопка «Смотреть превращение» повторяет его раскрытие.',
        ],
      },
      es: {
        title: 'Novedad en la app: de dónde salió cada objeto',
        body: 'Ahora cada objeto muestra su procedencia, así ves cómo llegó a existir. Actualiza cuando la app te lo pida, o desde la barra de actualización en Inicio.',
        points: [
          'Cada objeto muestra su procedencia: Interceptado, Forjado, Otorgado o Ganado.',
          'La Bóveda y Rarezas tienen un filtro de Procedencia, para ver solo los objetos que llegaron de una misma manera.',
          'En un objeto Único, Ver revelación repite cómo se reveló.',
        ],
      },
      fr: {
        title: 'Nouveau dans l’app : d’où vient chaque objet',
        body: 'Chaque objet indique maintenant son origine, pour que tu voies comment il est apparu. Mets à jour quand l’app te le propose, ou depuis la barre de mise à jour sur l’accueil.',
        points: [
          'Chaque objet affiche son origine : Intercepté, Forgé, Attribué ou Gagné.',
          'Le Coffre et les Trouvailles rares ont un filtre Origine, pour n’afficher que les objets arrivés d’une même façon.',
          'Sur un objet Unique, Voir la révélation rejoue sa révélation.',
        ],
      },
      'pt-BR': {
        title: 'Novidade no app: de onde veio cada item',
        body: 'Agora cada item mostra sua procedência, para você ver como ele surgiu. Atualize quando o app pedir, ou pela barra de atualização no Início.',
        points: [
          'Cada item mostra sua procedência: Interceptado, Forjado, Concedido ou Conquistado.',
          'O Cofre e os Achados raros têm um filtro de Procedência, para mostrar só os itens que chegaram de uma mesma forma.',
          'Num item Único, Ver revelação repete como ele foi revelado.',
        ],
      },
      id: {
        title: 'Baru di aplikasi: dari mana asal setiap item',
        body: 'Sekarang setiap item menunjukkan asalnya, jadi kamu bisa lihat bagaimana item itu ada. Perbarui saat aplikasi memintanya, atau lewat bilah pembaruan di Beranda.',
        points: [
          'Setiap item menunjukkan asalnya: Disadap, Ditempa, Dianugerahkan, atau Diraih.',
          'Brankas dan Temuan Langka punya filter Asal, untuk menampilkan hanya item yang datang dengan cara yang sama.',
          'Pada item Unik, Tonton pengungkapan memutar ulang cara item itu diungkap.',
        ],
      },
      'zh-Hans': {
        title: '应用新功能：每件物品的来历',
        body: '现在每件物品都会显示它的来历，你能看到它是怎么来的。应用提示时更新，或从主页上的更新栏更新。',
        points: [
          '每件物品都会显示来历：截获、锻造、授予或赢得。',
          '宝库和稀有珍品新增“来历”筛选，可以只看以同一种方式得到的物品。',
          '在唯一物品上，“观看揭晓”会重播它的揭晓过程。',
        ],
      },
      hi: {
        title: 'ऐप में नया: हर चीज़ कहाँ से आई',
        body: 'अब हर चीज़ अपना मूल दिखाती है, ताकि आप देख सकें कि वह कैसे बनी। ऐप के पूछने पर अपडेट करें, या होम पर अपडेट बार से।',
        points: [
          'हर चीज़ अपना मूल दिखाती है: इंटरसेप्टेड, गढ़ा हुआ, प्रदत्त या अर्जित।',
          'तिजोरी और दुर्लभ चीज़ों में मूल का फ़िल्टर है, ताकि आप सिर्फ़ वही चीज़ें देखें जो एक ही तरह से आईं।',
          'अद्वितीय चीज़ पर “खुलासा देखें” उसका खुलासा दोबारा चलाता है।',
        ],
      },
      ar: {
        title: 'جديد في التطبيق: من أين جاءت كل قطعة',
        body: 'تعرض كل قطعة الآن أصلها، فترون كيف نشأت. حدّثوا عندما يطلب التطبيق ذلك، أو من شريط التحديث في الشاشة الرئيسية.',
        points: [
          'تعرض كل قطعة أصلها: مُعترَض أو مُصاغ أو مَمنوح أو مُكتسَب.',
          'في الخزنة والنوادر مرشّح «الأصل» لإظهار القطع التي جاءت بطريقة واحدة فقط.',
          'في القطعة الفريدة، يعيد «مشاهدة الكشف» تشغيل كشفها.',
        ],
      },
      bn: {
        title: 'অ্যাপে নতুন: প্রতিটি জিনিস কোথা থেকে এল',
        body: 'এখন প্রতিটি জিনিস তার উৎস দেখায়, তাই আপনি দেখতে পারেন সেটি কীভাবে এসেছে। অ্যাপ জানতে চাইলে আপডেট করুন, বা হোমের আপডেট বার থেকে।',
        points: [
          'প্রতিটি জিনিস তার উৎস দেখায়: ইন্টারসেপ্টেড, গড়া, প্রদত্ত বা অর্জিত।',
          'ভল্ট আর দুর্লভ জিনিসে উৎসের ফিল্টার আছে, যাতে শুধু একইভাবে আসা জিনিসগুলো দেখা যায়।',
          'অনন্য জিনিসে “প্রকাশ দেখুন” তার প্রকাশ আবার চালায়।',
        ],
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
        body: 'Новый главный экран, свежий вид «Соревнований» и меню, более красивое раскрытие ролей и аккуратная шапка Spy Talk. «Игровой вечер», «Тайник», «Чёрный рынок» и обмены тоже стали лучше, а тренировочные игры теперь гораздо ближе к настоящей игре. Обновление приходит само: закройте и снова откройте приложение.',
      },
      es: {
        title: 'Una gran actualización de la app',
        body: 'Una pantalla de Inicio renovada, un nuevo aspecto para Competir y los menús, revelaciones de rol más vistosas y una cabecera de Spy Talk más ordenada. La Noche de Juegos, la Bóveda, el Mercado Negro y los intercambios también se pulieron, y las partidas de práctica ahora se parecen mucho más a una partida real. Llega sola: cierra la app y vuelve a abrirla.',
      },
      fr: {
        title: 'Une grosse mise à jour de l’app',
        body: 'Un nouvel accueil, un nouveau look pour Compétition et les menus, des révélations de rôle plus belles et un en-tête de Spy Talk plus net. La Soirée jeux, le Coffre, le Marché noir et les échanges ont aussi été peaufinés, et les parties d’entraînement ressemblent maintenant beaucoup plus à une vraie partie. Elle arrive toute seule : ferme l’app et rouvre-la.',
      },
      'pt-BR': {
        title: 'Uma grande atualização do app',
        body: 'Uma tela de Início renovada, um visual novo para Competir e os menus, revelações de papel mais bonitas e um cabeçalho do Spy Talk mais organizado. Noite de Jogos, Cofre, Mercado Negro e trocas também foram refinados, e as partidas de treino agora ficam muito mais parecidas com uma partida de verdade. Ela chega sozinha: feche e abra o app de novo.',
      },
      id: {
        title: 'Pembaruan besar untuk aplikasi',
        body: 'Beranda yang segar, tampilan baru untuk Kompetisi dan menu, pengungkapan peran yang lebih keren, dan header Spy Talk yang lebih rapi. Malam Permainan, Brankas, Pasar Gelap, dan perdagangan juga dipoles, dan Permainan Latihan sekarang jauh lebih mirip permainan sungguhan. Pembaruan datang sendiri: tutup aplikasi lalu buka lagi.',
      },
      'zh-Hans': {
        title: '应用大更新',
        body: '全新的主页、竞技和菜单的新外观、更好看的身份揭晓，以及更整洁的 Spy Talk 顶栏。游戏之夜、宝库、黑市和交易也都经过打磨，练习赛现在也更接近真实对局。更新会自动到来：关闭应用后重新打开即可。',
      },
      hi: {
        title: 'ऐप का बड़ा अपडेट',
        body: 'नई होम स्क्रीन, मुकाबला और मेन्यू का नया लुक, बेहतर रोल रिवील, और Spy Talk का ज़्यादा साफ़ हेडर। गेम नाइट, तिजोरी, काला बाज़ार और ट्रेड भी निखारे गए हैं, और प्रैक्टिस गेम अब असली गेम के काफ़ी क़रीब हैं। यह अपने आप आता है: ऐप बंद करके फिर से खोलें।',
      },
      ar: {
        title: 'تحديث كبير للتطبيق',
        body: 'شاشة رئيسية جديدة، ومظهر جديد للمنافسة والقوائم، وكشف أجمل للأدوار، وترويسة أرتب لـ Spy Talk. ونالت ليلة الألعاب والخزنة والسوق السوداء والمبادلات تحسينات أيضًا، وصارت ألعاب التدريب أقرب بكثير إلى اللعب الحقيقي. يصل التحديث تلقائيًا: أغلقوا التطبيق ثم افتحوه من جديد.',
      },
      bn: {
        title: 'অ্যাপের বড় আপডেট',
        body: 'নতুন হোম স্ক্রিন, প্রতিযোগিতা আর মেনুর নতুন চেহারা, আরও সুন্দর রোল প্রকাশ, আর আরও গোছানো Spy Talk হেডার। গেম নাইট, ভল্ট, কালোবাজার আর ট্রেডও আরও ভালো হয়েছে, আর প্র্যাকটিস গেম এখন আসল গেমের অনেক কাছাকাছি। এটি নিজে থেকেই আসে: অ্যাপ বন্ধ করে আবার খুলুন।',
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
    date: 'December 4, 2026',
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
        title: 'The reset is on Friday, Dec 4',
        body: 'SpySocial is in early release. Intel and items reset on Friday, Dec 4. You keep your account, name and level; XP, game achievements and stats; store-bought membership; and the Game Night Intel you earned. Reset: all other Intel, Intercepts and items, your daily streak, and open trades and listings. Vault and trading achievements reset with the items.',
      },
      ru: {
        title: 'Сброс в пятницу, 4 декабря',
        body: 'SpySocial в раннем релизе. Разведданные и предметы обнулятся в пятницу, 4 декабря. Остаются: аккаунт, имя и уровень; опыт, игровые достижения и статистика; купленная в магазине подписка; заработанные разведданные игрового вечера. Обнуляются: все остальные разведданные, перехваты и предметы, ежедневная серия, открытые обмены и объявления. Достижения Тайника и обмена обнуляются вместе с предметами.',
      },
      es: {
        title: 'El reinicio es el viernes 4 de diciembre',
        body: 'SpySocial está en lanzamiento anticipado. El Intel y los objetos se reinician el viernes 4 de diciembre. Conservas tu cuenta, nombre y nivel; XP, logros del juego y estadísticas; la membresía comprada en la tienda; y el Intel de Noche de Juegos que ganaste. Se reinician: todo el demás Intel, las intercepciones y los objetos, tu racha diaria, y los intercambios y anuncios abiertos. Los logros de la Bóveda y de intercambio se reinician con los objetos.',
      },
      fr: {
        title: 'La réinitialisation a lieu le vendredi 4 décembre',
        body: 'SpySocial est en sortie anticipée. L’Intel et les objets sont réinitialisés le vendredi 4 décembre. Tu gardes ton compte, ton nom et ton niveau ; ton XP, tes succès de jeu et tes statistiques ; ton statut de membre acheté en boutique ; et l’Intel de Soirée jeux que tu as gagné. Réinitialisés : tout le reste de l’Intel, les interceptions et les objets, ta série quotidienne, et les échanges et annonces en cours. Les succès du Coffre et d’échange sont réinitialisés avec les objets.',
      },
      'pt-BR': {
        title: 'O reset acontece na sexta-feira, 4 de dezembro',
        body: 'O SpySocial está em lançamento antecipado. O Intel e os itens são zerados na sexta-feira, 4 de dezembro. Você mantém sua conta, nome e nível; XP, conquistas do jogo e estatísticas; o plano de membro comprado na loja; e o Intel da Noite de Jogos que você ganhou. São zerados: todo o outro Intel, interceptações e itens, sua sequência diária, e trocas e anúncios abertos. As conquistas do Cofre e de troca são zeradas com os itens.',
      },
      id: {
        title: 'Reset terjadi pada Jumat, 4 Desember',
        body: 'SpySocial sedang dalam rilis awal. Intel dan item direset pada Jumat, 4 Desember. Kamu tetap memiliki akun, nama, dan level; XP, pencapaian permainan, dan statistik; keanggotaan yang kamu beli di toko; serta Intel Malam Permainan yang kamu dapat. Yang direset: semua Intel lainnya, sadapan dan item, rangkaian harian, serta perdagangan dan listing yang terbuka. Pencapaian Brankas dan perdagangan direset bersama item.',
      },
      'zh-Hans': {
        title: '重置将于 12 月 4 日（星期五）进行',
        body: 'SpySocial 正处于抢先发布阶段。情报和物品将于 12 月 4 日（星期五）重置。你保留：账号、名字和等级；经验值、游戏成就和统计；在商店购买的会员；以及你获得的游戏之夜情报。重置：所有其他情报、密函和物品、每日连续记录，以及未完成的交易和挂单。宝库和交易成就会随物品一起重置。',

      },
      hi: {
        title: 'रीसेट शुक्रवार, 4 दिसंबर को होगा',
        body: 'SpySocial अभी अर्ली रिलीज़ में है। इंटेल और आइटम शुक्रवार, 4 दिसंबर को रीसेट होंगे। आपके पास रहेंगे: अकाउंट, नाम और लेवल; XP, गेम की उपलब्धियाँ और आँकड़े; स्टोर से खरीदी गई मेंबरशिप; और आपका कमाया गेम नाइट इंटेल। रीसेट होंगे: बाकी सारा इंटेल, इंटरसेप्ट और आइटम, रोज़ाना की स्ट्रीक, और खुले ट्रेड व लिस्टिंग। तिजोरी और ट्रेडिंग की उपलब्धियाँ आइटम के साथ रीसेट होंगी।',
      },
      ar: {
        title: 'إعادة الضبط يوم الجمعة 4 ديسمبر',
        body: 'SpySocial في إصدار مبكر. يُعاد ضبط الإنتل والعناصر يوم الجمعة 4 ديسمبر. تحتفظ بحسابك واسمك ومستواك؛ ونقاط الخبرة وإنجازات اللعبة والإحصاءات؛ وعضويتك المشتراة من المتجر؛ وإنتل ليلة الألعاب الذي كسبته. يُعاد ضبط: كل الإنتل الآخر، والملفات والعناصر، وسلسلتك اليومية، والمبادلات والعروض المفتوحة. وتُعاد إنجازات الخزنة والتبادل مع العناصر.',
      },
      bn: {
        title: 'রিসেট হবে শুক্রবার, 4 ডিসেম্বর',
        body: 'SpySocial এখন আর্লি রিলিজে আছে। ইন্টেল ও আইটেম শুক্রবার, 4 ডিসেম্বর রিসেট হবে। আপনার থাকবে: অ্যাকাউন্ট, নাম ও লেভেল; XP, গেমের অর্জন ও পরিসংখ্যান; স্টোর থেকে কেনা সদস্যপদ; এবং আপনার অর্জিত গেম নাইট ইন্টেল। রিসেট হবে: বাকি সব ইন্টেল, ইন্টারসেপ্ট ও আইটেম, দৈনিক স্ট্রিক, এবং খোলা ট্রেড ও লিস্টিং। ভল্ট ও ট্রেডিংয়ের অর্জন আইটেমের সাথে রিসেট হবে।',
      },
    },
    // reset-done-1128: past tense once the reset has run (swapped in at RESET_DONE = LIVE.resetDone, flipped after RESET GREEN Thu Dec 3).
    textDone: {
      en: {
        title: 'The reset happened on Friday, Dec 4',
        body: 'SpySocial is in early release. Intel and items were reset on Friday, Dec 4. You kept your account, name and level; XP, game achievements and stats; store-bought membership; and the Game Night Intel you earned. Reset: all other Intel, Intercepts and their items, your daily streak, and open trades and listings. Vault and trading achievements were reset with the items. Game Night ★ titles and titles from codes stayed, and testers kept the Beta Pin. Streak freezes were reset too, and collectible numbers started over.',
      },
      ru: {
        title: 'Сброс прошёл в пятницу, 4 декабря',
        body: 'SpySocial в раннем релизе. Разведданные и предметы обнулились в пятницу, 4 декабря. Остались: аккаунт, имя и уровень; опыт, игровые достижения и статистика; купленная в магазине подписка; заработанные разведданные игрового вечера. Обнулены: все остальные разведданные, перехваты и предметы, ежедневная серия, открытые обмены и объявления. Достижения Тайника и обмена обнулены вместе с предметами. Титулы ★ игрового вечера и титулы за коды остались, а тестеры сохранили бета-значок. Заморозки серии тоже обнулены, а нумерация коллекционных предметов началась заново.',
      },
      es: {
        title: 'El reinicio se hizo el viernes 4 de diciembre',
        body: 'SpySocial está en lanzamiento anticipado. El Intel y los objetos se reiniciaron el viernes 4 de diciembre. Conservaste tu cuenta, nombre y nivel; XP, logros del juego y estadísticas; la membresía comprada en la tienda; y el Intel de Noche de Juegos que ganaste. Se reiniciaron: todo el demás Intel, las intercepciones y los objetos, tu racha diaria, y los intercambios y anuncios abiertos. Los logros de la Bóveda y de intercambio se reiniciaron con los objetos. Los títulos ★ de Noche de Juegos y los títulos de códigos se quedaron, y los testers conservaron el Pin beta. Los protectores de racha también se reiniciaron, y la numeración de los coleccionables empezó de nuevo.',
      },
      fr: {
        title: 'La réinitialisation a eu lieu le vendredi 4 décembre',
        body: 'SpySocial est en sortie anticipée. L’Intel et les objets ont été réinitialisés le vendredi 4 décembre. Tu as gardé ton compte, ton nom et ton niveau ; ton XP, tes succès de jeu et tes statistiques ; ton statut de membre acheté en boutique ; et l’Intel de Soirée jeux que tu as gagné. Réinitialisés : tout le reste de l’Intel, les interceptions et les objets, ta série quotidienne, et les échanges et annonces en cours. Les succès du Coffre et d’échange ont été réinitialisés avec les objets. Les titres ★ de Soirée jeux et les titres obtenus par code sont restés, et les testeurs ont gardé le Pin bêta. Les gels de série ont aussi été remis à zéro, et la numérotation des objets de collection a recommencé.',
      },
      'pt-BR': {
        title: 'O reset aconteceu na sexta-feira, 4 de dezembro',
        body: 'O SpySocial está em lançamento antecipado. O Intel e os itens foram zerados na sexta-feira, 4 de dezembro. Você manteve sua conta, nome e nível; XP, conquistas do jogo e estatísticas; o plano de membro comprado na loja; e o Intel da Noite de Jogos que você ganhou. Foram zerados: todo o outro Intel, interceptações e itens, sua sequência diária, e trocas e anúncios abertos. As conquistas do Cofre e de troca foram zeradas com os itens. Os títulos ★ da Noite de Jogos e os títulos de códigos ficaram, e os testadores mantiveram o Pin beta. Os protetores de sequência também foram zerados, e a numeração dos colecionáveis recomeçou.',
      },
      id: {
        title: 'Reset sudah terjadi pada Jumat, 4 Desember',
        body: 'SpySocial sedang dalam rilis awal. Intel dan item sudah direset pada Jumat, 4 Desember. Kamu tetap memiliki akun, nama, dan level; XP, pencapaian permainan, dan statistik; keanggotaan yang kamu beli di toko; serta Intel Malam Permainan yang kamu dapat. Yang direset: semua Intel lainnya, sadapan dan item, rangkaian harian, serta perdagangan dan listing yang terbuka. Pencapaian Brankas dan perdagangan direset bersama item. Gelar ★ Malam Permainan dan gelar dari kode tetap ada, dan penguji tetap memiliki Pin Beta. Pembeku rentetan juga direset, dan nomor koleksi dimulai lagi.',
      },
      'zh-Hans': {
        title: '重置已于 12 月 4 日（星期五）完成',
        body: 'SpySocial 正处于抢先发布阶段。情报和物品已于 12 月 4 日（星期五）重置。你保留了：账号、名字和等级；经验值、游戏成就和统计；在商店购买的会员；以及你获得的游戏之夜情报。已重置：所有其他情报、密函和物品、每日连续记录，以及未完成的交易和挂单。保险库和交易成就已随物品一起重置。游戏之夜 ★ 称号和兑换码获得的称号都保留了，测试者也保留了内测徽章。连续保护也已清零，收藏品编号重新开始。',
      },
      hi: {
        title: 'रीसेट शुक्रवार, 4 दिसंबर को हो गया',
        body: 'SpySocial अभी अर्ली रिलीज़ में है। इंटेल और आइटम शुक्रवार, 4 दिसंबर को रीसेट हो गए। आपके पास रहे: अकाउंट, नाम और लेवल; XP, गेम की उपलब्धियाँ और आँकड़े; स्टोर से खरीदी गई मेंबरशिप; और आपका कमाया गेम नाइट इंटेल। रीसेट हुए: बाकी सारा इंटेल, इंटरसेप्ट और आइटम, रोज़ाना की स्ट्रीक, और खुले ट्रेड व लिस्टिंग। वॉल्ट और ट्रेडिंग की उपलब्धियाँ आइटम के साथ रीसेट हो गईं। गेम नाइट ★ टाइटल और कोड से मिले टाइटल बने रहे, और टेस्टर्स के पास बीटा पिन रहा। स्ट्रीक फ़्रीज़ भी रीसेट हो गए, और कलेक्टिबल आइटम के नंबर फिर से शुरू हुए।',
      },
      ar: {
        title: 'تمت إعادة الضبط يوم الجمعة 4 ديسمبر',
        body: 'SpySocial في إصدار مبكر. أُعيد ضبط الإنتل والعناصر يوم الجمعة 4 ديسمبر. احتفظتم بحساباتكم وأسمائكم ومستوياتكم؛ ونقاط الخبرة وإنجازات اللعبة والإحصاءات؛ والعضوية المشتراة من المتجر؛ وإنتل ليلة الألعاب الذي كسبتموه. أُعيد ضبط: كل الإنتل الآخر، والملفات والعناصر، والسلسلة اليومية، والمبادلات والعروض المفتوحة. وأُعيدت إنجازات الخزنة والتبادل مع العناصر. وبقيت ألقاب ★ ليلة الألعاب والألقاب التي حصلتم عليها بالرموز، واحتفظ المختبرون بدبوس بيتا. وأُعيد ضبط تجميدات السلسلة أيضًا، وبدأ ترقيم المقتنيات من جديد.',
      },
      bn: {
        title: 'রিসেট হয়ে গেছে শুক্রবার, 4 ডিসেম্বর',
        body: 'SpySocial এখন আর্লি রিলিজে আছে। ইন্টেল ও আইটেম শুক্রবার, 4 ডিসেম্বর রিসেট হয়েছে। আপনার থেকে গেছে: অ্যাকাউন্ট, নাম ও লেভেল; XP, গেমের অর্জন ও পরিসংখ্যান; স্টোর থেকে কেনা সদস্যপদ; এবং আপনার অর্জিত গেম নাইট ইন্টেল। রিসেট হয়েছে: বাকি সব ইন্টেল, ইন্টারসেপ্ট ও আইটেম, দৈনিক স্ট্রিক, এবং খোলা ট্রেড ও লিস্টিং। ভল্ট ও ট্রেডিংয়ের অর্জন আইটেমের সাথে রিসেট হয়েছে। গেম নাইট ★ খেতাব আর কোড থেকে পাওয়া খেতাব থেকে গেছে, আর টেস্টাররা বিটা পিন রেখেছেন। টানা-রক্ষাও রিসেট হয়েছে, আর সংগ্রহযোগ্য আইটেমের নম্বর আবার নতুন করে শুরু হয়েছে।',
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
        to: 'https://apps.apple.com/app/id6746734390',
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
    textAhead: {
      en: { title: 'Full launch', body: 'The full launch of the new SpySocial (version 2.2) on iPhone and Android: Play Online, Spy Sketch, your own agent and more.' },
      ru: { title: 'Официальный запуск', body: 'Официальный запуск нового SpySocial (версия 2.2) на iPhone и Android: «Играть онлайн», Spy Sketch, собственный агент и многое другое.' },
      es: { title: 'Lanzamiento completo', body: 'El lanzamiento completo del nuevo SpySocial (versión 2.2) en iPhone y Android: Jugar en línea, Spy Sketch, tu propio agente y más.' },
      fr: { title: 'Lancement complet', body: 'Le lancement complet du nouveau SpySocial (version 2.2) sur iPhone et Android : Jouer en ligne, Spy Sketch, ton propre agent et plus encore.' },
      'pt-BR': { title: 'Lançamento completo', body: 'O lançamento completo do novo SpySocial (versão 2.2) no iPhone e no Android: Jogar online, Spy Sketch, seu próprio agente e mais.' },
      id: { title: 'Peluncuran penuh', body: 'Peluncuran penuh SpySocial baru (versi 2.2) di iPhone dan Android: Main online, Spy Sketch, agenmu sendiri, dan lainnya.' },
      'zh-Hans': { title: '正式上线', body: '全新 SpySocial（2.2 版）在 iPhone 和 Android 上的正式上线：在线游戏、Spy Sketch、属于你自己的特工，还有更多。' },
      hi: { title: 'पूर्ण लॉन्च', body: 'नए SpySocial (वर्ज़न 2.2) का iPhone और Android पर पूर्ण लॉन्च: ऑनलाइन खेलें, Spy Sketch, आपका अपना एजेंट और भी बहुत कुछ।' },
      ar: { title: 'الإطلاق الكامل', body: 'الإطلاق الكامل للنسخة الجديدة من SpySocial (الإصدار 2.2) على iPhone وAndroid: اللعب عبر الإنترنت وSpy Sketch وعميلك الخاص والمزيد.' },
      bn: { title: 'অফিশিয়াল লঞ্চ', body: 'iPhone ও Android-এ নতুন SpySocial (ভার্সন 2.2)-এর অফিশিয়াল লঞ্চ: অনলাইনে খেলা, Spy Sketch, আপনার নিজের এজেন্ট এবং আরও অনেক কিছু।' },
    },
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
    date: 'December 11, 2026',
    endDate: 'December 12, 2026',
    links: [
      {
        to: '/game-night-rules',
        label: {
          en: 'Game Night rules',
          ru: 'Правила игрового вечера',
          es: 'Reglas de la Noche de Juegos',
          fr: 'Règles de la Soirée jeux',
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
        body: 'Game Night opens with two nights of Spy Talk at tables of 4: Friday, December 11, 8 to 9 PM Eastern (5 to 6 PM Pacific), and Saturday, December 12, 2 to 3 PM Eastern (11 AM to noon Pacific). Earn Game Night Intel for every win, and earn the new Opening Night title. Come to either night or both. Each night is one hour. Play it in the SpySocial phone app (iPhone or Android), not in a browser.',
        points: ["Update, December 12: Saturday's night was cancelled. New Game Nights are announced in the app, in our Discord and here on the News page."],
      },
      ru: {
        title: 'Вечер открытия',
        body: 'Первый игровой вечер пройдёт в два дня: в пятницу, 11 декабря, с 20:00 до 21:00 по восточному времени США (с 17:00 до 18:00 по тихоокеанскому), и в субботу, 12 декабря, с 14:00 до 15:00 по восточному времени (с 11:00 до 12:00 по тихоокеанскому). Играйте в Spy Talk за столами на 4 игрока, получайте разведданные игрового вечера за каждую победу и новый титул «Вечер открытия». Приходите в любой из дней или в оба. Каждый вечер длится один час. Играть нужно в мобильном приложении SpySocial (iPhone или Android), а не в браузере.',
        points: ["Обновление от 12 декабря: субботний вечер отменён. О новых игровых вечерах мы объявляем в приложении, в нашем Discord и здесь, в «Новостях»."],
      },
      es: {
        title: 'Noche de Apertura',
        body: 'La Noche de Juegos arranca con dos noches de Spy Talk en mesas de 4: el viernes 11 de diciembre, de 8 a 9 p. m., hora del Este de EE. UU. (de 5 a 6 p. m., hora del Pacífico), y el sábado 12 de diciembre, de 2 a 3 p. m., hora del Este (de 11 a. m. a 12 p. m., hora del Pacífico). Gana Intel de Noche de Juegos con cada victoria y consigue el nuevo título Noche de Apertura. Ven a una noche o a las dos. Cada noche dura una hora. Se juega en la app de SpySocial para móvil (iPhone o Android), no en el navegador.',
        points: ["Actualización, 12 de diciembre: la noche del sábado se canceló. Las próximas Noches de Juegos se anuncian en la app, en nuestro Discord y aquí, en Noticias."],
      },
      fr: {
        title: "Soirée d'ouverture",
        body: 'La Soirée jeux commence par deux soirées de Spy Talk, à des tables de 4 : le vendredi 11 décembre, de 20 h à 21 h, heure de l’Est américain (de 17 h à 18 h, heure du Pacifique), et le samedi 12 décembre, de 14 h à 15 h, heure de l’Est (de 11 h à 12 h, heure du Pacifique). Gagne de l’Intel de Soirée jeux à chaque victoire et décroche le nouveau titre Soirée d’ouverture. Viens à l’une ou aux deux. Chaque soirée dure une heure. Elle se joue dans l’appli mobile SpySocial (iPhone ou Android), pas dans un navigateur.',
        points: ["Mise à jour du 12 décembre : la soirée du samedi a été annulée. Les prochaines Soirées jeux sont annoncées dans l'appli, sur notre Discord et ici, dans les Actualités."],
      },
      'pt-BR': {
        title: 'Noite de Abertura',
        body: 'A Noite de Jogos começa com duas noites de Spy Talk em mesas de 4: sexta-feira, 11 de dezembro, das 20h às 21h no horário do leste dos EUA (das 17h às 18h no horário do Pacífico), e sábado, 12 de dezembro, das 14h às 15h no horário do leste (das 11h às 12h no horário do Pacífico). Ganhe Intel da Noite de Jogos a cada vitória e conquiste o novo título Noite de Abertura. Venha a uma ou às duas. Cada noite dura uma hora. Joga-se no app do SpySocial para celular (iPhone ou Android), não no navegador.',
        points: ["Atualização, 12 de dezembro: a noite de sábado foi cancelada. As próximas Noites de Jogos são anunciadas no app, no nosso Discord e aqui, em Notícias."],
      },
      id: {
        title: 'Malam Pembukaan',
        body: 'Malam Permainan dibuka dengan dua malam Spy Talk di meja berisi 4 pemain: Jumat, 11 Desember, pukul 20.00–21.00 waktu bagian timur AS (17.00–18.00 waktu Pasifik), dan Sabtu, 12 Desember, pukul 14.00–15.00 waktu bagian timur AS (11.00–12.00 waktu Pasifik). Dapatkan Intel Malam Permainan untuk setiap kemenangan dan raih gelar baru Malam Pembukaan. Datang ke salah satu atau keduanya. Setiap malam berlangsung satu jam. Dimainkan di aplikasi SpySocial di ponsel (iPhone atau Android), bukan di browser.',
        points: ["Pembaruan, 12 Desember: malam hari Sabtu dibatalkan. Malam Permainan berikutnya diumumkan di aplikasi, di Discord kami, dan di sini, di Kabar."],
      },
      'zh-Hans': {
        title: '开幕之夜',
        body: '游戏之夜将以两场 Spy Talk（4 人一桌）开幕：12 月 11 日周五美国东部时间晚上 8 点至 9 点（太平洋时间下午 5 点至 6 点），以及 12 月 12 日周六美国东部时间下午 2 点至 3 点（太平洋时间上午 11 点至中午 12 点）。每赢一局都能获得游戏之夜情报，还能赢得全新称号“开幕之夜”。任选一场或两场都来。每晚时长一小时。请在 SpySocial 手机应用（iPhone 或 Android）中游玩，不能在浏览器里玩。',
        points: ["12 月 12 日更新：周六那场已取消。之后的游戏之夜会在应用内、我们的 Discord 和这里的“最新消息”公布。"],
      },
      hi: {
        title: 'ओपनिंग नाइट',
        body: 'गेम नाइट की शुरुआत Spy Talk की दो नाइट्स से होगी: शुक्रवार, 11 दिसंबर, अमेरिकी ईस्टर्न टाइम के मुताबिक रात 8 से 9 बजे तक (पैसिफ़िक टाइम शाम 5 से 6 बजे), और शनिवार, 12 दिसंबर, ईस्टर्न टाइम दोपहर 2 से 3 बजे तक (पैसिफ़िक टाइम सुबह 11 से दोपहर 12 बजे)। हर जीत पर गेम नाइट इंटेल पाएँ और नया ओपनिंग नाइट टाइटल कमाएँ। कोई भी एक चुनें या दोनों खेलें। हर टेबल पर 4 खिलाड़ी होते हैं। हर रात एक घंटे की है। इसे SpySocial के फ़ोन ऐप (iPhone या Android) में खेलें, ब्राउज़र में नहीं।',
        points: ["अपडेट, 12 दिसंबर: शनिवार की रात रद्द कर दी गई। आगे की गेम नाइट की घोषणा ऐप में, हमारे Discord पर और यहाँ समाचार में होगी।"],
      },
      ar: {
        title: 'ليلة الافتتاح',
        body: 'تنطلق ليلة الألعاب بليلتين من Spy Talk: الجمعة 11 ديسمبر، من 8 إلى 9 مساءً بتوقيت شرق الولايات المتحدة (من 5 إلى 6 مساءً بتوقيت المحيط الهادئ)، والسبت 12 ديسمبر، من 2 إلى 3 عصرًا بتوقيت شرق الولايات المتحدة (من 11 صباحًا إلى 12 ظهرًا بتوقيت المحيط الهادئ). اربح إنتل ليلة الألعاب مع كل فوز واحصل على لقب «ليلة الافتتاح» الجديد. يمكنك اختيار إحدى الليلتين أو اللعب في الاثنتين. كل طاولة تضم 4 لاعبين. مدة كل ليلة ساعة واحدة. تُلعب في تطبيق SpySocial على الهاتف (iPhone أو Android)، وليس في المتصفح.',
        points: ["تحديث، 12 ديسمبر: أُلغيت ليلة السبت. نعلن عن ليالي الألعاب القادمة في التطبيق وعلى Discord الخاص بنا وهنا في صفحة الأخبار."],
      },
      bn: {
        title: 'ওপেনিং নাইট',
        body: 'গেম নাইট শুরু হবে Spy Talk-এর দুটি রাত দিয়ে: শুক্রবার, 11 ডিসেম্বর, মার্কিন ইস্টার্ন টাইম রাত 8টা থেকে 9টা (প্যাসিফিক টাইম বিকেল 5টা থেকে সন্ধ্যা 6টা), এবং শনিবার, 12 ডিসেম্বর, ইস্টার্ন টাইম দুপুর 2টা থেকে 3টা (প্যাসিফিক টাইম সকাল 11টা থেকে দুপুর 12টা)। প্রতিটি জয়ে গেম নাইট ইন্টেল পান এবং নতুন ওপেনিং নাইট টাইটেল অর্জন করুন। যেকোনো একটিতে আসুন বা দুটোতেই খেলুন। প্রতিটি টেবিলে 4 জন খেলোয়াড়। প্রতিটি রাত এক ঘণ্টার। এটি খেলুন SpySocial ফোন অ্যাপে (iPhone বা Android), ব্রাউজারে নয়।',
        points: ["আপডেট, 12 ডিসেম্বর: শনিবারের রাতটি বাতিল হয়েছে। পরের গেম নাইটগুলোর ঘোষণা হবে অ্যাপে, আমাদের Discord-এ আর এখানে, খবর পেজে।"],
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
const NEWS_DONE: NewsEntry[] = RESET_DONE ? ALL_ENTRIES.map((e) => (e.textDone ? { ...e, text: { ...e.text, ...e.textDone } } : e)) : ALL_ENTRIES

/** SITE-WEBCLOSE-GAPS-1206: before the launch flip (LIVE.launchSite off), an entry's textAhead (the launch card: no "is out" while it is still under Coming up). */
export const NEWS: NewsEntry[] = LIVE.launchSite ? NEWS_DONE : NEWS_DONE.map((e) => (e.textAhead ? { ...e, text: { ...e.text, ...e.textAhead } } : e))
