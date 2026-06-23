import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import { ASSETS } from '../data/assets'
import { useRevealGroup } from '../hooks'

export default function Harvest() {
  const ref = useRevealGroup()
  const sectionRef = useRef(null)
  const [ready, setReady] = useState(false)
  const auto = useRef(true)
  const visible = useRef(false)

  const choose = (val) => {
    auto.current = false
    setReady(val)
  }

  useEffect(() => {
    const el = sectionRef.current
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => { visible.current = e.isIntersecting })
    )
    if (el) io.observe(el)
    const id = setInterval(() => {
      if (auto.current && visible.current) setReady((r) => !r)
    }, 2600)
    return () => { io.disconnect(); clearInterval(id) }
  }, [])

  return (
    <section id="harvest" ref={(n) => { ref.current = n; sectionRef.current = n }}>
      <div className="wrap">
        <SectionHead eyebrow="Live crop readiness" title="Know exactly when to harvest">
          Each fruit shows its status in real time. Walk up to a tree and a floating indicator tells you whether it&apos;s still growing or ready to pick — no guesswork.
        </SectionHead>
        <div className="harvest-grid">
          <div className="tree-stage reveal">
            <img src={ASSETS.apple_notready} alt="Apple not ready to harvest" className={!ready ? 'show' : ''} />
            <img src={ASSETS.apple_ready} alt="Apple ready to harvest" className={ready ? 'show' : ''} />
          </div>
          <div className="harvest-copy reveal d1">
            <div className="state-toggle">
              <button className={'state-btn r' + (!ready ? ' active' : '')} onClick={() => choose(false)}>
                <span className="sd" />Not Ready
              </button>
              <button className={'state-btn g' + (ready ? ' active' : '')} onClick={() => choose(true)}>
                <span className="sd" />Ready
              </button>
            </div>
            <h3>A status tag on every fruit</h3>
            <p>The system tracks each crop&apos;s growth and surfaces a clear, color-coded label right on the object in the world.</p>
            <div className="harvest-legend">
              <div className="hleg r">
                <div className="chip-dot">🍎</div>
                <div><b>Not Ready Yet</b><small>Red indicator — the fruit is still growing.</small></div>
              </div>
              <div className="hleg g">
                <div className="chip-dot">✅</div>
                <div><b>Ready to Harvest</b><small>Green indicator — pick it now for the best yield.</small></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
