import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { guideLang, guideText, type GuideMeta } from '../../guides/meta'
import { LANGUAGES, matchLang, useLang, useT } from '../../i18n'
import { publicUrl } from '../../lib/siteHost'

/**
 * A guide's <head> (site-guides-1214), as SiteHead writes the other pages': its own title and description from
 * guides/meta. Its address and alternates name only the languages it's written in: in any other language the page is the
 * English one, so its canonical address is the English one.
 */
const GuideHead = ({ guide }: { guide: GuideMeta }) => {
  const { search } = useLocation()
  const { lang, language } = useLang()
  const t = useT()
  const text = guideText(guide, lang)
  const here = publicUrl(guide.path)
  const at = (code: string) => (code === 'en' ? here : `${here}?lang=${code}`)
  const asked = matchLang(new URLSearchParams(search).get('lang'))
  return (
    <Helmet htmlAttributes={{ lang, dir: language.rtl ? 'rtl' : 'ltr' }}>
      <title>{`${text.title} · ${t.meta.siteName}`}</title>
      <meta name="description" content={text.description} />
      <meta property="og:locale" content={language.og} />
      <link rel="canonical" href={asked === lang && guideLang(guide, lang) === lang ? at(lang) : here} />
      {LANGUAGES.filter((l) => guideLang(guide, l.code) === l.code).map((l) => <link key={l.code} rel="alternate" hrefLang={l.code} href={at(l.code)} />)}
      <link rel="alternate" hrefLang="x-default" href={here} />
    </Helmet>
  )
}

export default GuideHead
