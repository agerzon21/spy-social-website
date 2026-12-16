import type { ComponentType } from 'react'
import s from './shell.module.css'

interface Maker {
  name: string
  /** Where it goes: https://gerz.dev/?from=spysocial */
  href: string
  /** One short line after the name. */
  tagline?: string
  /** The logotype, up to about 180 x 40 px, drawn in currentColor; without one the name stands there as text. */
  Logo?: ComponentType<{ className?: string }>
}

/**
 * Who built the site: the footer's last line. Off (null) until the logotype and the tagline are decided; the footer is
 * laid out to look finished either way. To switch it on:
 * { name: 'gerz.dev', href: 'https://gerz.dev/?from=spysocial', tagline: '...', Logo }
 */
export const MAKER = null as Maker | null

const MakerCredit = () => {
  if (!MAKER) return null
  const { name, href, tagline, Logo } = MAKER
  return (
    <a className={s.maker} href={href} target="_blank" rel="noopener">
      {Logo ? (
        <>
          <Logo className={s.makerLogo} />
          <span className={s.makerName}>{name}</span>
        </>
      ) : (
        <b>{name}</b>
      )}
      {tagline && <span>{tagline}</span>}
    </a>
  )
}

export default MakerCredit
