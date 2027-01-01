import { capabilities } from '../content/practice'
import { ArrowIcon } from './ArrowIcon'
import { CurrentYear } from './CurrentYear'
import { FluidHeroTitle } from './FluidHeroTitle'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-meta meta-text">
        <p>Web designer + developer</p>
        <p>Selected work / <CurrentYear /></p>
        <p>Manila, PH</p>
      </div>
      <FluidHeroTitle />
      <div className="hero-foot" data-reveal>
        <p>I build websites and booking systems for restaurants, courts, clinics, and shops across the Philippines.</p>
        <div className="hero-actions">
          <a className="hero-cta" href="#contact">Start a project <ArrowIcon /></a>
          <a className="editorial-link" href="#work">Selected work <ArrowIcon direction="down" /></a>
        </div>
      </div>
      <div className="hero-services" aria-label="Services">
        <div className="hero-services-track">
          {Array.from({ length: 6 }, (_, pass) => (
            <div className="hero-services-run" aria-hidden={pass > 0} key={pass}>
              {capabilities.map((capability) => (
                pass === 0
                  ? <span key={capability}>{capability}</span>
                  : <span data-label={capability} key={capability} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
