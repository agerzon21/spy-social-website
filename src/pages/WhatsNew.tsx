import { Box, Container, Heading, Text, VStack, HStack, Badge, Stack, Icon, SimpleGrid, Link } from '@chakra-ui/react'
import { FaWandSparkles, FaPalette, FaWrench, FaBug, FaRocket, FaAndroid, FaApple, FaGlobe, FaSteam } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { keyframes } from '@emotion/react'
import { useLang, useT, type Strings } from '../i18n'
import { formatDate } from '../i18n/rich'
import { LIVE, STORES_OPEN } from '../lib/legalRelease'
import { LaunchLine } from '../components/ui/LaunchReminder'
import { useOpeningNightAhead } from '../lib/openingNight'
import { Link as RouterLink } from 'react-router-dom'
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/stores'
import { PLAY_URL } from '../lib/playUrl'
import { keepPc, pcVisit } from '../lib/fromPc'
import { useClientValue } from '../lib/clientValue'
import LIVE_VERSIONS from '../lib/liveVersions.json'

/*
 * Each release rises into place as the page opens (it was Framer Motion's y 20 -> 0, opacity 0 -> 1, 0.5 s, easeOut):
 * a CSS animation now (www-speed-1112), so it runs from the first paint of the build's HTML instead of waiting for
 * the app. Framer's easeOut is cubic-bezier(0, 0, 0.58, 1); `backwards` so it ends on the box's own transform (none),
 * as Framer left it. Reduce Motion stops it (src/theme's global rule).
 */
