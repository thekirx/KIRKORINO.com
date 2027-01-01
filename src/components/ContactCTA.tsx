import { useEffect, useRef, useState } from 'react'
import { email, inquiryHref, phoneDisplay, phoneHref, textHref } from '../content/contact'
import { ArrowIcon } from './ArrowIcon'
import { CurrentYear } from './CurrentYear'
import { SplitHeading } from './SplitHeading'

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
      <span className="meta-text" data-reveal>New business / <CurrentYear /></span>
      <SplitHeading id="contact-title">Let’s make it impossible to ignore.</SplitHeading>
      <p className="contact-brief" data-reveal>Tell me what your business does, what you need, and when you need it. That’s enough to start.</p>
      <div className="contact-actions" data-reveal>
        <a className="contact-email" href={inquiryHref}>Email Kirk <ArrowIcon /></a>
        <CopyEmail />
        <div className="contact-phone">
          <a className="phone-link" href={phoneHref}>Call {phoneDisplay}</a>
          <a className="phone-link" href={textHref}>Send a text</a>
        </div>
      </div>
    </section>
  )
}
