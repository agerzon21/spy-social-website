import { Badge, Box, Button, Container, Heading, HStack, Spinner, Text, VStack } from '@chakra-ui/react'
import { FaApple } from 'react-icons/fa'
import { IoDesktopOutline, IoLogoGooglePlaystore } from 'react-icons/io5'
import { useParams, useSearchParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { LIVE, STORES_OPEN } from '../lib/legalRelease'
import { REMINDER_PAGE } from '../lib/launchDay'
import { LaunchLine } from '../components/ui/LaunchReminder'
import { supabase } from '../lib/supabase'
import { openAppHref, openAppOrStore, tryAppOnLoad, tryAppOnce } from '../lib/appLink'
import { currentPlatform } from '../lib/platform'
import { playPathUrl } from '../lib/playUrl'
import { fromPc, inviteWays, keepPc, pcVisit } from '../lib/fromPc'
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/stores'
import { useLang, useT } from '../i18n'


/** The event's words by language: en, es, ru, ... and zh-Hans / pt-BR as the site names them. */
type I18n = Partial<Record<string, string>>

type EventInfo = {
  link_id: string
  title: I18n
  description: I18n
  cancel_reason: I18n | null
  game_type: string
  game_mode: string
  room_language: string
  starts_at: string
  ends_at: string
  author_tz: string
  state: 'scheduled' | 'live' | 'ended' | 'cancelled' | 'draft'
  host_name: string | null
  capacity: number
  room: { player_count: number; full: boolean } | null
  /** A night of tables (get_event, game_night_1103): every table has its own game mode, so the night names none. */
  format?: 'tables'
}

// The event page for links opened without the app (/join/e/<LINKID>): what,
// when in the viewer's own time (and the host's time when it differs), and a
// way into the app. Reads get_event with the public key; no room codes are
// returned to signed-out readers.
// The site's own code first (zh-Hans, pt-BR), then its base language, then English (JOIN-E-FIX-1209: zh and pt got English).
const pick = (t: I18n | null | undefined, lang: string) =>
  (t && (t[lang] || t[lang.slice(0, 2)] || t.en || t.es || t.ru)) || ''

const JoinEvent = () => {
  const { id = '' } = useParams<{ id: string }>()
  const linkId = id.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)
  const [event, setEvent] = useState<EventInfo | null>(null)
  const [status, setStatus] = useState<'loading' | 'ok' | 'missing' | 'error'>('loading')
  const appPath = `join/e/${encodeURIComponent(linkId)}`
  // The event's own words in the site's language when the event has it (lib pick: exact code, base language, English).
  const { lang, language } = useLang()
  const strings = useT()
  const t = strings.joinEvent
  const c = strings.common

  // iPadOS Safari says "Macintosh" (desktop-class browsing): lib/platform tells it by touch (QA F207).
  const platform = useMemo(currentPlatform, [])
  const isMobile = platform !== 'desktop'
  // A link made in the PC app on Steam (?pc=1): the night in the browser version, no store. Other links as before.
  const [searchParams] = useSearchParams()
  const pc = fromPc(searchParams) || pcVisit()
  const playLink = pc && linkId ? playPathUrl(appPath) : null
  const webLink = playLink && keepPc(playLink)
  const ways = inviteWays({ pc, mobile: isMobile && !!linkId, stores: STORES_OPEN, web: webLink })
  // spysocial:// on iPhone and iPad, intent:// (with the Play listing as its fallback) on Android: lib/appLink.
  const appLink = STORES_OPEN ? openAppHref(appPath, platform) : openAppHref(appPath, platform, `${window.location.origin}${REMINDER_PAGE}`)

  useEffect(() => {
    let cancelled = false
    const client = supabase as unknown as {
      rpc?: (fn: string, args: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }>
    }
    if (!linkId || !client.rpc) {
      setStatus(linkId ? 'error' : 'missing')
      return
    }
    client.rpc('get_event', { p_link_id: linkId }).then(({ data, error }) => {
      if (cancelled) return
      const res = data as { ok?: boolean; error?: string; event?: EventInfo } | null
      if (error || !res) setStatus('error')
      else if (!res.ok || !res.event) setStatus('missing')
      else {
        setEvent(res.event)
        setStatus('ok')
      }
    })
    return () => {
      cancelled = true
    }
  }, [linkId])

  // As the room invite page: nothing opens by itself, except once in an in-app browser on iOS (lib/appLink).
  useEffect(() => {
    if (linkId && tryAppOnLoad(platform, navigator.userAgent || '')) tryAppOnce(appPath)
  }, [platform, linkId, appPath])

  const fmt = (iso: string, opts: Intl.DateTimeFormatOptions, timeZone?: string) =>
    new Intl.DateTimeFormat(language.locale, timeZone ? { ...opts, timeZone } : opts).format(new Date(iso))
  const viewerWhen = event
    ? `${fmt(event.starts_at, { weekday: 'long', month: 'long', day: 'numeric' })} · ${fmt(event.starts_at, { hour: 'numeric', minute: '2-digit' })} – ${fmt(event.ends_at, { hour: 'numeric', minute: '2-digit' })}`
    : ''
  const hostWhen = event
    ? `${fmt(event.starts_at, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }, event.author_tz)} ${
        // New York in the page's language (RU «по Нью-Йорку», JOIN-E-FIX-1209); another zone keeps its city's own name.
        event.author_tz === 'America/New_York' ? t.inNewYork : `(${event.author_tz.split('/').pop()?.replace(/_/g, ' ')})`
      }`
    : ''
  const differs =
    event &&
    fmt(event.starts_at, { weekday: 'short', hour: 'numeric', minute: '2-digit' }) !==
      fmt(event.starts_at, { weekday: 'short', hour: 'numeric', minute: '2-digit' }, event.author_tz)

  const stateBadge = event
    ? event.state === 'live'
      ? { label: t.live, scheme: 'red' }
      : event.state === 'cancelled'
        ? { label: t.cancelled, scheme: 'gray' }
        : event.state === 'ended'
          ? { label: t.ended, scheme: 'gray' }
          : { label: t.upcoming, scheme: 'yellow' }
    : null

  return (
    <Box flex="1" pt={{ base: 3, md: 16 }} pb={{ base: 16, md: 24 }} bgImage="radial-gradient(70% 320px at 50% 0, var(--ss-glow), transparent 70%)">
      <Container maxW="560px" px={{ base: 4, md: 6 }}>
        {/* Phones: tighter spacing, so Download / Get it shows on the first screen (iPhone 13, 360x800 Android; RU's longer words). */}
        <VStack spacing={{ base: 3, md: 8 }} align="stretch">
          <VStack spacing={2} textAlign="center">
            <Text textStyle="label">
              {t.label}
            </Text>
            {status === 'loading' ? (
              <Spinner color="ss.text" />
            ) : status === 'ok' && event ? (
              <Heading as="h1" size="xl" textDecoration={event.state === 'cancelled' ? 'line-through' : undefined}>
                {pick(event.title, lang)}
              </Heading>
            ) : (
              <>
                <Heading as="h1" size="lg">
                  {t.broken}
                </Heading>
                <Text color="ss.body">{t.brokenHelp}</Text>
              </>
            )}
          </VStack>

          {status === 'ok' && event ? (
            <VStack spacing={{ base: 2, md: 4 }} py={{ base: 4, md: 7 }} px={{ base: 4, md: 6 }} bg="ss.surface" borderRadius="var(--ss-radius-card)" border="var(--ss-card-border) solid" borderColor="ss.lineStrong" boxShadow="var(--ss-shadow-card)" align="stretch">
              <HStack justify="space-between" align="center">
                {stateBadge ? <Badge colorScheme={stateBadge.scheme}>{stateBadge.label}</Badge> : null}
                {event.state === 'live' && event.room ? (
                  <Text color="ss.body" fontSize="sm">
                    {event.room.full ? t.full : t.inRoom(event.room.player_count, event.capacity)}
                  </Text>
                ) : null}
              </HStack>
              <Box>
                <Text color="ss.text" fontFamily="heading" fontSize="28px" lineHeight="1.1" fontWeight="800">
                  {viewerWhen}
                </Text>
                <Text color="ss.muted" fontSize="sm">
                  {t.yourTime}
                  {differs ? ` · ${t.hostTime(event.host_name ?? t.theHost, hostWhen)}` : ''}
                </Text>
              </Box>
              {event.state === 'cancelled' && event.cancel_reason ? (
                <Text color="ss.text">“{pick(event.cancel_reason, lang)}”</Text>
              ) : pick(event.description, lang) ? (
                <Text color="ss.text" lineHeight={{ base: 1.5, md: 1.6 }}>
                  {pick(event.description, lang)}
                </Text>
              ) : null}
              <Text color="ss.muted" fontSize="sm">
                {/* One pool (LIVE.onePool): a game night has no language, every player sees it in their own. A Game Night
                    (format 'tables') never names one either: "Spy Talk", not "Spy Talk · EN" (OWNER WORD en label off, Dec 9). */}
                {[event.game_type, event.format === 'tables' ? null : event.game_mode, LIVE.onePool || event.format === 'tables' ? null : event.room_language.toUpperCase(), event.host_name ? t.hostedBy(event.host_name) : null]
                  .filter(Boolean)
                  .join(' · ')}
              </Text>
            </VStack>
          ) : null}

          {!pc && status === 'ok' && event && (event.state === 'scheduled' || event.state === 'live') ? (
            <Text color="ss.body" fontSize={{ base: '15px', md: '16px' }} lineHeight={{ base: 1.45, md: 1.5 }} textAlign="center">
              {t.inApp}
            </Text>
          ) : null}

          <VStack spacing={{ base: 3, md: 4 }} align="stretch">
            {ways.browser && webLink && (
              <Button as="a" href={webLink} size="lg" variant="primary" leftIcon={<IoDesktopOutline size={22} />}>
                {c.playInBrowser}
              </Button>
            )}
            {ways.app && (
              <Button
                as="a"
                href={appLink}
                // iPhone and iPad: spysocial://, then the App Store if the page is still here (lib/appLink openAppOrStore), as
                // Android's intent:// falls back to Google Play. Before the stores open, the reminder page instead.
                onClick={
                  platform === 'ios'
                    ? (e: React.MouseEvent) => {
                        e.preventDefault()
                        openAppOrStore(appPath, STORES_OPEN ? APP_STORE_URL : `${window.location.origin}${REMINDER_PAGE}`)
                      }
                    : undefined
                }
                size="lg"
                variant="primary"
              >
                {c.openInApp}
              </Button>
            )}
            {!STORES_OPEN && !pc && <LaunchLine />}
            {ways.stores && (platform === 'ios' || platform === 'desktop') && (
              <Button
                as="a"
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant={platform === 'ios' ? 'secondary' : 'primary'}
                leftIcon={<FaApple size={22} />}
              >
                {platform === 'ios' ? c.noAppIos : c.appStore}
              </Button>
            )}
            {ways.stores && (platform === 'android' || platform === 'desktop') && (
              <Button
                as="a"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant={platform === 'android' ? 'secondary' : 'primary'}
                leftIcon={<IoLogoGooglePlaystore size={22} />}
              >
                {platform === 'android' ? c.noAppAndroid : c.googlePlay}
              </Button>
            )}
          </VStack>
        </VStack>
      </Container>
    </Box>
  )
}

export default JoinEvent