const rise = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: none; }
`

interface BulletItem {
  title?: string
  text: string
}

interface Section {
  label: string
  icon: IconType
  items: BulletItem[]
}

interface Release {
  version: string
  /** Left out on 2.2.0: no fixed launch date in player text (site-dates-1126). */
  date?: string
  tag?: string
  summary: string
  sections: Section[]
}

/**
 * The releases, newest first: the version, the day (written "June 13, 2026", shown in the page's language) and each
 * section's icon. Their words are the page's language's (src/i18n: whatsNew.releases, same order), in players' words:
 * what changed for a player, never a library, file or error name.
 */
const RELEASES: { version: string; date: string; icons: IconType[]; preLaunch?: boolean }[] = [
  /* The new SpySocial's weekend updates before its launch (whatsnew-1115: app updates 62.10, 62.11 and 62.12). preLaunch: off
   * the page once LIVE.launchSite is on, where the 2.2.0 launch entry (below) covers 2.2 as a whole. */
  { version: '2.2.0', date: 'November 30, 2026', icons: [FaWandSparkles], preLaunch: true },
  { version: '2.1.1', date: 'June 13, 2026', icons: [FaRocket, FaWrench] },
  { version: '2.1.0', date: 'May 15, 2026', icons: [FaWandSparkles, FaPalette, FaAndroid, FaWrench] },
  { version: '2.0.0', date: 'April 30, 2026', icons: [FaWandSparkles, FaPalette, FaWrench, FaBug] },
  { version: '1.0.1', date: 'May 16, 2025', icons: [] },
]

function releasesIn(words: Strings['whatsNew']['releases'], locale: string, launched: boolean): Release[] {
  return RELEASES.flatMap((r, i) => (r.preLaunch && launched ? [] : [{
    version: r.version,
    date: formatDate(r.date, locale),
    tag: words[i].tag,
    summary: words[i].summary,
    sections: words[i].sections.map((section, j) => ({
      label: section.label,
      icon: r.icons[j] ?? FaWrench,
      items: section.items.map((item) => ({ title: item.title || undefined, text: item.text })),
    })),
  }]))
}

/**
 * 2.2.0, the launch release (shown while LIVE.launchSite is on): the home page's five New in 2.2 cards, the entry's own
 * lines (launch.notes.items) and the Roadmap's 2.2 features that are still worded right for the launch, then the
 * entry's own "And more" line. Its words come from src/i18n: launch.notes, launch.cards, roadmap.now. Kept true to what
 * 2.2 ships and to the store's What's New (whatsnew-22-1105); the Roadmap's cards are live before the launch, so the
 * entry adds to them instead of changing them.
 */
/** roadmap.now.features by position: 2 Automatic translation, 3 Your agent and the Vault, 5 Agent Colors, 6 Creator
 * codes, 7 Music and sounds, 8 Recommended game time, 9 Safety built in (0, 1, 4 are in the cards). */
const R = { translation: 2, agent: 3, colors: 5, codes: 6, music: 7, time: 8, safety: 9 } as const
/** launch.notes.items by position. */
const N = { practice: 0, clues: 1, rules: 2, friends: 3, intercepts: 4, intel: 5, community: 6, languages: 7, alerts: 8, reveal: 9, web: 10 } as const

function launchRelease(strings: Strings): Release {
  const n = strings.launch.notes
  const r = strings.roadmap.now.features
  return {
    version: '2.2.0',
    tag: n.tag,
    summary: n.summary,
    sections: [
      {
        label: n.newLabel,
        icon: FaRocket,
        items: [
          ...strings.launch.cards,
          LIVE.practiceMembers ? n.practiceMembers : n.items[N.practice], // practice-members-1117 (row 95): tutorial free, Practice Games for members
          n.items[N.clues],
          n.items[N.rules],
          n.items[N.reveal], // whatsnew-22-1122: role reveal + Same Room / Poker Face (live for everyone since Nov 21)
          n.items[N.friends],
          r[R.colors],
          n.items[N.intercepts],
          n.items[N.intel],
          n.items[N.community],
          r[R.agent],
          n.items[N.web], // whatsnew-22-1122: the web at launch is account-only (sign in, agent, Vault, Black Market, trades); games stay in the app
          n.items[N.languages],
          r[R.translation],
          n.items[N.alerts],
          r[R.codes],
          r[R.music],
          r[R.time],
          r[R.safety],
        ].map((item) => ({ title: item.title, text: item.text })),
      },
      { label: n.moreLabel, icon: FaWandSparkles, items: [{ text: n.more }] },
    ],
  }
}

const SectionBlock = ({ section }: { section: Section }) => (
  <Box>
    <HStack spacing={3} mb={4}>
      <Box
        w="32px"
        h="32px"
        borderRadius="var(--ss-radius-control)"
        bg="ss.surfaceStrong"
        display="flex"
        alignItems="center"
        justifyContent="center"
        aria-hidden
      >
        <Icon as={section.icon} color="ss.highlight" boxSize={4} />
      </Box>
      <Text textStyle="label">
        {section.label}
      </Text>
    </HStack>
    <Stack spacing={3} ps={1}>
      {section.items.map((item, idx) => (
        <HStack key={idx} align="flex-start" spacing={3}>
          <Box w="6px" h="6px" mt="10px" bg="ss.accent" transform="rotate(45deg)" flexShrink={0} aria-hidden />
          <Text fontSize="16px" color="ss.body" lineHeight="1.65" overflowWrap="anywhere">
            {item.title && (
              <Text as="span" color="ss.text" fontWeight="700">
                {item.title}
              </Text>
            )}
            {item.title && ' — '}
            {item.text}
          </Text>
        </HStack>
      ))}
    </Stack>
  </Box>
)

const ReleaseBlock = ({ release, isFirst }: { release: Release; isFirst: boolean }) => (
  <Box
    animation={`${rise} 0.5s cubic-bezier(0, 0, 0.58, 1) backwards`}
    bg="ss.surface"
    borderRadius="var(--ss-radius-card)"
    border="var(--ss-card-border) solid"
    borderColor={isFirst ? 'ss.lineStrong' : 'ss.line'}
    borderTop={isFirst ? '3px solid' : undefined}
    borderTopColor={isFirst ? 'ss.accent' : undefined}
    boxShadow="var(--ss-shadow-card)"
    p={{ base: 5, md: 8 }}
    position="relative"
    overflow="hidden"
  >
    <VStack spacing={6} align="stretch" position="relative">
      <Box>
        <HStack spacing={3} mb={release.date ? 2 : 4} flexWrap="wrap">
          <Heading as="h2" size="lg" dir="ltr">
            v{release.version}
          </Heading>
          {release.tag && (
            <Badge
              bg="ss.accent"
              color="ss.onAccent"
              fontSize="14px"
              textTransform="uppercase"
              letterSpacing="0.08em"
              px={2}
              py={0.5}
              borderRadius="var(--ss-radius-control)"
              fontWeight="700"
            >
              {release.tag}
            </Badge>
          )}
        </HStack>
        {release.date && (
          <Text textStyle="meta" mb={4} suppressHydrationWarning>
            {release.date}
          </Text>
        )}
        <Text fontSize={{ base: '17px', md: '18px' }} color="ss.body" lineHeight="1.6">
          {release.summary}
        </Text>
      </Box>

      {release.sections.length > 0 && (
        <VStack spacing={6} align="stretch" pt={2}>
          {release.sections.map((section, idx) => (
            <SectionBlock key={idx} section={section} />
          ))}
        </VStack>
      )}
    </VStack>
  </Box>
)

/**
 * LIVE-VERSIONS-1202 (owner, Dec 2): the box at the top of the page that says what is live right now on each platform,
 * so players know what they should have. Its versions, days and lines are src/lib/liveVersions.json, updated on every
 * release by scripts/set-live-versions.mjs (a store version, a phone update players can see, a web deploy). Help's
 * #which-version links here (#live-versions).
 */
type LivePlatform = 'ios' | 'android' | 'web' | 'steam'
interface LiveRow {
  version: string | null
  /** SITE-WHATSNEW-FIX-1206: "v<version> or newer" and no day, so the card stays true while a store moves ahead of the file. */
  orNewer?: boolean
  updated: string | null
  notes: Record<string, string[]> | null
}
const LIVE_ROWS = LIVE_VERSIONS.platforms as Record<LivePlatform, LiveRow>
const LIVE_CARDS: { key: LivePlatform; icon: IconType; name: (t: Strings['whatsNew']['live']) => string; where: string; href?: string }[] = [
  { key: 'ios', icon: FaApple, name: () => 'iPhone', where: 'App Store', href: APP_STORE_URL },
  { key: 'android', icon: FaAndroid, name: () => 'Android', where: 'Google Play', href: PLAY_STORE_URL },
  { key: 'web', icon: FaGlobe, name: (t) => t.web, where: PLAY_URL.replace(/^https:\/\//, ''), href: PLAY_URL },
  { key: 'steam', icon: FaSteam, name: () => 'Steam', where: 'Steam' },
]

const LiveVersions = ({ t, lang, locale }: { t: Strings['whatsNew']['live']; lang: string; locale: string }) => {
  // A visit from the PC app on Steam (lib/fromPc): the stores' names without their links, the browser version's with the mark.
  const pc = useClientValue(pcVisit, false)
  return (
  <Box
    id="live-versions"
    scrollMarginTop="96px"
    bg="ss.surface"
    borderRadius="var(--ss-radius-card)"
    border="var(--ss-card-border) solid"
    borderColor="ss.lineStrong"
    borderTop="3px solid"
    borderTopColor="ss.highlight"
    boxShadow="var(--ss-shadow-card)"
    p={{ base: 5, md: 8 }}
  >
    <Heading as="h2" size="lg" mb={2}>
      {t.title}
    </Heading>
    <Text fontSize="16px" color="ss.muted" lineHeight="1.6" mb={6}>
      {t.sub}
    </Text>
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
      {LIVE_CARDS.map((card) => {
        const row = LIVE_ROWS[card.key]
        const later = !row.updated
        const lines = row.notes ? row.notes[lang] ?? row.notes.en ?? [] : []
        return (
          <Box
            key={card.key}
            bg="ss.surfaceStrong"
            borderRadius="var(--ss-radius-control)"
            p={4}
            opacity={later ? 0.75 : 1}
            gridColumn={later ? { md: 'span 2' } : undefined}
          >
            <HStack spacing={3} align="center" mb={later ? 0 : 1} flexWrap="wrap">
              <Icon as={card.icon} color="ss.highlight" boxSize={5} aria-hidden />
              <Text as="h3" fontSize="18px" fontWeight="700" color="ss.text">
                {card.name(t)}
              </Text>
              {row.version && (
                <Badge bg="ss.accent" color="ss.onAccent" fontSize="14px" px={2} py={0.5} borderRadius="var(--ss-radius-control)" fontWeight="700" textTransform="none" dir={row.orNewer ? undefined : 'ltr'}>
                  {row.orNewer ? t.orNewer(row.version) : `v${row.version}`}
                </Badge>
              )}
              {later && (
                <Text as="span" textStyle="meta">
                  {t.later}
                </Text>
              )}
            </HStack>
            {!later && (
              <>
                <Text textStyle="meta" mb={3} suppressHydrationWarning>
                  {card.href && !(pc && card.href !== PLAY_URL) ? (
                    <Link href={pc ? keepPc(`${card.href}/`) : card.href} isExternal color="ss.highlight" dir="ltr">
                      {card.where}
                    </Link>
                  ) : (
                    card.where
                  )}
                  {row.orNewer ? null : ' · '}
                  {row.orNewer ? null : row.version ? t.updated(formatDate(row.updated ?? '', locale, { year: false })) : `${t.latest} · ${t.updated(formatDate(row.updated ?? '', locale, { year: false }))}`}
                </Text>
                <Stack spacing={2}>
                  {lines.map((line, idx) => (
                    <HStack key={idx} align="flex-start" spacing={3}>
                      <Box w="6px" h="6px" mt="9px" bg="ss.accent" transform="rotate(45deg)" flexShrink={0} aria-hidden />
                      <Text fontSize="15px" color="ss.body" lineHeight="1.6" overflowWrap="anywhere">
                        {line}
                      </Text>
                    </HStack>
                  ))}
                </Stack>
              </>
            )}
          </Box>
        )
      })}
    </SimpleGrid>
  </Box>
  )
}

const WhatsNew = () => {
  const strings = useT()
  const t = strings.whatsNew
  const { language } = useLang()
  const onightAhead = useOpeningNightAhead()
  const releases = [
    ...(LIVE.launchSite ? [launchRelease(strings)] : []),
    ...releasesIn(t.releases, language.locale, LIVE.launchSite),
  ]
  return (
    <Box flex="1" pt={{ base: 10, md: 16 }} pb={{ base: 16, md: 24 }} bgImage="linear-gradient(180deg, var(--ss-band) 0, var(--ss-page) 360px)">
      <Container maxW="760px" px={{ base: 4, md: 6 }}>
        <VStack spacing={10} align="stretch">
          <VStack spacing={4} textAlign="center">
            <Heading as="h1" size="xl">
              {t.title}
            </Heading>
            <Text fontSize={{ base: '17px', md: '18px' }} color="ss.muted" maxW="500px">
              {t.sub}
            </Text>
            {!STORES_OPEN && <LaunchLine />}
          </VStack>

          {onightAhead && (
            <Box px={5} py={4} bg="ss.surface" borderRadius="var(--ss-radius-card)" borderLeft="4px solid" borderLeftColor="ss.accent" textAlign="left">
              <Text color="ss.text" fontSize="16px" lineHeight="1.5">
                {t.onightBanner}{' '}
                <Link as={RouterLink} to="/game-night-rules" color="ss.link" fontWeight="700" whiteSpace="nowrap">
                  {t.onightRules} →
                </Link>
              </Text>
            </Box>
          )}

          <LiveVersions t={t.live} lang={language.code} locale={language.locale} />

          <VStack spacing={6} align="stretch">
            {releases.map((release, idx) => (
              <ReleaseBlock key={release.version} release={release} isFirst={idx === 0} />
            ))}
          </VStack>
        </VStack>
      </Container>
    </Box>
  )
}

export default WhatsNew
