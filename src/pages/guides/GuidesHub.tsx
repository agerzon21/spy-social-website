import GuidePage, { GuideCards } from '../../components/guides/GuidePage'
import { guideLocale } from '../../guides/local'
import { useLang } from '../../i18n'

const EN = {
  title: 'Party games, no app needed',
  lede: 'Rules, word lists and sheets to print. All free, no sign-up, and none of it needs our app. Written by the makers of SpySocial.',
}
const RU = {
  title: 'Игры для компании',
  lede: 'Правила, слова и листы для печати. Всё бесплатно, регистрация не нужна, приложение тоже. Эти гиды пишут создатели SpySocial.',
}

/** /guides: the free guides on one page (site-guides-1214); the footer links here. */
const GuidesHub = () => {
  const { lang } = useLang()
  const t = guideLocale(lang)?.hub ?? (lang === 'ru' ? RU : EN)
  return (
    <GuidePage guide="hub" title={t.title} lede={t.lede}>
      <GuideCards />
    </GuidePage>
  )
}

export default GuidesHub
