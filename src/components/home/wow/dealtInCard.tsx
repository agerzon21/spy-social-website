import backArt from '../../../assets/home/wow/dealtIn-back.svg'
import bakery from '../../../assets/home/wow/dealtIn-bakery.webp'
import lighthouse from '../../../assets/home/wow/dealtIn-lighthouse.webp'
import medallion from '../../../assets/home/wow/dealtIn-medallion.svg'
import skiLodge from '../../../assets/home/wow/dealtIn-ski-lodge.webp'
import spyArt from '../../../assets/home/wow/dealtIn-spy.webp'
import submarine from '../../../assets/home/wow/dealtIn-submarine.webp'
import theater from '../../../assets/home/wow/dealtIn-theater.webp'
import type { PlaceId, Round } from './dealtIn.round'
import type { en } from './dealtIn.strings'
import s from './dealtInCard.module.css'

const ART: Record<PlaceId, string> = { submarine, lighthouse, theater, skiLodge, bakery }

type Words = typeof en

/** A place's face: its picture, name and line. `secret`: the one a spy's card turns into when the round is over. */
const PlaceFace = ({ t, place, secret = false }: { t: Words; place: PlaceId; secret?: boolean }) => {
  const { name, about } = t.places[place]
  // A long name in one word ("Submarine" at full size just fits) steps down so it never breaks inside the word.
  const longest = Math.max(...name.split(/\s+/).map((w) => w.length))
  return (
    <span className={secret ? `${s.face} ${s.local} ${s.secret}` : `${s.face} ${s.local}`}>
      <span className={s.art}>
        <img src={ART[place]} alt="" width={800} height={674} decoding="async" />
      </span>
      <span className={s.pill}>{secret ? t.card.secretPill : t.card.localPill}</span>
      <span className={s.words}>
        <span className={s.name} data-long={longest > 9 || name.length > 13 ? '' : undefined}>
          {name}
        </span>
        <span className={s.about}>{about}</span>
      </span>
      {!secret && <span className={s.foot}>{t.card.localFoot}</span>}
    </span>
  )
}

/**
 * The app's role card: the gold back, and (once a round is dealt) the visitor's own face on the other side. It sizes
 * itself from --card, its width. Pure picture: the button around it carries the words for a screen reader.
 */
const DealtInCard = ({ t, round, over }: { t: Words; round: Round | null; over: boolean }) => (
  <span className={s.swell} data-swell>
    <span className={s.flip} data-flip>
      <span className={`${s.face} ${s.back}`}>
        <img className={s.ground} src={backArt} alt="" width={348} height={501} loading="lazy" decoding="async" />
        <img className={s.medallion} src={medallion} alt="" width={209} height={209} loading="lazy" decoding="async" />
        <span className={s.tap}>{t.card.tap}</span>
        <span className={s.glint} />
        <span className={s.even} />
        <span className={s.pool}>
          <i />
        </span>
      </span>
      {round && (
        <span className={s.front}>
          {round.role === 'local' ? (
            <PlaceFace t={t} place={round.place} />
          ) : (
            <span className={`${s.face} ${s.spy}`}>
              <span className={s.art}>
                <img src={spyArt} alt="" width={800} height={784} decoding="async" />
              </span>
              <span className={s.words}>
                <span className={s.title}>{t.card.spyTitle}</span>
                <span className={s.line}>{t.card.spyLine}</span>
              </span>
              <span className={s.rim} />
            </span>
          )}
          {round.role === 'spy' && over && <PlaceFace t={t} place={round.place} secret />}
        </span>
      )}
    </span>
  </span>
)

export default DealtInCard
