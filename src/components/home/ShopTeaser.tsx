import hoodie from '../../assets/home/merch/hoodie-back-mock.webp'
import hoodieEs from '../../assets/home/merch/hoodie-back-mock-es.webp'
import hoodieRu from '../../assets/home/merch/hoodie-back-mock-ru.webp'
import tee from '../../assets/home/merch/tee-back-mock.webp'
import teeEs from '../../assets/home/merch/tee-back-mock-es.webp'
import teeRu from '../../assets/home/merch/tee-back-mock-ru.webp'
import { useLang, useT } from '../../i18n'
import { SHOP_URL } from '../../lib/shop'
import ActionLink from '../ui/ActionLink'
import DisplayHeading from '../ui/DisplayHeading'
import Eyebrow from '../ui/Eyebrow'
import ui from '../ui/ui.module.css'
import s from './home.module.css'

// The shop's own product photos (Fourthwall back views, cut out): the black hoodie with TRUST NO ONE. and the black tee with
// (I WAS THE SPY 😂). Russian and Spanish pages show their own editions. Heights at 900 wide.
const ART = {
  en: { hoodie: [hoodie, 911], tee: [tee, 909] },
  ru: { hoodie: [hoodieRu, 911], tee: [teeRu, 1025] },
  es: { hoodie: [hoodieEs, 911], tee: [teeEs, 1025] },
} as const

/** The merch shop (shown while LIVE.merchShop is on; same tab, like the header's and footer's Shop links). */
const ShopTeaser = () => {
  const t = useT().home.shop
  const { lang } = useLang()
  const art = lang === 'ru' || lang === 'es' ? ART[lang] : ART.en
  return (
    <section className={`${s.section} ${s.shop}`} aria-labelledby="shop-title">
      <div className={`${ui.wrap} ${s.shopGrid}`}>
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <DisplayHeading id="shop-title">{t.title}</DisplayHeading>
          <p className={s.shopText}>{t.text}</p>
          <ActionLink href={SHOP_URL}>{t.cta}</ActionLink>
        </div>
        <div className={s.merch}>
          <img className={s.merchHoodie} src={art.hoodie[0]} alt={t.hoodieAlt} width={900} height={art.hoodie[1]} loading="lazy" decoding="async" />
          <img className={s.merchTee} src={art.tee[0]} alt={t.teeAlt} width={900} height={art.tee[1]} loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  )
}

export default ShopTeaser
