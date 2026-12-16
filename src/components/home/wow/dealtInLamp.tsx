import s from './DealtIn.module.css'

// Dust in the beam: fixed places (the server draws the same), [across %, down %, size, seconds, delay].
const DUST = [
  [8, 22, 3, 11, 0], [88, 34, 2, 14, 3], [13, 52, 2.5, 12, 6], [93, 46, 3, 15, 1], [5, 66, 2, 13, 8], [84, 68, 2.5, 10, 4], [22, 86, 2, 16, 2],
  [96, 78, 3, 12, 7], [30, 6, 2, 13, 5], [16, 74, 2.5, 15, 9], [79, 12, 2, 11, 10], [60, 94, 3, 14, 6], [66, 4, 2, 12, 11], [10, 38, 2, 16, 4],
] as const
// Gold dust over a Local's card, the moment it turns: [across %, drift, seconds, delay].
const GOLD = [
  [8, -14, 0.7, 0], [17, 10, 0.85, 0.12], [25, -6, 0.62, 0.05], [34, 12, 0.8, 0.2], [42, -10, 0.7, 0.02], [50, 6, 0.9, 0.16], [58, -8, 0.66, 0.08],
  [66, 14, 0.82, 0.22], [74, -4, 0.72, 0.04], [83, 9, 0.6, 0.14], [91, -12, 0.86, 0.1],
] as const

/** The room's light: the lamp on its cord, its cone and the dust in it. All of it swings as one, from the ceiling. */
const DealtInLamp = () => (
  <div className={s.light} aria-hidden="true">
    <div className={s.sway}>
      <div className={s.swing}>
        <div className={`${s.cone} ${s.warm}`} />
        <div className={`${s.cone} ${s.tone}`} />
        <div className={s.dust}>
          {DUST.map(([x, y, size, sec, wait]) => (
            <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDuration: `${sec}s`, animationDelay: `${-wait}s` }} />
          ))}
        </div>
        <svg className={s.lamp} viewBox="0 0 160 74" width="160" height="74" focusable="false">
          <defs>
            <linearGradient id="di-shade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#2b3646" />
              <stop offset=".3" stopColor="#1a222d" />
              <stop offset="1" stopColor="#0a0e14" />
            </linearGradient>
          </defs>
          <path d="M72 6h16v12H72z" fill="#0d1219" stroke="#35404f" strokeWidth="1.5" />
          <path d="M70 18h20c5 16 34 18 58 46H12c24-28 53-30 58-46Z" fill="url(#di-shade)" stroke="#05070b" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M71 21C66 36 44 41 22 59" fill="none" stroke="#5b6a7e" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="80" cy="64" rx="68" ry="7" fill="#0a0d12" />
          <ellipse className={s.bulbWarm} cx="80" cy="64.5" rx="60" ry="5" />
          <ellipse className={s.bulbTone} cx="80" cy="64.5" rx="60" ry="5" />
        </svg>
        <div className={s.halo} />
      </div>
    </div>
    <div className={s.bloom} />
    <div className={s.gold}>
      {GOLD.map(([x, drift, sec, wait]) => (
        <i key={x} style={{ left: `${x}%`, ['--drift' as string]: `${drift}px`, animationDuration: `${sec}s`, animationDelay: `${1.1 + wait}s` }} />
      ))}
    </div>
  </div>
)

export default DealtInLamp
