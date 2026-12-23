import { useEffect, useRef, useState } from 'react'
import { ArrowIcon } from './ArrowIcon'
import { SplitHeading } from './SplitHeading'

const email = 'kirkorino@gmail.com'
const inquiryHref = 'mailto:kirkorino@gmail.com?subject=Project%20inquiry%20for%20Kirk%20Orino'

/** mailto links do nothing on a computer with no mail app, so offer the address too. */
function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus('idle'), 2400)
  }

  return (
    <button className="copy-email" type="button" onClick={copy}>
      <span aria-live="polite">{status === 'copied' ? 'Copied' : status === 'failed' ? email : 'Copy email'}</span>
    </button>
  )
}

export function ContactCTA() {
  return (
    <section className="contact-cta" data-tone="dark" id="contact" aria-labelledby="contact-title">
      <span className="meta-text" data-reveal>New business / 2026</span>
      <SplitHeading id="contact-title">Let’s make it impossible to ignore.</SplitHeading>
      <div className="contact-actions" data-reveal>
        <a className="contact-email" href={inquiryHref}>Email Kirk <ArrowIcon /></a>
        <CopyEmail />
        <a className="phone-link" href="tel:+639310588704">Call 0931 058 8704</a>
      </div>
    </section>
  )
}
