import { useState } from 'react'
import s from './guides.module.css'

/** Copies `text`; the label says it worked for two seconds. */
const CopyButton = ({ text, label, done }: { text: string; label: string; done: string }) => {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // No clipboard (an old browser, a blocked permission): the text is on the page to select.
    }
  }
  return (
    <button type="button" className={s.copy} onClick={() => void copy()}>
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  )
}

export default CopyButton
