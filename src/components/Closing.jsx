import SectionHead from './SectionHead'
import { ASSETS } from '../data/assets'
import { SUSTAINABILITY } from '../data/content'
import { useRevealGroup, useReveal } from '../hooks'

export function Sustainability() {
  const ref = useRevealGroup()
  return (
    <section id="sustain" ref={ref}>
      <div className="wrap">
        <SectionHead eyebrow="Why it matters" title="Sustainability built into every system">
          AgriMentor VR promotes responsible resource management and showcases how renewable energy and smart farming work together.
        </SectionHead>
        <div className="sus-grid">
          {SUSTAINABILITY.map((s, i) => (
            <div className={`sus ${s.cls} reveal d${(i % 3) + 1}`} key={s.title}>
              <div className="glow" />
              <div className="ic">{s.ic}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  const ref = useReveal()
  return (
    <section style={{ paddingTop: 20 }}>
      <div className="cta-band reveal" ref={ref}>
        <h2>Smart farm. Smart future.</h2>
        <p>AgriMentor VR shows how virtual reality, smart agriculture, sustainability, and renewable energy come together to create an innovative, interactive, data-driven learning environment.</p>
        <a className="btn btn-primary" href="#top">Back to the top ↑</a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <div className="foot-brand"><img src={ASSETS.logo_mark} alt="" />AgriMentor VR</div>
        <div className="foot-meta">
          Smart Farm Training Environment · Iteration 3
          <div className="foot-team">Built with Unity · Agile · ClickUp</div>
        </div>
      </div>
    </footer>
  )
}
