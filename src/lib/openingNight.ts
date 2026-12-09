import { useClientValue } from './clientValue'

/**
 * SITE-FUNNEL-1209: Opening Night is Fri Dec 11, 2026, 8-9 PM ET and Sat Dec 12, 2-3 PM ET (EST, UTC-5), one hour each.
 * Every pointer to it (the /join line, the What's New banner) leaves by itself once Saturday's hour is over, the same
 * way the home hero's line does (components/home/HeroShort.tsx ONIGHT_END).
 */
export const ONIGHT_END = Date.UTC(2026, 11, 12, 20, 0)

const ahead = () => Date.now() < ONIGHT_END

/** True until Sat Dec 12, 3 PM ET: the build's answer while the page hydrates, then the visitor's clock. */
export const useOpeningNightAhead = (): boolean => useClientValue(ahead, ahead())
