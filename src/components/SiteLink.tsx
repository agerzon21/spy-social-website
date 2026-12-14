import { forwardRef } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { useLang } from '../i18n'
import { siteTarget, withLang } from '../lib/siteHost'
import { keepPc, pcVisit } from '../lib/fromPc'
import { useClientValue } from '../lib/clientValue'

/**
 * A link to one of the site's pages by its canonical path ('/ledger', '/archive/uniques', '/market/item/<code>'):
 * a router link while the page is on this host, a plain link to its full address on another
 * (archive.spysocial.app, market.spysocial.app, www.spysocial.app; lib/siteHost), with a Steam visit's mark (lib/fromPc).
 */
const SiteLink = forwardRef<HTMLAnchorElement, Omit<LinkProps, 'to'> & { to: string }>(({ to, replace, state, reloadDocument, preventScrollReset, relative, ...rest }, ref) => {
  const { lang } = useLang()
  const pc = useClientValue(pcVisit, false)
  const target = siteTarget(to)
  return 'to' in target ? (
    <Link ref={ref} to={target.to} replace={replace} state={state} reloadDocument={reloadDocument} preventScrollReset={preventScrollReset} relative={relative} {...rest} />
  ) : (
    <a ref={ref} href={pc ? keepPc(withLang(target.href, lang)) : withLang(target.href, lang)} {...rest} />
  )
})
SiteLink.displayName = 'SiteLink'

export default SiteLink
