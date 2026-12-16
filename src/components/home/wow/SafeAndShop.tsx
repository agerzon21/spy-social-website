import type { CSSProperties } from 'react'
import hoodie from '../../../assets/home/merch/hoodie-back-mock.webp'
import hoodieEs from '../../../assets/home/merch/hoodie-back-mock-es.webp'
import hoodieRu from '../../../assets/home/merch/hoodie-back-mock-ru.webp'
import { useLang, useT } from '../../../i18n'
import { LIVE, ONLINE_SAFETY_TEXT } from '../../../lib/legalRelease'
import { SHOP_URL } from '../../../lib/shop'
import Link from '../../SiteLink'
import ActionLink from '../../ui/ActionLink'
import { useReveal } from './useReveal'
import wow from './wow.module.css'
import s from './safeAndShop.module.css'

/**
 * The shop and the safety note, side by side (home-wow-1215). The shop (LIVE.merchShop; same tab, as the header's and
 * the footer's Shop links): the hoodie under one warm light, in the page's own edition (Russian, Spanish). Safety: 13 and
 * up, the report tools the app has today (LIVE), the under-18 protections and the four pages. Every word is the site's
 * own (home.shop, home.safety), so the legal switches keep working.
 */
const SafeAndShop = () => {
  const { shop, safety } = useT().home
  const { lang } = useLang()
  const ref = useReveal<HTMLElement>(`.${wow.reveal}`)
  const art = lang === 'ru' ? hoodieRu : lang === 'es' ? hoodieEs : hoodie

  return (
    <section ref={ref} className={LIVE.merchShop ? `${s.section} ${s.two}` : s.section} aria-labelledby={LIVE.merchShop ? 'shop-title' : 'safe-title'}>
      {LIVE.merchShop && (
        <div className={s.shop}>
          <div className={s.light} aria-hidden="true" />
          <h2 id="shop-title" className={`${wow.title} ${s.shopTitle}`}>
            {shop.title}
          </h2>
          <img className={`${wow.reveal} ${s.hoodie}`} src={art} alt={shop.hoodieAlt} width={900} height={911} loading="lazy" decoding="async" />
          <div className={s.shopFoot}>
            <p>{shop.text}</p>
            <ActionLink href={SHOP_URL}>{shop.cta}</ActionLink>
          </div>
        </div>
      )}
      <div className={s.safe}>
        <div className={wow.reveal} style={{ '--i': 1 } as CSSProperties}>
          <span className={s.age} aria-hidden="true">
            <bdi dir="ltr">13+</bdi>
          </span>
          <h2 id="safe-title" className={s.safeTitle}>
            {safety.title}
          </h2>
          <p className={s.safeText}>{safety.text({ messages: LIVE.messageReports, drawings: LIVE.drawingCheck })}</p>
          <ul className={s.links}>
            <li>
              <Link to="/rules">{safety.rules}</Link>
            </li>
            <li>
              <Link to="/child-safety">{safety.childSafety}</Link>
            </li>
            {ONLINE_SAFETY_TEXT && (
              <li>
                <Link to="/safety">{safety.safety}</Link>
              </li>
            )}
            <li>
              <Link to="/privacy">{safety.privacy}</Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default SafeAndShop
