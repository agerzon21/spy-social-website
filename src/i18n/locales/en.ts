/**
 * The site's words in English: the source every other language follows (src/i18n/locales/*.ts are typed
 * `Strings`, this file's shape, so a missing or extra key fails the build) and the fallback.
 *
 * For translators:
 * - Tags mark the parts a page styles or links: <b>bold</b>, <link>a link</link>, <link2>a second link</link>,
 *   <em>accent</em>. Keep every tag, translate the words inside it, and move it wherever the sentence needs it.
 *   A self-closing tag (<email/>) is replaced whole by the page (an address, a link): keep it as it is.
 *   Only those tag names are tags: the "<code>" in "spysocial.app/join/<code>" is shown as written (a stand-in for a
 *   room code), so translate the word inside the angle brackets.
 * - Functions take the values the page fills in (a number, a name, a date); write the sentence round them, with
 *   the plural or gender the language needs.
 * - Arrays keep their length and order (each item is a bullet, a step or a card the page draws in that order).
 * - Game words are the app's own (localization/translations in the app repo): Spy Talk, Spy Sketch, Local, Spy,
 *   Play Online, Find a Game, Create Room, the Agent colours. Button and screen names in <b> are the app's labels.
 * - Code words in the release notes (useBackPressGuard, rgba, server_now()) stay as they are.
 * - Product names on the merch (the TRUST NO ONE. hoodie, the I'm Not the Spy tee) stay in English: that's what is
 *   printed on them.
 */
