import { useRef, useState } from 'react'
import SectionHead from './SectionHead'
import { ASSETS } from '../data/assets'
import { DESTINATIONS } from '../data/content'
import { useRevealGroup } from '../hooks'

export default function FarmGuide() {
  const ref = useRevealGroup()
  const [active, setActive] = useState(null)        // index of active destination
  const [arrived, setArrived] = useState(false)     // true once teleport completes
  const [previewKey, setPreviewKey] = useState(null)
  const [scanKey, setScanKey] = useState(0)         // bump to restart scan animation
  const busy = useRef(false)

  const teleport = (d, i) => {
    if (busy.current) return
    busy.current = true
    setActive(i)
    setArrived(false)
    setScanKey((k) => k + 1)
    setPreviewKey(null)
    setTimeout(() => {
      setPreviewKey(d.img)
      setArrived(true)
      busy.current = false
    }, 1050)
  }

  const current = active != null ? DESTINATIONS[active] : null

  return (
    <section id="guide" ref={ref}>
      <div className="wrap">
        <SectionHead eyebrow="Your in-world host" title="Meet the Farm Guide">
          A friendly avatar welcomes every visitor and offers to take them anywhere on the farm. Tap the guide, pick a destination, and you&apos;re teleported straight to it. Try it below.
        </SectionHead>
        <div className="guide-grid">
          <div className="guide-avatar reveal">
            <img src={ASSETS.avatar} alt="Farm Guide avatar welcoming the user" />
            <div className="tap-hint"><span className="ring2" />Tap me</div>
            <div className="guide-welcome">
              <span className="wtag"><span className="dot" />Welcome to Smart Farm VR</span>
              <h3>&ldquo;Tap me to choose where to go.&rdquo;</h3>
              <p>The guide greets you on arrival and stays ready to escort you across the farm.</p>
            </div>
          </div>

          <div className="guide-panel reveal d1">
            <div className="panel-top">
              <span className="corner c1" /><span className="corner c2" />
              <h4>Farm Guide</h4>
            </div>
            <div className="dest-list">
              {DESTINATIONS.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  className={'dest' + (active === i ? ' active' : '')}
                  onClick={() => teleport(d, i)}
                >
                  <div className="d-ic">{d.ic}</div>
                  <div className="d-txt"><b>{d.name}</b><span>{d.sub}</span></div>
                  <div className="d-go">GO →</div>
                </button>
              ))}
            </div>
            <div className="tp-preview">
              <div className="tp-scan run" key={scanKey} />
              <img
                src={previewKey ? ASSETS[previewKey] : undefined}
                alt={current ? current.name : ''}
                className={previewKey ? 'show' : ''}
              />
              <div
                className={'tp-overlay' + (current ? '' : ' idle')}
                style={arrived ? { background: 'linear-gradient(180deg,rgba(8,14,20,.05),rgba(8,14,20,.55))' } : undefined}
              >
                {!current && <div><div className="tp-place">Pick a destination above</div></div>}
                {current && !arrived && (
                  <div><div className="tp-status">⟶ Teleporting to</div><div className="tp-place">{current.name}</div></div>
                )}
                {current && arrived && (
                  <div><div className="tp-status">📍 You have arrived</div><div className="tp-place">{current.name}</div></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
