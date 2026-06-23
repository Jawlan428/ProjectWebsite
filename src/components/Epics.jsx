import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import { EPICS, EPICS_MAX, METRICS } from '../data/content'
import { useRevealGroup, useCountUp } from '../hooks'

function MetricCard({ big, sub, count }) {
  const [ref, value] = useCountUp(count || 0)
  return (
    <div className="mcard">
      <div className="big" ref={count ? ref : null}>{count ? value : big}</div>
      <div className="sub">{sub}</div>
    </div>
  )
}

export default function Epics() {
  const ref = useRevealGroup()
  const barsRef = useRef(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const el = barsRef.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { setAnimate(true); io.unobserve(en.target) }
      })
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="epics" ref={ref}>
      <div className="wrap">
        <SectionHead eyebrow="How it was built" title="Seven epics, 330 hours, full Agile">
          The project was managed in ClickUp with an Agile methodology — development focused on the core systems, with strong investment in VR experience and sustainability.
        </SectionHead>
        <div className="metrics-grid">
          <div className="bars reveal" ref={barsRef}>
            {EPICS.map(([label, hours]) => (
              <div className="bar-row" key={label}>
                <div className="lbl">{label}</div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: animate ? `${(hours / EPICS_MAX) * 100}%` : '0%' }}
                  />
                </div>
                <div className="val">{hours}h</div>
              </div>
            ))}
          </div>
          <div className="metric-cards reveal d2">
            {METRICS.map((m) => <MetricCard key={m.sub} {...m} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
