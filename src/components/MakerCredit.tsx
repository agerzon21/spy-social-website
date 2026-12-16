import s from './shell.module.css'

/**
 * Who built the site: the footer's last line, on every page. The mark, the spelling, the colour cursor and the link are
 * gerz.dev's own signature (Dec 16, AlexWebsite docs/redesign/signature.html) and stay as they are; its place, size and
 * colour are ours. It reads left to right in Arabic too, like the name itself.
 */
const MakerCredit = () => (
  <a
    className={s.maker}
    href="https://www.gerz.dev/?from=spysocial"
    target="_blank"
    rel="noopener"
    aria-label="Made by gerz.dev"
    dir="ltr"
  >
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="23" fill="#0b0e17" />
      <g transform="translate(-11 0)" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="46" cy="42" r="18" />
        <path d="M64 24v43c0 11-8 18-18 18-7 0-13-3-16-8" />
      </g>
      <rect x="71" y="20" width="6" height="10.83" fill="#f39a1d" />
      <rect x="71" y="30.58" width="6" height="10.83" fill="#6f9a3e" />
      <rect x="71" y="41.16" width="6" height="7.15" fill="#5a50d0" />
      <rect x="71" y="48.06" width="6" height="7.15" fill="#12909d" />
      <rect x="71" y="54.96" width="6" height="3.93" fill="#8a5cf6" />
      <rect x="71" y="58.64" width="6" height="3.93" fill="#58b82c" />
      <rect x="71" y="62.32" width="6" height="3.93" fill="#1b84dd" />
    </svg>
    <span>
      gerz.dev
      <i />
    </span>
  </a>
)

export default MakerCredit
