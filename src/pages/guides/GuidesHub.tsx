import GuidePage, { GuideCards } from '../../components/guides/GuidePage'
import { useLang } from '../../i18n'

/** /guides: the free guides on one page (site-guides-1214); the footer links here. */
const GuidesHub = () =>
  useLang().lang === 'ru' ? (
    <GuidePage
      guide="hub"
      title="Игры для компании"
      lede="Правила, слова и листы для печати. Всё бесплатно, регистрация не нужна, приложение тоже. Эти гиды пишут создатели SpySocial."
    >
      <GuideCards />
    </GuidePage>
  ) : (
    <GuidePage
      guide="hub"
      title="Party games, no app needed"
      lede="Rules, word lists and sheets to print. All free, no sign-up, and none of it needs our app. Written by the makers of SpySocial."
    >
      <GuideCards />
    </GuidePage>
  )

export default GuidesHub