const en = {
  /** The page's <title> and description for search engines and tabs, per page. */
  meta: {
    siteName: 'SpySocial',
    /** The link-preview card's picture, for a screen reader and where the picture doesn't load (og:image:alt): the line-up
     * on the card (scripts/share-cards.mjs), after its poster line. scripts/prerender.mjs puts it in each language's file. */
    cardAlt: 'Five agents in a police line-up, one in the spotlight.',
    defaultTitle: 'SpySocial — The Party Game of Social Deception',
    description:
      'Gather your friends and find the spy — or fool everyone trying. Free real-time multiplayer party game for 3–21 players. Available on iOS and Google Play.',
    titles: {
      /** /beta: the playtest page (now the holding page between Beta 2 and Beta 3). */
      beta: 'Beta 3: the final SpySocial playtest',
      /** The transparency page (/transparency), live with LIVE.transparencyPage. */
      /** The collectibles ledger (/ledger), live with LIVE.mintedCollectibles. */
      ledger: "Collectibles ledger",
      /** The Archive (archive.spysocial.app: /, /uniques, /u/<item>/<serial>), live with LIVE.mintedCollectibles. */
      archive: "The Archive",
      /** The Market (market.spysocial.app and its pages), live with LIVE.marketSite: the Black Market's prices. */
      market: "Black Market prices",
      transparency: "Transparency report",
      /** The Game Night rules page (/game-night-rules), live with LIVE.gameNightRules. */
      gameNightRules: "Game Night rules",
      /** The giveaways hub (/giveaway): one card per platform's giveaway (Dec 2026; English only). */
      giveaway: "Giveaways",
      /** The Instagram giveaway rules page (/instagram-giveaway, Dec 2026; English only). */
      instagramGiveaway: "Instagram Giveaway rules",
      threadsGiveaway: "Threads Giveaway rules",
      xGiveaway: "X Giveaway rules",
      discordGiveaway: "Discord Giveaway rules",
      faq: "Help & FAQ",
      contact: 'Contact us',
      rules: 'Community rules',
      safety: 'Safety',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      childSafety: 'Child Safety Standards',
      whatsNew: "What's New",
      /** News and announcements (/news). */
      news: "News",
      roadmap: 'Roadmap',
      /** The press kit (/press, press-page-1116). */
      press: 'Press kit',
      deleteAccount: 'Delete your account',
      join: 'Join a game',
      joinEvent: 'Public Game Night',
      resetPassword: 'Reset your password',
      /** /reset-password once passwords are gone (LIVE.passwordless; set by the page's own Helmet). */
      resetPasswordCode: "Sign in with a code",
      confirmSuccess: 'Email confirmed',
      notFound: 'Page not found',
    },
    /** Each page's own description for search results; the home page and the unlisted pages use `description`. */
    descriptions: {
      beta: 'Beta 3 is done. Thank you to everyone who played. SpySocial is out now on the App Store and Google Play. Join our Discord for Game Nights and news.',
      ledger: "The public record of every minted SpySocial collectible: each copy and its number. Anyone can check it.",
      archive: "Every SpySocial Unique on the record: its picture, number, attributes, how it was minted and every sale, with no player named.",
      market: "What every SpySocial item sells for on the Black Market: prices from players’ trades, the biggest rises and falls and the most traded items, with no player named.",
      transparency: "Each month, how much Intel was made, spent and corrected in SpySocial, every incident and every rule change, with no player named.",
      gameNightRules: "The rules for SpySocial's Game Night: when it runs, who can take part, how to get the night's titles, and the developer's bonus title.",
      /** The same page once LIVE.gnRewardsRules is on: Game Night Intel, the ★ titles and Game Night Intercepts replace the night's titles (howto-truth-1117). */
      gameNightRulesRewards: "The rules for SpySocial's Game Night: when it runs, who can take part, and how Game Night Intel, the ★ titles and Game Night Intercepts work.",
      /** The giveaways hub (/giveaway; the page itself is English only). */
      giveaway: "SpySocial's giveaways on Instagram, Threads, X and Discord: in each one, 5 winners get 3 months of SpySocial Membership. The dates and the official rules of every giveaway.",
      /** The Instagram giveaway rules (/instagram-giveaway, Dec 2026; the page itself is English only). */
      instagramGiveaway: "The official rules of SpySocial's Instagram giveaway: 5 winners each get 3 months of SpySocial Membership. Who can enter, how to enter, the dates and how winners are picked.",
      threadsGiveaway: "The official rules of SpySocial's Threads giveaway: 5 winners each get 3 months of SpySocial Membership. Who can enter, how to enter, the dates and how winners are picked.",
      xGiveaway: "The official rules of SpySocial's X giveaway: 5 winners each get 3 months of SpySocial Membership. Who can enter, how to enter, the dates and how winners are picked.",
      discordGiveaway: "The official rules of SpySocial's Discord giveaway: 5 winners each get 3 months of SpySocial Membership. Who can enter, how to enter, the dates and how winners are picked.",
      faq: "SpySocial help: how to play Spy Talk and Spy Sketch, Play Online, private rooms and Game Night, friends, trading, the Black Market, Intercepts, Intel, membership, your account, safety and troubleshooting.",
      contact: 'Contact the SpySocial team: email support@spysocial.app for help with the app, your account or anything else.',
      rules: "SpySocial's community rules: be kind, bluff but don't cheat, keep personal information private, and what happens when someone breaks the rules.",
      safety: 'Safety at SpySocial for players 13 to 17 and for parents and carers: how to leave, block and report, and where to get help.',
      privacy: 'How SpySocial collects, uses and protects your personal data, who receives it, how long we keep it, and your privacy rights.',
      terms: 'The terms for using SpySocial: who can play, your account and content, public rooms, the community rules, moderation and appeals.',
      childSafety: "SpySocial's standards against child sexual abuse and exploitation: what we prohibit, how to report a concern, what we do, and our child safety contact.",
      whatsNew: 'Release notes for SpySocial: new features, fixes and improvements in each version of the app.',
      news: "SpySocial news and announcements: the beta tests, the full launch and Game Nights, with dates, times and how to take part.",
      roadmap:
        "What's coming to SpySocial: everything in version 2.2, from Play Online and Spy Sketch to automatic chat translation, and what's planned next: ranked games, seasons and tournaments.",
      press: "SpySocial's press kit: what the game is, the fact sheet, the launch date, logos and screenshots to download, and the press contact.",
      deleteAccount: 'How to delete your SpySocial account and its data, in the app or by email, and what stays for a while after.',
    },
  },

  /** The header's language menu. */
  language: {
    /** The button's accessible name; `name` is the current language's own name. */
    button: (name: string) => `Language: ${name}. Change language`,
    menu: 'Language',
  },

  header: {
    home: 'SpySocial home',
    /** A keyboard's first stop on every page, shown only while it has focus: jumps past the header to the page. */
    skip: 'Skip to content',
    nav: 'Site',
    /** The link to the home page's room-code box, on a computer or tablet. */
    join: 'Join a room',
    /** The same link on a phone, where the header has little room: one short word if you can. */
    joinShort: 'Join',
    signIn: 'Sign in',
    /** The Market (market.spysocial.app) and the Archive (archive.spysocial.app), in the words their own headers use (their nav's
     * first link). www's pages only, and only where the row has room (shell.module.css); the footer carries both everywhere. */
    market: 'Market',
    archive: 'Archive',
    shop: 'Shop',
    /** The header's light / dark switch's one name (a switch: on = the light theme, off = dark; its state is read out separately). */
    lightMode: 'Light mode',
    /** The logo's menu (components/LogoMenu, site-nav-1202): play.spysocial.app's logo menu's words (the app's
     * localization/translations/deskLogo1118.ts), the same in every language. `menu` is the logo's name for a screen reader. */
    siteMenu: { menu: 'SpySocial menu', game: 'Game Home (Play)', site: 'Home (spysocial.app)', market: 'Black Market', archive: 'The Archive', help: 'Help' },
  },

  footer: {

    /** The link to the Market (LIVE.marketSite). */

    market: "Black Market Prices",
    /** The link to the Archive (archive.spysocial.app; LIVE.uniqueArchive), as its own header names it. */
    archive: "Archive",
    /** The link to the transparency page (LIVE.transparencyPage). */
    transparency: "Transparency",
    /** The link to the Game Night rules, once they're live (LIVE.gameNightRules). */
    gameNightRules: "Game Night Rules",
    /** The link to the /beta playtest page, shown only until sign-ups close. */
    beta: "Beta 2 playtest",
    tagline: 'The party game of social deception.',
    play: 'Play',
    explore: 'Explore',
    discord: 'Discord',
    legal: 'Legal & Safety',
    browser: 'Play in Your Browser',
    /** Once LIVE.webPlayClosed is on (WEBPLAY-COPY-1204): the browser link says the account, not play. */
    browserAccount: 'Your account in the browser',
    signIn: 'Sign in',
    whatsNew: "What's New",
    /** The link to the news page (/news). */
    news: "News",
    /** The link to the roadmap page, once it's announced (LIVE.roadmap). */
    roadmap: 'Roadmap',
    /** The link to the press kit (/press). */
    press: 'Press',
    /** The link to the giveaways hub (/giveaway). */
    giveaways: "Giveaways",
    rules: 'Rules',
    support: 'Support',
    contact: 'Contact',
    shop: 'Shop',
    privacy: 'Privacy',
    terms: 'Terms',
    childSafety: 'Child Safety',
    safety: 'Safety',
    deleteAccount: 'Delete Account',
    rights: (year: number, holder = 'SpySocial') => `© ${year} ${holder}. All rights reserved`,
    follow: 'Follow SpySocial',
    /** A social account's link, for screen readers: "SpySocial on Instagram". */
    on: (network: string) => `SpySocial on ${network}`,
    discordHandle: 'SpySocial server',
  },

  /** Shown at the top of a page whose text is English only, or translated with the English text binding. */
  notice: {
    englishOnly: 'This page is available in English only. The English version applies.',
    translated: 'This page is a translation. If it differs from the English version, the English version applies.',
    readEnglish: 'Read it in English',
    /** Delete Account: the two sections that come from the Privacy Policy. */
    englishSections: 'The two sections below are part of our Privacy Policy and are available in English only. The English version applies.',
  },

  common: {
    lastUpdated: (date: string) => `Last updated: ${date}`,
    goHome: 'Go Home',
    close: 'Close',
    openInApp: 'Open in SpySocial',
    appStore: 'Download on the App Store',
    googlePlay: 'Get it on Google Play',
    /** On an iPhone, under Open in SpySocial. */
    noAppIos: "Don't have the app? Download",
    /** On an Android phone, under Open in SpySocial. */
    noAppAndroid: "Don't have the app? Get it",
    playInBrowser: 'Play in Your Browser',
    /** lib/lazyPage: a page that wouldn't load after three reloads (components/ReloadNotice). */
    reloadTitle: 'Please reload',
    reloadText: 'This page didn\'t finish loading. Reloading usually fixes it.',
    reload: 'Reload',
  },

  /** The store badges: the small line over the store's name, as each store words its badge in the language. */
  badges: {
    /** The line over the store's name ('' if the store's badge has none in the language). */
    appStoreSmall: 'Download on the',
    /** The store's name as the badge writes it (French: l’App Store). */
    appStoreName: 'App Store',
    /** A line under the name, where the store's badge puts its words after it (Chinese: 下载). Usually ''. */
    appStoreAfter: '',
    appStoreLabel: 'Download on the App Store',
    playSmall: 'Get it on',
    playName: 'Google Play',
    /** A line under the name (Hindi: पर पाएं). Usually ''. */
    playAfter: '',
    playLabel: 'Get it on Google Play',
  },

  home: {
    hero: {
      eyebrow: 'The party game of social deception',
      /** The poster line, set huge. Short and punchy: it must fit a 320 px phone. */
      title: 'Trust no one',
      /** The full stop after it, in the accent colour (your language's own mark). */
      titleMark: '.',
      lede: '<b>Find the spy — or fool everyone trying.</b> One of your friends is the spy. Everyone else knows the secret location. Ask questions or draw clues, then vote before the spy works out where you are.',
      facts: ['3–21 players', 'Real-time multiplayer', 'Free to play'],
      browser: 'Play in your browser',
      /** Once LIVE.webPlayClosed is on (WEBPLAY-COPY-1204): the browser link says the account, not play. */
      browserAccount: 'Your account in the browser',
      joinCode: 'Join with a room code',
      signIn: 'Sign in',
    },
    /** A creator's YouTube Short in the home hero (LIVE.creatorShort, components/home/HeroShort). The page fills in the creator's name. */
    creatorShort: {
      eyebrow: 'Creator spotlight',
      title: (creator: string) => `Watch ${creator} play Spy Sketch`,
      credit: (creator: string) => `Video: <link>${creator}</link>`,
      cta: 'Play free in your browser',
      play: (creator: string) => `Play ${creator}'s video`,
      consent: 'Pressing play loads the video from YouTube, which may set cookies. <link>Privacy Policy</link>',
    },
    /** Variant B of the home hero's Short (components/home/HeroShort): Opening Night's two days in Eastern time; the page adds the visitor's own times (Intl, the page's language) when they differ. */
    heroShort: {
      openingNight: 'Opening Night',
      when: 'Fri Dec 11, 8–9 PM ET · Sat Dec 12, 2–3 PM ET',
      yourTime: (fri: string, sat: string) => `Your time: ${fri} · ${sat}`,
    },
    lineup: {
      group: 'A line-up of five agents. Tap one to accuse them.',
      accuse: (n: number) => `Accuse suspect ${n}`,
      wasSpy: (n: number) => `Suspect ${n} was the spy`,
      isLocal: (n: number) => `Suspect ${n} is a Local`,
      /** The stamps on an accused suspect (short: they sit on a figure). */
      stampSpy: 'Spy!',
      stampLocal: 'Local',
      tap: 'Tap a suspect to accuse',
      /** The Easter egg (owner 2026-10-17): the spy accused on the very first try shows the reward code SPOTTED. */
      eggFound: 'Sharp eye! You spotted the spy on your first try.',
      eggWhere: 'Your code for a secret title in the app (Account > Settings > Enter a Code):',
    },
    how: {
      eyebrow: 'How it plays',
      title: 'Talk your way out. Or draw.',
      sub: 'Two games, one rule: everyone at the table knows the secret except the spy.',
      talk: {
        secret: 'The secret is a location',
        name: 'Spy Talk',
        text: 'Take turns asking and answering one question each. Too vague and you look like the spy. Too obvious and the spy finds out where you are.',
        alt: 'Spy Talk: each player asks one question and another player answers',
      },
      sketch: {
        secret: 'The secret is a word',
        name: 'Spy Sketch',
        text: 'Take turns drawing it on one shared whiteboard. The spy draws along without knowing what it is, and hopes nobody notices.',
        alt: 'Spy Sketch: players take turns drawing the secret word while the spy fakes it',
      },
    },
    round: {
      eyebrow: 'One round',
      title: 'Four beats',
      steps: [
        {
          title: 'The card',
          text: 'You see the secret, or a card that just says Spy.',
          alt: "Role reveal: the spy's card says Spy, so they have to find out where everyone is",
        },
        { title: 'The questions', text: 'Prove you know it without giving it away.', alt: 'The question card mid-round' },
        { title: 'The vote', text: 'Call a vote on whoever sounds off.', alt: 'Voting: everyone votes for the player they suspect is the spy' },
        {
          title: 'The gamble',
          text: 'The spy can risk a guess at the secret. Right wins, wrong is out.',
          alt: 'The spy picks the location from the list to win the round',
        },
      ],
      win: 'Locals win by voting out every spy. Spies win by guessing the secret, or by staying hidden to the end.',
    },
    who: {
      eyebrow: 'Who you play with',
      titleOnline: 'Your crew. Or strangers.',
      titleCrew: 'Bring your crew.',
      sub: 'Everyone plays on their own phone or tablet, around one table or on a call.',
      privateTitle: 'Private room',
      privateText: 'Up to 21 players. Friends join with a QR code, an invite link or the room code. You pick the mode and the rules.',
      howJoin: [
        "<b>Scan</b> the QR code on the host's screen",
        '<b>Tap</b> the invite link they send',
        '<b>Type</b> the room code here or in the app',
      ],
      onlineTitle: 'Play Online',
      onlineText: 'Find a Game seats you at a table of 4 or 8. Strangers never see your name, only your Agent Color. Scheduled game nights too.',
      agentsLabel: 'Agent Colors',
      /** The names strangers see: the app's own (Agent Colours). */
      agents: {
        Teal: 'Agent Teal',
        Coral: 'Agent Coral',
        Rose: 'Agent Rose',
        Lime: 'Agent Lime',
        Yellow: 'Agent Yellow',
        Lilac: 'Agent Lilac',
        Blue: 'Agent Blue',
        Mint: 'Agent Mint',
      },
      needsAccount: 'Play Online needs a free account.',
    },
    joinForm: {
      label: 'Room code',
      button: 'Join',
      note: "The code on the host's screen, 4 to 8 letters and numbers.",
    },
    langs: {
      eyebrow: 'Ten languages',
      title: 'Same table. Your language.',
      sub: 'Every player sees the game in their own language, the secret included.',
      listLabel: 'Languages',
      chatAlt: 'Chat translation: a Spanish message in the lobby chat shown in English',
      chatAuto: 'Chat too: a message in another language is translated into yours as it arrives.',
      chatTap: 'Chat too: tap Translate on any message to read it in yours.',
      trioLabel: 'One role card in three languages',
      cardAlts: [
        "Role reveal: a Local's card shows the secret location, Observatory",
        'Role card in Spanish: Observatorio',
        'Role card in Russian: Обсерватория',
      ],
    },
    safety: {
      title: 'For ages 13 and up',
      /** Which report tools the app has decides the sentence. */
      text: (o: { messages: boolean; drawings: boolean }) =>
        `Report or block any player${
          o.messages && o.drawings
            ? ', and report a message or a drawing'
            : o.messages
              ? ', and report a message'
              : o.drawings
                ? ', and report a drawing'
                : ''
        }. Rooms with a player under 18 block links, email addresses, phone numbers and social accounts for everyone, and reports involving a player under 18 are read first.`,
      rules: 'Community rules',
      childSafety: 'Child safety',
      safety: 'Safety',
      privacy: 'Privacy',
    },
    shop: {
      eyebrow: 'The shop',
      title: 'Wear the alibi',
      text: "The TRUST NO ONE. hoodie, the I'm Not the Spy tee and more. Printed and shipped by our shop partner.",
      cta: 'Visit the shop',
      hoodieAlt: "The hoodie's back print: TRUST NO ONE. with the spy head peeking over the top",
      teeAlt: "The tee's back print: (I WAS THE SPY 😂)",
    },
    final: {
      title: 'Your table is waiting',
      text: 'Free to play, no ads.',
      /** Shown once the released app sells memberships (LIVE.purchases). The only things sold are memberships. */
      purchases: 'Optional memberships if you want more places and words.',
    },
  },

  /** The Community Rules (part of the Terms of Service). */
  rules: {
    title: 'Community rules',
    intro: (o: { onePool: boolean; photos: boolean }) =>
      `Public rooms${o.onePool ? " (Play Online's tables and our game nights)" : ''} put you in a game with people you don't know. These rules keep it fun for everyone. They apply to names,${o.photos ? ' photos,' : ''} chat, drawings and how you play, in public and private rooms, and they're part of our <link>Terms of Service</link>.`,
    kind: {
      title: '1. Be kind',
      hate: "No hate or harassment: no insults aimed at a player, slurs, or attacks on anyone's identity.",
      sexual: (photos: boolean) => `No sexual content in chat, names${photos ? ', photos' : ''} or drawings.`,
      threats: 'No threats, and nothing that encourages anyone to hurt themselves.',
      selfHarm:
        'Nothing that encourages, promotes or gives instructions for suicide, self-harm, eating disorders or dangerous challenges. This goes for everyone, in every room.',
    },
    bluff: {
      title: "2. Bluff, don't cheat",
      lying: 'Lying and bluffing are the game. They are never a reason to report anyone.',
      cheating: 'Revealing the word or location, or agreeing with other players outside the game, is cheating.',
      leaving: 'Leaving games on purpose, going idle or stalling a round spoils it for the rest of the room.',
      /** LIVE.antiCheat1203 (anticheat-terms-1203): bots, farming and alt accounts are cheating; take-back follows the Intel and items; a good-faith buyer gets the Intel back. */
      fairPlay: "Bots, scripts, farming, losing games on purpose and using several accounts to collect rewards are cheating too. We can ban every account involved and take back the Intel and items that came from it, wherever they ended up. If you bought such an item in good faith, we give you back the Intel you paid for it.",
      online: (onePool: boolean) =>
        `In Play Online, missing a start or leaving a game that has started gives you a short break from ${onePool ? 'Play Online' : 'public games'} (5 minutes, longer if you keep leaving).`,
    },
    privacy: {
      title: '3. Keep it private',
      personal: "Don't share real names, addresses, phone numbers or social handles, yours or anyone else's.",
      spam: 'No ads, spam or links in public rooms.',
      minors:
        "In any room or party with a player under 18 or one who hasn't told us their age, links, email addresses, phone numbers, social accounts and other personal details (a home address, where someone lives, a school, a real name) are blocked for everyone. At Play Online tables and game nights they're always blocked.",
    },
    reports: {
      title: '4. A person reads reports',
      text: (o: { messages: boolean; drawings: boolean }) =>
        `Long-press a player to report or block them.${
          o.messages ? ' Long-press a message, question or answer to report it: the report includes it and the chat around it.' : ''
        }${o.drawings ? ' You can also report a drawing.' : ''} A person reads every report within 24 hours. Public chat is kept for 14 days so reports can be checked; the player you report isn't told who sent it.`,
    },
    /** Section 5, once members can make packs (LIVE.customPacks); `community` shows once Community Packs are live (LIVE.communityPacks). */
    packs: {
      title: '5. Custom packs',
      intro: 'The packs members make follow these rules too: the name, the description and every entry.',
      rules: [
        'Nothing these rules ban anywhere else: no hate, sexual content or threats, and nothing unsuitable for players 13 and older.',
        'No personal information and no real people you know: no classmates, teachers or neighbors, and no addresses, phone numbers, schools or social handles.',
        'No ads, links or spam, and only your own work.',
      ],
      community:
        'Community Packs: a person on our team reads every pack before anyone else can see it. We can turn a pack down, take it out of Community Packs, or stop an account from sharing packs if it breaks these rules. Any player can report a Community Pack, and a person reads every report within 24 hours.',
      /** Swearing (owner 2026-10-28; app server 20261201790000_pack_swear_mask), shown with `community`. */
      swearing:
        "Swearing: fine in the packs you play in your own private rooms, never in Community Packs, because players under 18 use them. If a title has a swear in it (a movie's, say), Community Packs show it censored: its first letter, then asterisks (S***). Strong swear words aren't allowed there at all.",
    },
    child: {
      title: 'Child safety',
      text: 'We never allow sexual content involving anyone under 18, or anyone trying to groom, sexualize or exploit a child. We remove it, ban the accounts involved, and report it to the National Center for Missing & Exploited Children (NCMEC) as the law requires. If you see anything like this, email <email/> with "Child safety" in the subject, and report the player in the app if you shared a room with them. You can also report it directly to NCMEC\'s <link>CyberTipline</link> (1-800-843-5678). If a child is in immediate danger, call your local emergency number first. Our <link2>Child Safety Standards</link2> say more.',
      /** The email's subject line (English, so our inbox sorts it). */
      subject: 'Child safety',
    },
    breaking: {
      title: 'What happens when someone breaks the rules',
      text: "Usually a warning first. Repeated or serious problems lead to a chat mute (1 hour to 7 days), a pause from public rooms and Game Nights (1 to 30 days), or a ban. Sharing someone's personal information, or anything that sexualizes a child, can mean an immediate ban. Every notice in the app says what is limited, why, and until when, with an ID like S-207.",
      /** minorRooms: LIVE.safetyFacts1114 (legal-cov2-1114): a sexual drawing in a private room a minor can see comes off at once. */
      drawings: (minorRooms: boolean) =>
        "Drawings in public rooms and at Game Nights may be checked automatically at any time, and reported drawings are checked too. If a drawing you made breaks these rules, your account can be paused or banned from public rooms and Game Nights, however long you've played. In a public room, a turn that breaks these rules is taken off the drawing and counts as a strike: a warning first, then 3, 7 and 30 days without public rooms and Game Nights, and at the fifth strike in 90 days, for good. In any room, a hate symbol (a swastika counts, unless the round's word makes a religious meaning clear), a written slur or hate aimed at someone removes the player from the game and from public rooms and Game Nights for good, and a drawing that sexualizes a child ends the account and is handled as Child safety says above. Gore and monsters are fine. " +
        (minorRooms
          ? "In a private room where a player under 18, or one who hasn't told us their age, can see the drawing, a sexual drawing is taken off the board at once and a person on our team decides the rest. In other private rooms, a drawing is acted on automatically only when it's reported and as serious as the cases above; anything else is up to the person who reads the report. "
          : "In a private room, a reported drawing is acted on automatically only when it's that serious; anything else is up to the person who reads the report. ") +
        "To appeal, email us the code from your notice.",
      drawingsTesters:
        'For now, while we test it, the automatic drawing check runs only in games where every player is one of our testers (players trying a test version of the app).',
    },
    age: { title: 'Age', text: 'SpySocial is for players 13 and older.' },
    appeal: {
      title: 'Think we got it wrong?',
      text: 'Email <email/> and quote the ID from your notice. See also the <link>Terms of Service</link> and <link2>Privacy Policy</link2>.',
    },
  },

  /**
   * The Game Night rules (www.spysocial.app/game-night-rules), part of the Terms of Service: the text for the rewards
   * that are live (LIVE.gnRewardsRules + LIVE.gnTiers4_1120; src/pages/GameNightRules.tsx). Game words are the app's
   * (localization/translations gnRewards1117, gnTiers1120, rarity, afterHoursBackdrop): Game Night Intel, the ★ titles'
   * names, the tiers' names, the rarities, Blackout and the Eclipse. Numbers are exact: 500 for a win, 0 for a loss,
   * 400 / 800 / 1,600 / 3,200 and the odds. Tags: <b> a button's name or a stressed word, <link> / <link2> the page
   * links (see each), <email/> our support address.
   */
  gameNightRules: {
    title: 'Game Night Rules',
    what: {
      title: 'What Game Night is',
      text: "Game Night is online play SpySocial hosts on the nights we announce in the app (usually Friday from 8 to 9 PM and Saturday from 2 to 3 PM, Eastern Time). While it runs, the Home screen shows a Game Night card. Press <b>PLAY NOW</b> on the card to be seated with other Game Night players. Tables start by themselves as players arrive: bigger tables first, and smaller ones if not enough players are waiting. Each night has its own game. <b>PRIZES</b> on the card shows what you can earn there: Game Night Intel, the ★ titles and the Game Night Intercepts it buys.",
    },
    who: {
      title: 'Who can take part',
      /** <link>: the Terms of Service; <link2>: the Community Rules. `mods`: LIVE.moderatorRoomActions. */
      text: (mods: boolean) =>
        `Anyone who can play Play Online can take part: a SpySocial account with a confirmed email address or Apple or Google sign-in, aged 13 or older, who has accepted our <link>Terms of Service</link>. Game Night tables are Play Online tables: the <link2>Community Rules</link2> and every safety tool apply as at any other Play Online table (Report, Block, Leave and the chat filters). Like every Play Online table, they have no votes to remove a player or to end a game; a person reads every report, and SpySocial's developer, when he watches a table, can mute, remove or ban a player, or end the game, for safety or a broken rule.${mods ? ' With our permission, a volunteer moderator may also watch a Game Night table and help at it, and end a game or the night itself, each with a written reason.' : ''}`,
    },
    packs: {
      title: "The night's packs and settings",
      text: "We choose each Game Night's packs, from our own packs and from Community Packs our team has already reviewed and approved, and the settings its tables play with, which can differ from a standard Play Online table (for example how voting works). The (i) next to the night on Home and on its card shows the packs and every setting that differs. Everyone at a Game Night table plays the night's packs, whatever packs they have unlocked, and the night's settings are the same for every table of the same size.",
    },
    free: {
      title: 'No purchase necessary',
      text: 'Taking part is free. Nothing you buy in SpySocial (a membership: Agent, Elite or Spymaster) gives you more Game Night Intel, a ★ title or a better chance in a Game Night Intercept, and you never need to buy anything to take part or to earn them.',
    },
    intel: {
      title: 'Game Night Intel',
      text: "For each game you win at a Game Night table that <b>starts</b> during the night's hours, you get Game Night Intel: <b>500</b> for a win (the Locals win and you're a Local, or the spies win and you're a spy), but only if you took at least <b>half of your own turns</b> in that game. A loss gives <b>0</b>, and so does a game with no winner. A game that starts before the end and finishes after it still counts. Game Over shows what you got.",
      both: 'For Game Night Intel and the ★ titles:',
      /** Three bullets, in this order. */
      bullets: [
        "Playing means taking part: asking, answering, drawing or voting when the game gives you the chance. Chatting alone doesn't count.",
        "These get nothing: leaving a game before it ends, staying away from the game (not taking your turns), being removed from the table, a game that starts after the night's hours, a game that ends without a result because a player walked out, a game our fair-play checks flag, a table with a spybot, and accounts that are banned.",
        'A game pays, and counts toward the ★ titles, only if you took at least half of your own turns in it. A win you sat out gives no Game Night Intel and no title count. ★ Operative still counts a loss or a tie you played.',
      ],
      /** `launch`: LIVE.launchSite (off: the reset before SpySocial 2.2 opens to everyone is still to come). */
      spend: (launch: boolean) =>
        `Game Night Intel is earned only by playing at Game Night and by shredding a spare After Hours item (see Game Night Intercepts below). It can't be bought, traded, sold or given to anyone, a membership adds nothing to it, and it has <b>no cash value</b>. It's spent only on Game Night Intercepts.${launch ? '' : ' Before SpySocial 2.2 opens to everyone, Game Night Intercepts and their items are reset with everything else, and each account gets back all the Game Night Intel it earned from games before the reset, even Intel it spent.'}`,
    },
    titles: {
      title: 'The ★ titles',
      text: (launch: boolean) =>
        `Four cosmetic titles count what you do at Game Night: <b>★ Operative</b> for each Game Night game you finish (a loss or a tie counts too), <b>★ Local Hero</b> for each win as a Local, <b>★ Master Spy</b> for each win as a spy, and <b>★ Double Agent</b> for each night you win at least once on each side. You wear one with its count, like ★ Operative ×12. They stay with the account that earned them: they can't be traded, sold or given to anyone. Titles from the beta's Game Nights became counts on these titles.${launch ? '' : ' The ★ titles stay through the reset before launch.'}`,
    },
    /** Opening Night prizes B (owner pick): the top 3 of each night win a free month; no cash. Remove after Dec 13 or when prizes end. */
    prizes: {
      title: "Opening Night prizes",
      text: [
        "On Opening Night (Friday, December 11, 8 to 9 PM Eastern Time, and Saturday, December 12, 2 to 3 PM Eastern Time), the top 3 players of each night also win <b>a free month of SpySocial Membership</b> (30 days), on top of what the night pays. There is <b>no cash prize</b>.",
        "Each night is ranked on its own, across all its tables: most wins that night first, then the higher win rate, then the earlier last win. Only wins that pay Game Night Intel count. If players are still tied for a top-3 place after that, they all win. To win you need at least one counted win (Game Night tables are for saved SpySocial accounts only). Staff, bot accounts and banned accounts can't win, and neither can accounts our fair-play checks flag. Each person wins one prize over both nights, so if you finish in Friday's top 3, Saturday's prize goes to the next player. Buying a membership doesn't change who wins. If you already have a membership, a Monthly member gets 30 days of Elite instead, and a Yearly or Lifetime member keeps the place with nothing to add.",
        "We check the results after each night and add the free month to the winner's account by Sunday, December 13. It belongs to that account only: it can't be transferred, given away, traded or sold, and it can't be exchanged for money or anything else. It has no cash value. If it's given by mistake or earned against these rules, we may take it back.",
      ],
    },
    intercepts: {
      title: 'Game Night Intercepts',
      /** <link>: the Terms of Service. */
      text: "In <b>Compete</b>, on the <b>Game Night</b> tab, Game Night Intel buys Game Night Intercepts: <b>Tier 1</b> for 400, <b>Tier 2</b> for 800, <b>Tier 3</b> for 1,600 and <b>Tier 4</b> for 3,200. Each one opens into one item of Game Night's own set, After Hours: Tier 1 any rarity, Tier 2 Uncommon or better, Tier 3 Rare or better, Tier 4 Epic or better with a chance of a Unique. The app shows the exact rarity odds (under <b>What's inside</b>) before you buy or open one; it shows the odds only, not a list of the items. Once bought, a Game Night Intercept and the item it opens into work like any Intercept you earn, as our <link>Terms of Service</link> (section 9) describe. A spare copy of any After Hours item, however you got it (opened, bought or traded), shreds for Game Night Intel (not regular Intel), at the amount the app shows (never your first copy of an item; a Unique never shreds). Game Night tables are Play Online tables, so a win there also counts toward your Intercepts like any Play Online win, and your first game of the day there gives your daily Intercept.",
    },
    /** The odds, published with LIVE.oddsPublic1120: change them with the server's odds, the same day. */
    odds: {
      title: 'Game Night Intercept odds',
      intro: 'The chance of each rarity when you open a Game Night Intercept:',
      /** Tiers 1 to 4, in this order. */
      tiers: [
        '<b>Tier 1</b>: Common 63%, Uncommon 25%, Rare 9%, Epic 2.2%, Mythic 0.7%, Legendary 0.1%.',
        '<b>Tier 2</b>: Uncommon 62%, Rare 31%, Epic 5%, Mythic 1.7%, Legendary 0.3%.',
        '<b>Tier 3</b>: Rare 45%, Epic 33%, Mythic 17.7%, Legendary 4.3%. No Unique.',
        '<b>Tier 4</b>: Epic 57.5%, Mythic 32%, Legendary 10%, Unique 0.5%. The Unique is only in Tier 4.',
      ],
      /** <link>: the Transparency page. */
      text: "Which item of a rarity you get is random, and every item of that rarity in After Hours is equally likely. After Hours has one Legendary, Blackout, so a Unique from a Game Night Intercept is always a Unique Blackout. Its four details (its light, colour, eyes and exit) each come from a number drawn at random when it's made: each is one of ten, all equally likely, and about 1 Unique Blackout in 100 is the Eclipse (its light, eyes and exit match). No membership, purchase or anything else changes these odds. The app always shows the odds in use, with the date they last changed; if we change them, we update this page the same day and list the change on our <link>Transparency</link> page.",
    },
    changes: {
      title: 'Changes',
      /** <link>: the Terms of Service. */
      text: 'We may change, move or cancel a Game Night, or change what it pays, at any time; the app always shows the current night and what it pays. We may also end a night early or stop seating new players; the app shows it when we do. If a reward is given by mistake or earned against these rules, we may take it back. If anything goes wrong during a night (for example, a server problem), we decide fairly what counts. These rules are part of our <link>Terms of Service</link>.',
    },
    runs: {
      title: 'Who runs Game Night',
      text: 'Game Night is run by SpySocial alone. <b>Apple and Google are not sponsors</b> and are not involved in any way.',
    },
    questions: {
      title: 'Questions',
      text: 'Email <email/> with any question about Game Night or its rewards.',
    },
  },

  /** The Safety page, for teens and for parents and carers. */
  safety: {
    title: 'Safety at SpySocial',
    intro:
      "SpySocial is a party game for players 13 and older. This page is for teens who play it, and for parents and carers who want to know what it's like. Jump to: <link>players 13 to 17</link>, <link2>parents and carers</link2>, <link3>child safety contacts</link3>, <link4>places to get help</link4>.",
    danger: {
      title: 'Is someone in danger right now?',
      text: 'Call your local emergency number: 999 in the UK, 911 in the US, 112 in the EU. Then report it to us.',
    },
    teens: {
      title: 'For players 13 to 17',
      intro: "SpySocial should be fun. If someone makes you feel uncomfortable, scared or upset, you can do something about it straight away, and you won't be in trouble for it.",
      leave: {
        title: 'Leave',
        text: 'You can always leave a room or a game: tap <b>Leave</b>. Your safety matters more than any game.',
        online: (onePool: boolean) =>
          `In Play Online, leaving a game that has started gives you a short break from ${onePool ? 'Play Online' : 'public games'}. Leave anyway, and report the player if they were the reason.`,
      },
      block: {
        title: 'Block',
        text: "Long-press the player and tap <b>Block</b>. You won't see their chat, and neither of you can join a room the other is in. They aren't told. You can unblock them any time in Settings, under Privacy & Safety: Blocked Players.",
      },
      report: {
        title: 'Report',
        text: "Long-press the player, or something they wrote in the chat, and tap <b>Report</b>. Pick what happened, add details if you like, and send. We attach the chat for you, so you don't need screenshots.",
      },
      tell: {
        title: 'Tell someone',
        text: "Talk to a parent, a carer, a teacher or another adult you trust. If you'd rather talk to someone you don't know, the <link>helplines below</link> are free and confidential.",
      },
      afterTitle: 'What happens after you report',
      after: [
        'A person, not a robot, reads every report within 24 hours. Reports about child safety, self-harm, sexual content or personal information are read first, and so are reports involving a player under 18.',
        "The player you report isn't told who reported them.",
        'If they broke the rules, we may warn them, mute their chat, pause them from public rooms, or ban them.',
        "We don't send you the outcome, but every report is read and acted on.",
        "Bluffing and lying about your role are part of the game, so they're not something to report.",
      ],
      neverTitle: "It's never OK if someone",
      never: [
        'asks how old you are, where you live or which school you go to',
        'asks for photos, or for your phone number or social media, or to talk in another app',
        'talks about sex, or sends sexual messages or drawings',
        'offers you gifts or money, or asks you to keep a secret',
        'tells you to hurt yourself, or bullies you',
      ],
      neverWhat:
        "Block them, report them (choose <b>Child Safety</b> if they're asking for photos, sexual talk or meeting up), and tell an adult you trust. Keep your real name, address, school, phone number and social media to yourself, and never share your password: nobody from SpySocial will ever ask for it.",
    },
    parents: {
      title: 'For parents and carers',
      intro:
        "SpySocial is a party game of bluffing and deduction: one or more players are secretly spies, and everyone tries to work out who. Each player uses their own phone, in the same room or far apart. Teens need a parent's or guardian's permission to play (see our <link>Terms of Service</link>, section 2).",
      hasTitle: 'What SpySocial has',
      chat: "<b>Text chat inside a room:</b> the room's chat, the game chat, a private chat for the spies when a game has more than one, and a chat for players who are out. Chat is deleted about 24 hours after it's sent in a private room, and 14 days after in a public room.",
      sketch: '<b>Spy Sketch:</b> players take turns drawing with a finger.',
      names: (o: { avatars: boolean; photos: boolean }) =>
        `<b>Names and pictures:</b> ${
          o.avatars
            ? o.photos
              ? 'a display name, a username and an avatar built from parts the app offers. Versions of the app before 2.2 can still add a profile photo.'
              : "a display name, a username and an avatar built from parts the app offers. Players can't add photos."
            : 'a display name, a username and an optional profile photo.'
        }`,
      private: "<b>Private rooms:</b> only people with the room's code, link or QR code can join, and the host can remove a player.",
      publicOnePool:
        "<b>Public rooms</b> with players your child doesn't know: Play Online's tables, where the app seats players automatically and everyone plays by the same standard rules, and game nights we host at a set time. Players can't create public rooms, and no player hosts one.",
      public: (playOnline: boolean) =>
        `<b>Public rooms and Game Nights</b> with players your child doesn't know${playOnline ? ', including Play Online, which seats players at a table automatically' : ''}.`,
      buy: '<b>Things to buy:</b> packs and memberships, through the App Store or Google Play.',
      /** `buy` once only memberships are sold (LIVE.membershipsOnly). */
      buyMembers:
        "<b>Things to buy:</b> only memberships (the Monthly or Yearly Membership, and Lifetime), through the App Store or Google Play. A membership unlocks the packs that aren't free; nothing else is sold.",
      /** Once Intercepts are live (LIVE.intercepts). Use the app's own word for Intercepts. */
      intercepts:
        "<b>Intercepts:</b> rewards earned by playing, each holding one random item, such as a new look for the player's agent. They can't be bought, with money or with the currency players earn in the game, and the app shows the odds before one is opened.",
      /** `intercepts` once unopened Intercepts trade on the Black Market (LIVE.interceptsMarket). */
      interceptsMarket:
        "<b>Intercepts:</b> rewards earned by playing, each holding one random item, such as a new look for the player's agent. Nobody sells them for money, neither we nor other players. Adults can also buy and sell unopened ones with each other on the Black Market for the currency earned in the game, which can't be bought; players under 18 can't. The app shows the odds before one is opened.",
      /** A sentence after interceptsMarket once the app offers it (LIVE.interceptsInTrades). */
      interceptsFriendTrades:
        "Adults can also trade unopened ones with their friends.",
      /** Home's Discord pill (LIVE.homeDiscord; under 16 never, 16-17 a safety note first). */
      discord:
        "<b>A link to our Discord:</b> Home can show a link to SpySocial's official Discord server, where players find others to play with. Discord is a separate app with its own rules and minimum age. Players under 16 never see the link, and players 16 and 17 first see a note on staying safe there. Our moderators look after the server, but nobody at SpySocial can see private messages on Discord.",
      /** Once members can make packs (LIVE.customPacks); `community`: LIVE.communityPacks. */
      customPacks: (community: boolean) =>
        `<b>Pack Creator:</b> members can make their own packs of locations or words for their private rooms.${
          community ? ' Every pack shared to Community Packs is read by our team before anyone else can see it, and any player can report one.' : ''
        }`,
      hasNotTitle: "What SpySocial doesn't have",
      noDms:
        "No direct messages: players can only chat inside a room, with the players in it. The spies' chat lasts one game and is filtered, stored and reportable like the rest.",
      noFriends:
        'No friend or follower lists, no player search, no profiles to browse and no bios, so nobody can look your child up or contact them outside a room.',
      /** Once friends, follows and parties are live (LIVE.socialFeatures): in place of noDms and noFriends. */
      noDmsSocial:
        "No direct messages: players chat only inside a room, with the players in it, or in a party's chat, with the friends in that party. In some games the spies also get a chat only they can read, for that game only. Every chat is filtered, kept for a while and can be reported.",
      noSearch:
        "No player search and no friend suggestions, so a stranger can't look your child up. Players under 18 have no public profile and can't be followed.",
      /** What SpySocial has, once live: social (LIVE.socialFeatures), trading (LIVE.trading with LIVE.blackMarket). */
      social:
        "<b>Friends and parties:</b> players can add friends and play together as a party, with a filtered party chat. An adult can add a player under 16 only in person, by scanning the Friend Code on the child's phone. Players under 18 have no public profile, can't be followed and get no social notifications at night. On iPhone and iPad, this stays off for players under 18 for now.",
      trading:
        "<b>Trading:</b> players 13–17 can trade game items only for other items, with friends they added in person, with no gifts and no messages. Adults can also buy and sell items for the currency earned in the game on the Black Market; players under 18 can only look. Nothing can be bought or sold for real money.",
      noVoice: (photos: boolean) =>
        `No voice or video chat: the microphone button only turns speech into text, and other players never hear anyone's voice.${photos ? '' : ' No photo or video uploads either.'}`,
      noLocation: 'No location sharing and no ads.',
      safeTitle: 'How we keep it safe',
      age: (o: { gate: boolean; under13Deletion: boolean; storeSignals: boolean }) =>
        `<b>Age:</b> SpySocial is for players 13 and older.${
          o.gate ? ` Before the first game, the app asks for a birth year${o.under13Deletion ? ', and an answer under 13 deletes the account' : ''}.` : ''
        }${o.storeSignals ? " If Apple or Google tells the app that its user is under 13, the app doesn't let them play." : ''} We don't verify ages, so if you find that a child under 13 has an account, email us and we'll delete it.`,
      publicRooms:
        "<b>Public rooms</b> need a saved account with a confirmed email address, an age of 13 or older and agreement to our Community Rules. Guests can play only in private rooms, and players with a pause or a ban can't join public rooms.",
      filter:
        "<b>Chat filter:</b> names and chat are checked before anyone sees them. In public rooms, slurs, explicit sexual words and insults are blocked. In private rooms, the most serious words are blocked. In any room or party with a player under 18 or one who hasn't told us their age, links, email addresses, phone numbers, social accounts and other personal details (a home address, where someone lives, a school, a real name) are blocked for everyone. At Play Online tables and game nights they're always blocked.",
      /** At public tables the mild swears go censored (app server 20261231999920_mild_swear_mask_1111); shown with `filter` while LIVE.chatMildMask. */
      filterMild:
        "At Play Online tables and game nights, everyday swear words aren't blocked, but everyone sees them censored: the first letter, then asterisks (s***). Milder words like \"damn\" and \"hell\" show as typed.",
      reports:
        "<b>Reports, blocks and penalties:</b> a person reads every report within 24 hours, and the reported player isn't told who sent it. Reports involving a player under 18 are read first. Penalties go from a warning to a chat mute, a pause from public rooms, or a ban. Our <link>Community Rules</link> list what isn't allowed.",
      drawingCheck:
        '<b>Drawing check:</b> drawing turns in a public room may be checked automatically, and a turn the check finds breaks the rules is taken off the drawing.',
      buyTitle: 'Buying',
      buyText:
        "Teens need a parent's or guardian's permission to buy anything. Purchases go through the App Store or Google Play, so their parental controls, such as Apple's Ask to Buy and purchase approvals in Google Family Link, work as usual. A monthly or yearly membership renews until it's cancelled in the store's settings.",
      deleteTitle: 'Deleting an account',
      deleteSteps: (o: { avatars: boolean; oldApps: boolean }) => [
        'Open SpySocial.',
        `Tap the ${o.avatars ? 'avatar' : 'picture'} at the top of the home screen to open <b>Account</b>.${
          o.oldApps ? ' (In versions before 2.2, Account is the icon at the bottom right of the home screen.)' : ''
        }`,
        `Tap <b>Settings</b> at the top right, then, under <b>Account & Sign-In</b>, <b>Delete Account</b> (the last row). A guest account is deleted with <b>Delete Account</b> too, in the same place.${
          o.oldApps ? ' (In versions before 2.2, Delete Account is in the Danger Zone at the bottom of Account.)' : ''
        }`,
      ],
      deleteEmail:
        'Or email <email/> from the address on the account, with the subject "Delete my SpySocial account". If you can\'t write from that address, email us anyway with the username and we\'ll help. Our <link>Delete Account</link> page says what\'s deleted and what we keep.',
      /** The email's subject line (English, so our inbox sorts it). */
      deleteSubject: 'Delete my SpySocial account',
      /** For parents: their child's data rights (copy, birth-year correction, deletion), pointing to Privacy's Children's Privacy. */
      dataRequests:
        "<b>Your child's data:</b> as a parent or guardian, you can ask us for a copy of your child's account data, to correct its birth year, or to delete the account. Our <link>Privacy Policy</link> (Children's Privacy) explains how we confirm a request and what it covers.",
      contactTitle: 'Contact us',
      contact: (section: number) =>
        `Email <email/> about anything on this page. For anything about a child's safety, put "Child safety" in the subject and we'll deal with it first. To appeal a decision or make a complaint, including about how we meet the UK's Online Safety Act, see section ${section} of our <link>Terms of Service</link>.`,
    },
    contactsTitle: 'Child safety contacts',
    contactsAfter: 'Our <link>Child Safety Standards</link> set out what we prohibit, how to report it and what we do about it.',
    helpTitle: 'Places to get help',
    helpIntro: "If you're struggling, or you're worried about someone, these services are free and confidential, and you can talk to them about anything.",
    tableWho: 'Who',
    tableHow: 'How',
    helplines: {
      childline: {
        note: 'UK, for anyone under 19',
        text: "Call <b>0800 1111</b>, free, any time, or chat with a counsellor online at <link>childline.org.uk</link>. Calls don't show on your phone bill.",
      },
      samaritans: { note: 'UK and Ireland, any age', text: 'Call <b>116 123</b>, free, any time, day or night (<link>samaritans.org</link>).' },
      lifeline: { note: 'US', text: 'Call or text <b>988</b>, or chat at <link>988lifeline.org</link>, free, any time.' },
      findHelpline: {
        note: 'Every other country',
        text: '<link>findahelpline.com</link> finds free, confidential helplines in more than 175 countries, by phone, text or chat.',
      },
    },
    contacts: {
      danger: {
        label: 'A child is in danger right now',
        text: 'Call the police: <b>999</b> in the UK, <b>911</b> in the US, <b>112</b> in the EU, or your local emergency number. Do this first, before anything else on this page.',
      },
      ncmec: {
        note: 'Child sexual exploitation, from any country',
        text: 'Report online at <link>report.cybertip.org</link>, or call 1-800-843-5678 (1-800-THE-LOST), any time. Run by the National Center for Missing & Exploited Children.',
      },
      ceop: {
        note: 'In the UK',
        text: "If you're worried about online sexual abuse, or about the way someone has been talking to a child online, report it to CEOP, part of the National Crime Agency: <link>ceop.police.uk/Safety-Centre</link>. Young people can report too, and a Child Protection Advisor reads every report.",
      },
      spysocial: {
        text: 'Report the player in the app and choose <b>Child Safety</b>, and email <email/> with "Child safety" in the subject. We remove the content, ban the accounts involved, and report it to NCMEC, as US law requires; NCMEC passes it to the police in the country it concerns.',
        /** LIVE.ncmecOnly off: the words live before the switch (friday-flips-1111). */
        textBefore: 'Report the player in the app and choose <b>Child Safety</b>, and email <email/> with "Child safety" in the subject. We remove the content, ban the accounts involved, and report it to NCMEC and other authorities as the law requires.',
      },
    },
    seeAlso: 'See also our <link>Community Rules</link>, <link2>Terms of Service</link2> and <link3>Privacy Policy</link3>.',
  },

  support: {
    title: 'How can we help?',
    sub: "We're here to help with any questions or issues you have with SpySocial.",
    emailUs: 'Email us',
    respond: 'We typically respond within 24 hours',
    copy: (email: string) => `Copy ${email}`,
    copied: 'Email copied!',
    copyFailed: 'Failed to copy',
    quickLinks: 'Quick links',
    faqLink: 'FAQ & Troubleshooting',
    rate: 'Rate us on the App Store',
    ratePlay: 'Rate us on Google Play',
  },

  /**
   * The /ledger page's Supply table and its search, sort and pages (the rest of that page is English only). Item names
   * come from public/ledger/names (the app's own). Numbers and dates arrive formatted.
   */
  ledger: {
    head: ['Collectible', 'Supply and status'],
    supply: (minted: string, burned: string, held: string) => [`${minted} minted`, `${burned} burned`, `${held} held`],
    neverAwarded: 'Never awarded',
    closed: (date: string, entry: string) => `Closed ${date} (entry ${entry})`,
    openUntil: (date: string) => `Open until ${date}`,
    search: 'Search collectibles',
    searchHint: 'Try “border” or “title”',
    clear: 'Clear',
    sort: 'Sort',
    sortBy: { newest: 'Newest first', name: 'Name (A–Z)', minted: 'Most minted', held: 'Most held' },
    count: (from: string, to: string, total: string) => `${from}–${to} of ${total}`,
    noMatch: (query: string) => `Nothing matches “${query}”.`,
    pages: 'Supply pages',
    prev: 'Previous',
    next: 'Next',
    page: (n: string, total: string) => `Page ${n} of ${total}`,
  },

  whatsNew: {
    title: "What's New",
    sub: 'Release notes for SpySocial. Major updates, new features, and improvements as we ship them.',
    /** LIVE-VERSIONS-1202: the Live versions box at the top (src/lib/liveVersions.json holds the versions, days and lines). */
    /** SITE-FUNNEL-1209 (owner word site whatsnew banner ok): the line above Live versions until Opening Night ends (Sat Dec 12, 3 PM ET; lib/openingNight). */
    onightBanner: "This weekend: Opening Night, Friday 8–9 PM ET and Saturday 2–3 PM ET.",
    onightRules: "Game Night rules",
    live: {
      title: "Live versions",
      sub: "The newest SpySocial on each platform, and what its latest update brings.",
      updated: (day: string) => `Updated ${day}`,
      web: "Web",
      latest: "Always the newest version",
      later: "Coming later",
      /** SITE-WHATSNEW-FIX-1206: the version badge when liveVersions.json says orNewer (a store may already have a newer build). */
      orNewer: (v: string) => `v${v} or newer`,
    },
    /** The release notes, newest first, in players' words: what changed for a player, never a library, file or error name. Keep every array's length and order. */
    releases: [
      {
        tag: "Weekend Update",
        summary:
          "Three updates to the new SpySocial this weekend, ahead of its launch: easier reading, clearer help for new players, faster loading on the web and room links that take you to the room.",
        sections: [
          {
            label: "Improvements",
            items: [
              { title: "Voting", text: "Abstain is now the same height as Confirm Vote." },
              { title: "Easier reading", text: "The smallest text in the app is a little bigger." },
              { title: "Black Market", text: "New to it? A “How the Black Market works” card shows how to win, sell and buy items." },
              { title: "Tutorial", text: "When the tutorial asks you to tap the suggestion, its tip now sits at the bottom of the screen, so you can still read the question." },
              { title: "Friend Code", text: "The scans left on your code count down as soon as a friend scans it." },
              { title: "Room links", text: "If a friend sends you their room’s address from the browser, opening it now takes you to the room’s join screen instead of “Lobby Not Available”." },
              { title: "Small phones", text: "On the narrowest phones, the tag you see while you answer now says that you ask next." },
              { title: "On the web", text: "play.spysocial.app loads faster. It’s for your account: sign in with the account you made in the app to see your agent, your Vault, the Black Market and your trades. Games are played in the app; browser play comes later, with the PC version." },
              { title: "Languages", text: "Arabic, Hindi, Bengali, Chinese and Indonesian text looks better: no more cut-off words, odd line breaks or words out of order. In French and Portuguese, the app now says “membre” and “membro” for membership everywhere, not “subscription”." },
            ],
          },
        ],
      },
      {
        tag: "Android Launch",
        summary:
          "SpySocial is now on Google Play, with a round of fixes from testing on real Android phones.",
        sections: [
          {
            label: "Now Available",
            items: [
              { title: "Android", text: "On Google Play from June 13, 2026." },
              { title: "iPhone and iPad", text: "The same fixes are on the App Store." },
            ],
          },
          {
            label: "Fixes",
            items: [
              { title: "Delete Account", text: "The button is no longer cut off at the bottom of the Account screen." },
              { title: "Lobby buttons", text: "Leave Room and Start Game no longer sit under Android's navigation bar." },
              { title: "Start Game", text: "If the game can't start yet, it tells you why: it needs at least 3 players, everyone ready and at least one category." },
              { title: "Categories", text: "The back button and the title no longer crowd each other." },
              { title: "How to Play", text: "One back button on Android, not two." },
              { title: "Tutorial", text: "You can skip it from any step, not only the first." },
              { title: "Guest accounts", text: "The reminder to save your guest account now reads as an invitation, not a warning." },
              { title: "Icons", text: "Game results and How to Play use icons that look the same on every Android phone." },
              { title: "Faster fixes", text: "Small fixes can now reach the app without waiting for a store update." },
            ],
          },
        ],
      },
      {
        tag: "Polish Update",
        summary:
          "A polish update: a new Welcome screen, fresh Game Over and Account screens, a better layout on iPad, and a batch of fixes.",
        sections: [
          {
            label: "New Features",
            items: [
              { title: "New Welcome screen", text: "A fresh look, clear Log In and Sign Up buttons, and a simple Continue as Guest link." },
              { title: "Saving a guest account", text: "While you wait for the confirmation email, the Account screen shows where you are, with Resend, Cancel and Refresh." },
            ],
          },
          {
            label: "New Look",
            items: [
              { title: "Game Over", text: "New player cards, a trophy for the winners, the location with a map pin, and a clear Return to Lobby button." },
              { title: "Account", text: "One tidy list with clear sections, and the Danger Zone at the bottom." },
              { title: "iPad", text: "Better use of the big screen: six player cards across in the lobby, bigger player tiles in the game, and nothing cut off." },
            ],
          },
          {
            label: "Android Fixes",
            items: [
              { title: "Back gesture", text: "Swiping back (or pressing Back) during a game or in the lobby now asks before you leave, like the Leave button." },
              { title: "Cards", text: "Vote and Game Over cards no longer show a faint box inside them." },
              { title: "Game Over", text: "No more gap under the header." },
              { title: "Pickers", text: "The lobby settings pickers are easy to read and no longer crash the app when they close." },
            ],
          },
          {
            label: "Improvements",
            items: [
              { title: "Timers", text: "Countdowns follow the game's clock, so they stay right even when your phone's clock is off." },
              { title: "Sign-up and email", text: "Signing up, resending the confirmation, resetting your password and changing your email are more reliable." },
              { title: "Support emails", text: "If your phone has no mail app, tapping a support address copies it instead of showing an error." },
              { title: "Languages", text: "Everything new is in English, Spanish and Russian." },
            ],
          },
        ],
      },
      {
        tag: "Major Update",
        summary:
          "Online play rebuilt from the ground up: every screen redesigned, steadier connections, and a stack of new features.",
        sections: [
          {
            label: "New Features",
            items: [
              { title: "Tutorial and profile", text: "New players get a walk-through of the game and set up their profile in a moment." },
              { title: "Notebook", text: "Jot down who said what during the round. Players you have notes on come first, players who are out go last." },
              { title: "Hint translation", text: "If the game is in another language, tap a hint to read it in yours. Everyone at the table still gets the same hint." },
              { title: "Pokes", text: "Tap a player's card in the lobby to poke them." },
              { title: "QR codes", text: "Share a room from your phone's share sheet, with a QR code to scan." },
              { title: "Room links", text: "A room link opens the app and takes you straight into the room, even if the app was closed." },
              { title: "Shorter room codes", text: "5 characters, easier to read out loud. Old 6-character codes still work." },
              { title: "Who called the vote", text: "A lobby setting that shows who started each vote." },
              { title: "End the game", text: "The host can end a game early." },
              { title: "More locations", text: "A new pack of locations to play." },
              { title: "Leave button", text: "Leave a game in one tap." },
            ],
          },
          {
            label: "New Look",
            items: [
              { title: "", text: "A new lobby with interactive player cards and redesigned settings." },
              { title: "", text: "Redesigned game, voting and vote results screens. Voting shows who called the vote and how it's going." },
              { title: "", text: "Role reveal shows who you're waiting for, and now lasts 60 seconds." },
              { title: "", text: "Home cards fit their text." },
              { title: "", text: "Every in-game screen has the same dark header." },
              { title: "", text: "The offline banner looks the same on every screen and no longer runs into the Dynamic Island." },
              { title: "", text: "The Account screen shows a clear message when you're offline." },
            ],
          },
          {
            label: "Improvements",
            items: [
              { title: "Connections", text: "After your phone sleeps for a long time, the app no longer wrongly says you're offline." },
              { title: "", text: "While you're offline, the Play screen retries every 5 seconds and no longer looks as if you've been signed out." },
              { title: "", text: "Steadier live play in the lobby, role reveal, game, voting and results." },
              { title: "", text: "The game timer follows the game's clock, not your phone's." },
              { title: "", text: "Better at reconnecting when you lose signal." },
              { title: "", text: "Sign-up, password reset and saving a guest account are more reliable." },
              { title: "", text: "Clearer messages on the Account screen." },
              { title: "", text: "English, Spanish and Russian everywhere, including all 171 hint suggestions." },
              { title: "", text: "Notebook: the keyboard no longer pops up when you pick a player." },
              { title: "", text: "Hints: tapping a hint no longer swaps it by accident. Use the reload button for a new one." },
              { title: "", text: "Ready for iOS 26." },
            ],
          },
          {
            label: "Bug Fixes",
            items: [
              { title: "", text: "Fixed a rare mix-up when a vote and the end of the game happened at the same time." },
              { title: "", text: "Fixed votes being counted twice, and votes ending at the wrong moment." },
              { title: "", text: "Fixed how abstaining counts. Abstain now sits with the other vote buttons." },
              { title: "", text: "Fixed the header covering the guess results." },
              { title: "", text: "Fixed a flicker when the game screen opens." },
              { title: "", text: "Fixed saving a guest account signing you out." },
              { title: "", text: "Fixed the email field on the Account screen." },
              { title: "", text: "Fixed cut-off text on home cards and in Spanish headers." },
            ],
          },
        ],
      },
      {
        tag: 'Initial Release',
        summary: 'First public release of SpySocial on the App Store.',
        sections: [] as { label: string; items: { title: string; text: string }[] }[],
      },
    ],
  },

  /**
   * News (/news) and the home page's Latest strip: the page's own labels. The announcements themselves are ONE list,
   * src/news/entries.ts (each with its words per language).
   */
  news: {
    /** The small label over the poster line. */
    eyebrow: "News",
    /** The poster line, set huge, before the home hero's full stop (home.hero.titleMark). Short: it must fit a 320 px phone. */
    title: "The latest",
    lede: "Betas, launch day and Game Nights: what’s happening at SpySocial and when. All times are US Eastern Time (ET).",
    /** The two runs of the timeline: what is still ahead, and what is behind. */
    upcoming: "Coming up",
    earlier: "Earlier",
    /** The home page's strip: its label, and its link to /news. */
    latest: "Latest",
    all: "All news",
    outro: "Follow us to hear it first.",
  },
  /**
   * The roadmap (/roadmap): what 2.2 brings on the launch day, then what's planned, with no other dates. Short and
   * player-facing, in the app's own words (the stores' 2.2 What's New). Say "planned", never promise.
   */
  roadmap: {
    eyebrow: 'Roadmap',
    /** The poster line, set huge, before the home hero's full stop (home.hero.titleMark). Short: it must fit a 320 px phone. */
    title: "What's coming",
    /** Under it until 2.2 is out: 2.2 lands at the full launch (no date in player text). */
    lede: (): string => `SpySocial\u00A02.2 lands at the full launch. See what's in it, and what we're building next.`,
    /** The same once 2.2 is out. */
    ledeOut: "SpySocial\u00A02.2 is out now. See what's in it, and what we're building next.",
    now: {
      /** Over the 2.2 heading until it's out (a short label in capitals). */
      coming: (): string => 'Coming at the full launch',
      /** The same label once it's out. */
      out: 'Out now',
      title: 'SpySocial 2.2',
      sub: 'Our biggest update yet.',
      /** The cards, in this order: the page gives them their icons by position. Button names are the app's. */
      features: [
        {
          title: 'Play Online',
          text: 'Tap Find a Game for a table of 4 or 8 players, with the same standard rules for everyone. Catch a spy and everyone gets their vote call back; once nobody has one left, the game goes straight to its end. All you need is a free account and the free tutorial for that game.',
        },
        { title: 'Spy Sketch', text: 'A new way to play: draw the secret word on one shared whiteboard, and catch the spies faking it.' },
        {
          title: 'Automatic translation',
          text: 'Chat in the lobby and during the game, in any of 10 languages: messages in other languages translate into yours as they arrive. Spy Talk answers are translated together with their question, so they keep their meaning.',
        },
        {
          title: 'Your agent and the Vault',
          text: "Build your own spy avatar, and earn new looks by playing. The Vault sells only memberships: every premium pack in rooms you host and at your Play Online table, Pack Creator, and leading a party. All optional, and none of it changes how the game plays.",
          /** Once memberships are on sale (LIVE.purchases): the card drops the Vault line, so it no longer reads as coming at the full launch. */
          titlePurchases: 'Your agent',
          textPurchases: "Build your own spy avatar, and earn new looks by playing.",
        },
        { title: 'Game nights', text: "Scheduled online games. Tap Remind Me and we'll remind you before they start." },
        {
          title: 'Agent Colors',
          text: 'At Play Online tables and game nights, strangers see your Agent Color, like Agent Teal, never your name. Pick your three favorite colors.',
        },
        {
          title: 'Creator codes',
          text: 'Got a code from a creator or from SpySocial? Enter it in Settings for a title or another reward.',
        },
        {
          title: 'Music and sounds',
          text: 'Three lounge songs take turns in the menus, Spy Talk and Spy Sketch each have a song of their own, and new sounds mark the final seconds, the Spy Sketch reveal and the win. Pick your menu song in Settings, or turn the music off.',
        },
        {
          title: 'Recommended game time',
          text: "Your room's rules show a recommended game time for the number of players, in Spy Talk and Spy Sketch. The host still decides.",
        },
        {
          title: 'Safety built in',
          text: 'SpySocial is for ages 13 and up. Chat has a word filter, you can report or block any player, and rooms with a player under 18 block links, phone numbers and social accounts in chat.',
        },
      ],
      /** One line under the cards. */
      more: 'Plus Player Stats, titles and borders to unlock, levels up to 100 with prestige, XP for quick games too, smooth rejoining after your phone sleeps, invite links that just work, and a new look on every screen.',
      /** Added to the Game nights card once LIVE.launchGameNights is on (owner to OK the days first). If a day or
       * hour changes, change it in all 10 languages. Owner Nov 17: no night on launch day; Opening Night runs the first Fri
       * and again the first Sat after the full launch, 8-10 PM / 2-4 PM ET (Spy Talk, the same night twice); after launch one night a week, Fri + Sat. */
      launchWeek: 'Opening Night: the first Friday after the full launch, 8 to 9 PM ET, and again the first Saturday after it, 2 to 3 PM ET. The same Spy Talk night twice, so come to either or play both. After that, one Game Night a week: on Friday, then the same night again on Saturday.',
    },
    next: {
      /** A stamp: these are plans. */
      status: 'Planned',
      noDates: 'No dates yet',
      title: 'Up next',
      sub: "After 2.2, we're building the competitive side of SpySocial.",
      /** In this order (icons by position): ranked, seasons, tournaments. */
      plans: [
        {
          title: 'Ranked',
          text: 'Play ranked games for a rank that shows on your profile. Matchmaking puts you with players near your rank.',
        },
        {
          title: 'Seasons',
          text: 'Each season comes with its own rewards, like titles and borders, for the rank you reach and the games you play.',
        },
        {
          title: 'Tournaments',
          text: 'Sign up ahead for a scheduled tournament and play knockout rounds at small tables. Winners move on, round by round, to the final table, with rewards for placing.',
        },
      ],
    },
    /** The last line, over the social accounts. */
    outro: 'Plans can change. Follow us for news.',
  },

  join: {
    title: 'Join Game',
    noCode: 'No room code provided',
    friendTitle: "Add a Friend",
    friendLink: "Open SpySocial to add your friend. Their code only works for a few minutes.",
    browserOrPhone: 'Play in your browser, or on your phone with the app',
    openToJoin: 'Open SpySocial to join the room',
    onPhone: 'Open this link on your phone to join the room',
    roomCode: 'Room Code',
    /** Under the store button on a phone: there is no deferred link, so the invite has to be tapped again. */
    afterInstall: "After installing, tap the invite link again.",
    /** SITE-FUNNEL-1209 (owner word site join line ok): under the store buttons until Opening Night ends (Sat Dec 12, 3 PM ET; lib/openingNight). */
    onightLine: "Opening Night: Friday, December 11, 8–9 PM ET and Saturday, December 12, 2–3 PM ET. Get the app, then open Compete > Game Night and tap Remind Me.",
  },

  joinEvent: {
    label: 'Public Game Night',
    broken: "This Game Night link doesn't work",
    brokenHelp: 'Check it, or open SpySocial and browse rooms.',
    /** SITE-FUNNEL-1209 (owner word site gn link ok): above the store buttons while the night is ahead or live. */
    inApp: "Game Night is played in the SpySocial app on your phone. Install it now, then tap Remind Me on the night's card.",
    live: 'Live now',
    cancelled: 'Cancelled',
    ended: 'Ended',
    upcoming: 'Upcoming',
    full: 'Full right now',
    inRoom: (count: number, capacity: number) => `${count} / ${capacity} in the room`,
    yourTime: 'Your time',
    /** `who` is the host's name, or `theHost` when there's none. */
    hostTime: (who: string, when: string) => `${who}'s time: ${when}`,
    theHost: 'The host',
    /** After the host's time when the night is on New York time (America/New_York): JOIN-E-FIX-1209. */
    inNewYork: '(New York)',
    hostedBy: (name: string) => `hosted by ${name}`,
  },

  resetPassword: {
    title: 'Reset Your Password',
    invalid: 'Invalid or expired reset link. Please request a new one.',
    failed: 'An error occurred. Please try again.',
    mismatch: 'Passwords do not match',
    previewSuccess: 'Preview: password reset successful',
    success: 'Password reset successful',
    error: 'Error',
    unexpected: 'Unexpected error',
    done: 'Password reset successfully!',
    redirecting: 'Redirecting...',
    newPassword: 'New Password',
    newPlaceholder: 'Enter new password',
    minLength: 'At least 6 characters.',
    confirm: 'Confirm Password',
    confirmPlaceholder: 'Confirm password',
    submit: 'Reset Password',
    cancel: 'Cancel',
    // passwordless (legalRelease LIVE.passwordless): the page that replaces the reset form.
    goneTitle: "Passwords are gone",
    goneBody: "Sign in with a one-time code in the app.",
    goneOpen: "Open SpySocial",
    goneNoApp: "Don't have the app?",
    /** Computers only, once LIVE.webSignIn is on: the button to the app's /login on play.spysocial.app. */
    goneWeb: "Sign in on the web",
    goneWebBody: "On a computer? Sign in at play.spysocial.app with a code sent to your email.",
    preview: (mode: string) => `Preview mode: <b>${mode}</b>. Submitting won't hit Supabase.`,
  },

  deleteAccount: {
    title: 'Delete Your SpySocial Account',
    intro: 'You can delete your SpySocial account and the personal data linked to it at any time, in the app or by email. For any questions, contact us at <email/>.',
    appTitle: 'How to delete your account from the app',
    steps: (o: { avatars: boolean; oldApps: boolean }) => [
      'Open SpySocial.',
      `Tap your ${o.avatars ? 'avatar' : 'picture'} at the top of the home screen to open <b>Account</b>.${
        o.oldApps ? ' (In versions before 2.2, Account is the icon at the bottom right of the home screen.)' : ''
      }`,
      'Tap <b>Settings</b> at the top right.',
      `Under <b>Account & Sign-In</b>, tap <b>Delete Account</b> (the last row, in red), then <b>Send Code</b>.${
        o.oldApps ? ' (In versions before 2.2, Delete Account is in the Danger Zone at the bottom of Account.)' : ''
      }`,
      'Enter the 6-digit code we email you. Your account is deleted as soon as the code is entered. If you sign in with Apple or Google, the app may ask you to confirm with Apple or Google instead of a code.',
    ],
    atOnce: 'Your account is deleted at once.',
    guestTitle: 'Guest accounts',
    guest: (purchases: boolean, oldApps: boolean) =>
      `A guest account is deleted the moment you tap <b>Delete Account</b> (in Settings, under Account & Sign-In; in earlier versions this row is called <b>Sign Out</b>${oldApps ? '; in versions before 2.2, in Account under Account & Security' : ''}) and confirm. A guest can't sign back in, so there is no recovery.${
        purchases
          ? ' Purchases are the exception, as for any deleted account: anything you bought as a guest comes back with Restore Purchases, on the App Store or Google Play account you paid with.'
          : ''
      }`,
    noAppTitle: "Don't have the app installed anymore?",
    noApp: 'Email <email/> from the address tied to your account with the subject "Delete my SpySocial account". Requests are processed within one month.',
    deletedTitle: 'What is deleted',
    staysTitle: 'What stays, and for how long',
    details: 'Our <link>Privacy Policy</link> has the details.',
  },

  /**
   * /beta: the Beta 2 playtester page. The page fills in every date and time, already written in your language's
   * own format ("Thursday, November 12", "7:00 – 8:00 PM"): write the sentence round them. Eastern and Pacific are
   * US time zones (ET, PT); CET is Central European Time; UK is the time in the United Kingdom.
   */
  beta: {
    /** site-qa-1113: /beta between Beta 2 and Beta 3's sign-ups (Beta 3: Tue Nov 24, the final playtest; no form yet). The page writes the day. */
    hold: {
      eyebrow: 'Playtests',
      /** The poster line; the page adds home.hero.titleMark after it. */
      title: 'Beta 3 is done',
      lede: 'Thank you to everyone who played the betas and sent us bugs and ideas.',
      label: 'Now: in the stores',
      note: 'SpySocial is on the App Store and Google Play.',
      soon: 'Join our Discord for Game Nights and news.',
    },
    eyebrow: 'Beta 2 · Live playtest',
    /** The poster line, set huge: it must fit a 320 px phone. The full stop after it is home.hero.titleMark. */
    title: 'Play it first',
    lede: '<b>A $10 PayPal thank-you</b> for every confirmed player who joins the full hour of this live group playtest session of SpySocial, the free social deduction party game, and sends the 5-minute survey, the same on iPhone and Android, plus one $50 bonus for the single most useful bug report or idea from the session. Plus beta rewards you keep after launch: the Beta Pin and a title for every tester, and with one finished game before the pre-launch reset, a second title, 10 Intercepts of each tier and a month of membership.',
    /** LIVE.testerGiftGame off: the words live before the switch (friday-flips-1111). */
    ledeBefore: '<b>A $10 PayPal thank-you</b> for every confirmed player who joins the full hour of this live group playtest session of SpySocial, the free social deduction party game, and sends the 5-minute survey, the same on iPhone and Android, plus one $50 bonus for the single most useful bug report or idea from the session. Plus beta rewards you keep after launch: the Beta Pin, two titles, 10 Intercepts of each tier and a month of membership.',
    /** Short note under the lede and in the rewards: the test's progress does not carry over. */
    reset: 'Games, XP and items from the test reset at launch.',
    /** Under the lede: the store app is the old version; the beta comes from the emailed link. */
    headsUp: '<b>Heads up:</b> the SpySocial on the App Store and Google Play is an old version. The beta is a new, very different build; you install it from the link we email you.',
    /** Short facts under the lede. */
    facts: ['1 hour, live', 'Adults 18+', '24 seats', 'iPhone or Android'],
    when: {
      label: 'When',
      /** The session's hours in Eastern time ("7:00 – 8:00 PM"). */
      et: (time: string) => `${time} Eastern`,
      /** Its start in Pacific time ("4:00 PM"), then its hours in UTC with the date ("Fri, Nov 13, 00:00 – 01:00"). */
      others: (pacific: string, utc: string) => `${pacific} Pacific · ${utc}\u00a0UTC`,
      /** The same hour in the visitor's own time zone, with the zone's name ("Thu, Nov 12, 6:00 – 7:00 PM CST"). */
      yours: (time: string) => `Your time: ${time}`,
      checkIn: (time: string) => `Check-in opens at ${time} Eastern in #beta-2-ask-hq on Discord (the Beta 2 voice room is open too).`,
    },
    /** The optional second session for Europe (the owner turns it on or off). */
    europe: {
      label: 'Europe · Optional second session',
      /** The hours in Central European Time, then in the UK. */
      time: (cet: string, uk: string) => `${cet}\u00a0CET · ${uk}\u00a0UK`,
      /** `date`: the day we confirm it ("November 9"). */
      note: (date: string) => `Runs only if enough people in Europe sign up. We confirm it by ${date}.`,
    },
    signUp: 'Sign up',
    /** Under the button: how long the form takes and when sign-ups close ("Sunday, November 8", "11:59 PM"). */
    signUpNote: (day: string, time: string) => `About 2 minutes. Sign-ups close ${day}, ${time} Eastern.`,
    discord: 'Join our Discord',
    /** Shown instead of the sign-up once sign-ups have closed. */
    closed: 'Sign-ups are closed. Follow us on Discord for the next test.',
    games: {
      eyebrow: 'What you play',
      title: 'Two games',
      talk: "Questions and answers. One or two players don't know the secret place and try to blend in.",
      sketch: 'Everyone adds to the same drawing. The spies fake it.',
    },
    who: {
      eyebrow: "Who it's for",
      title: "Who we're looking for",
      adults: '<b>Adults 18+ only.</b> 24 seats.',
      /** A list of Android phone brands follows it. */
      phones: '<b>An iPhone (TestFlight) or an Android phone (Google Play testing).</b> Android phones are especially welcome:',
      androidLabel: 'Android phones we especially want',
      /** Werewolf/Mafia: the party game's name as players know it in your language. The others are brand names. */
      fans: '<b>Social deduction fans:</b> Among Us, Spyfall, Werewolf/Mafia, Blood on the Clocktower, Codenames. Beginners welcome too.',
      mic: '<b>A mic helps.</b> Listening only is OK.',
      /** The ten languages follow it, each in its own script. */
      langs: '<b>The game is in 10 languages:</b>',
      langsLabel: "The game's languages",
    },
    ask: {
      eyebrow: 'What we ask',
      title: 'Play. Talk. Tell us.',
      steps: ['<b>Play</b> for the hour.', '<b>Talk out loud</b> about anything that confuses you.', '<b>Fill in a 5-minute survey</b> afterwards.'],
      wantTitle: 'What we want to find out',
      want: ['Is it clear whose turn it is?', 'Is voting easy to understand?', 'Does drawing work on your phone?'],
    },
    get: {
      eyebrow: 'What you get',
      title: 'Beta rewards you keep after launch',
      /** Every tester on the 2.2 list (the app's own names for the pin and the title). */
      items: ['The <b>Beta Pin</b>', 'The <b>Beta Tester</b> title'],
      /** LIVE.testerGiftGame off: the words live before the switch (friday-flips-1111). */
      itemsBefore: ['The <b>Beta Pin</b>', 'The <b>Beta Tester</b> and <b>Field Tester</b> titles', '<b>10 Intercepts</b> of each tier', '<b>1 month</b> of membership'],
      /** The rest needs one counted game (played to the end, any room) before the pre-launch reset (owner Nov 11 and Nov 26 "cutoff at reset"; was December 7). */
      gameTitle: 'Finish one game before the pre-launch reset to also get',
      gameItems: ['The <b>Field Tester</b> title', '<b>10 Intercepts</b> of each tier', '<b>1 month</b> of membership'],
      /** Under the lists; LIVE.testerIntercepts picks one (server app_config tester_gift.intercepts_tradable). */
      trade: { tradable: 'The thank-you Intercepts trade after launch like anything you earn.', bound: 'The thank-you Intercepts stay with your account.' },
      prizeTitle: '$10 PayPal thank-you + one $50 bonus',
      prize: 'A $10 thank-you by PayPal for your time in the live session: every confirmed player who joins the full hour and sends the 5-minute survey gets it within 7 days of the session, the same on iPhone and Android. Installing the test build doesn\'t earn it on its own. Plus one $50 bonus (a gift card) for the single most useful bug report or idea from the session, chosen by the developer within a week, from someone who played and sent the survey. Payouts are for players 18 or older only.',
      /** `day`: the day we confirm seats by email ("Monday, November 9"). */
      seats: (day: string) => `24 seats. The thank-you goes only to players we confirm by email (by ${day}) who join the session; everyone else goes on the waitlist for the next test.`,
    },
    friends: {
      eyebrow: 'Friends',
      title: 'Bring a friend',
      text: "<b>Put a friend's name on the form</b> to sit at the same table. Beta 1 testers are first in line.",
    },
    join: {
      eyebrow: 'How to join',
      title: 'Four steps',
      form: '<link>Fill in the sign-up form</link> (about 2 minutes).',
      closes: (day: string, time: string) => `Sign-ups close ${day}, ${time} Eastern.`,
      email: (day: string) => `We email you by ${day} to confirm your seat and send the install link.`,
      discord: '<link>Join our Discord</link>: check-in happens in #beta-2-ask-hq (the Beta 2 voice room is open too).',
      android: "Android: the form asks for your Play Store's Google email, because Google requires it for test builds. It's deleted after the session.",
      iphone: 'iPhone: you install SpySocial with TestFlight, from the link in your email.',
    },
    fine: 'Pre-release build. Don\'t share other players\' names or chat. Your sign-up data is deleted by November 19, 2026, a week after Beta 2. Your PayPal email is deleted once we have sent your thank-you.',
  },

  notFound: {
    title: 'Page Not Found',
    text: "The page you're looking for doesn't exist.",
  },

  confirmSuccess: {
    title: 'Email Confirmed',
    text: 'Your email has been successfully verified. You can now use all features of the SpySocial app.',
    home: 'Return to Home',
    expiredTitle: 'Link Expired',
    expired: 'This link has expired or was already used. Open SpySocial and tap <b>Resend</b>.',
    /** A sign-up made in the browser version (the signup function's ?from=browser): on a computer, the way back to it. */
    browserText: 'Your email has been verified. Go back to SpySocial in your browser and log in.',
    /** The same e-mail opened on a phone: back to the computer the sign-up was made on. */
    browserPhoneText: 'Your email has been verified. Go back to SpySocial on the computer where you signed up, and log in.',
    browserButton: 'Back to SpySocial',
  },

  /**
   * The launch version of the site (LIVE.launchSite): the home page's New in 2.2 section and its community strip, the
   * Contact page's press line and What's New's 2.2.0 entry. The cards' names are the app's own; the screenshots'
   * descriptions repeat the words printed on each store screenshot in this language (the store listing's captions).
   */
  launch: {
    /** The screenshot rail's name for screen readers. */
    railLabel: "Screens from SpySocial 2.2",
    /** Each store screenshot's description: the caption printed on it (Feature: line). */
    shots: {
      talk: "Spy Talk: Ask sharp questions. Find the spy.",
      sketch: "Spy Sketch: Draw the secret word. Catch the faker.",
      online: "Play Online: A table of 4 or 8, any time",
      gamenight: "Game Night: Titles you can only earn that night",
      market: "Black Market: Trade items with other agents",
      friends: "Friends: Add friends. Play together.",
    },
    /** In this order: Spy Sketch, Play Online, Game Night, Black Market, memberships (the page gives the icons by position). */
    cards: [
      { title: "Spy Sketch", text: "Draw the secret word on one shared whiteboard, and catch the spy faking it." },
      { title: "Play Online", text: "Tap Find a Game for a table of 4 or 8, any time. Strangers see your Agent Color, never your name." },
      { title: "Game Night", text: "Scheduled nights online, with rewards you can only earn there. We'll remind you before they start." },
      { title: "Black Market", text: "Trade items with friends. Adults can also buy and sell items on the Black Market for Intel, which you earn by playing. Never for real money." },
      { title: "Memberships", text: "Optional: a Monthly or Yearly Membership, or Lifetime: pay once, it never renews. Every premium pack in rooms you host and at your Play Online table, and Pack Creator. Nothing else is sold." },
    ],
    /** The link to What's New under the cards. */
    allNotes: "Everything new in 2.2",
    /** The strip under New in 2.2: the Discord invite, and the press and creator contact (<email/> is the address). */
    community: {
      title: "Find your table",
      text: "Game nights, news and players looking for a game: join the SpySocial Discord.",
      discord: "Join the Discord",
      pressTitle: "Press and creators",
      press: "Writing about SpySocial, or want to play it on your channel? Email <email/> with “Press” in the subject.",
    },
    /** What's New's 2.2.0 entry: its tag, summary, its own lines and the two section labels (the items are the cards above, these lines and some of the Roadmap's 2.2 features). */
    notes: {
      tag: "Launch",
      summary: "Our biggest update yet: Spy Sketch, Play Online, Game Night, the Practice Game, trading, the Black Market and memberships.",
      /** The entry's own lines, in this order: Practice Game, My Clues, Private Room rules, Friends and parties, Intercepts,
       * Intel and trading, Community packs, 10 languages, Notifications, Role reveal, Your account on the web (pages/WhatsNew places them among the cards and
       * the Roadmap's 2.2 features by position). Words true to 2.2 and to the store's What's New (whatsnew-22-1105). */
      items: [
        { title: "Practice Game", text: "Learn Spy Talk and Spy Sketch in a real game with AI agents, as a Local or as the Spy. We coach every move and grade your game from A to F." },
        { title: "My Clues", text: "Spies note what they pick up on their Clues page, shortlist the possible places or words, and make their final guess from the shortlist." },
        { title: "Private Room rules", text: "Optional rules, like the Informant: a Local who secretly knows a spy. How to Play > Features & Settings has a short playable demo of each." },
        { title: "Friends and parties", text: "Add friends with your Friend Code or by username, follow players and look for a table together as a party. Starting a party is for members. On iPhone and iPad, friends, parties and trading are for players 18 and up." },
        { title: "Intercepts", text: "Sealed files with a random item for your agent, earned by winning Play Online games and on your daily streak. At Game Night you earn Game Night Intel to spend on Game Night Intercepts. Some items come as a Unique: one of one, with its own color and serial number. The odds show before you open one. Never sold for money." },
        { title: "Intel and trading", text: "Intel is the game's own money: earn it by playing and spend it in the Vault. It can't be bought and has no cash value. Trade items with friends once your account is 7 days old, your email is confirmed and you've finished 3 counted games. Every trade is protected for 7 days." },
        { title: "Community packs", text: "Browse packs made by players in Community. Members write their own in Pack Creator and share them." },
        { title: "10 languages", text: "English, Spanish and Russian, plus French, Portuguese (Brazil), Chinese (Simplified), Hindi, Arabic, Bengali and Indonesian in beta. Everyone sees the game in their own language." },
        { title: "Notifications", text: "For friends' invites and requests, trades, Black Market offers, and Game Nights you tapped Remind Me on." },
        { title: "Role reveal", text: "In games played online, tap your card: the lights go down and a spotlight shows your role. Around one table? Pick Same Room when you create a private room, and Poker Face keeps the cards from giving anything away at a glance." },
        { title: "Your account on the web", text: "Sign in at play.spysocial.app with the account you made in the app to see your agent, your Vault, the Black Market and your trades. Games are played in the app." },
      ],
      /** items[0] (Practice Game) once LIVE.practiceMembers is on (NEXT-BATCH row 95): the tutorial free, Practice Games included with every membership (howto-truth-1117, Dec 1 2026). */
      practiceMembers: { title: "Practice Game", text: "Learn Spy Talk and Spy Sketch with AI agents, as a Local or as the Spy: a free guided tutorial for each game, then full Practice Games, included with every membership, graded from A to F." },
      /** The entry's And more line (the Roadmap keeps its own). */
      more: "Plus Player Stats, levels up to 100 with prestige, achievements, titles, borders and celebrations, @mentions, Arcade mini-games, a faster mic, smooth rejoining after your phone sleeps, and a new look on every screen.",
      newLabel: "New in 2.2",
      moreLabel: "And more",
    },
  },
}

export default en

/** The shape every language's file has: this file's, with every string widened. */
export type Strings = typeof en
