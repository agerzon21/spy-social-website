import s from './guides.module.css'

/** The pages of the printable, each a link to the PDF (US Letter, or A4). */
const PrintSheets = ({ name, alts, a4 = false }: { name: string; alts: string[]; a4?: boolean }) => (
  <a href={`/print/${name}.pdf`} className={s.sheets}>
    {alts.map((alt, i) => (
      <img key={alt} className={s.paper} src={`/images/guides/${name}-${i + 1}.jpg`} alt={alt} width={660} height={a4 ? 934 : 854} loading="lazy" decoding="async" />
    ))}
  </a>
)

export default PrintSheets
