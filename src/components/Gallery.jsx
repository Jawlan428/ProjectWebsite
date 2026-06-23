import { useEffect, useState } from 'react'
import SectionHead from './SectionHead'
import { ASSETS } from '../data/assets'
import { GALLERY } from '../data/content'
import { useRevealGroup } from '../hooks'

export default function Gallery() {
  const ref = useRevealGroup()
  const [lb, setLb] = useState(null) // { src, cap }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLb(null) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="gallery" ref={ref}>
      <div className="wrap">
        <SectionHead eyebrow="Inside the world" title="Walk the virtual farm">
          From sunrise fields to night-lit control panels — every screen below is a live part of the VR environment.
        </SectionHead>
        <div className="gal">
          {GALLERY.map((g, i) => (
            <div
              className={`tile ${g.size} reveal d${(i % 3) + 1}`}
              key={g.k + i}
              onClick={() => setLb({ src: ASSETS[g.k], cap: g.t })}
            >
              <img src={ASSETS[g.k]} alt={g.t} loading="lazy" />
              <div className="cap-lbl"><span>{g.s}</span><h4>{g.t}</h4></div>
            </div>
          ))}
        </div>
      </div>

      <div className={'lb' + (lb ? ' open' : '')} onClick={(e) => { if (e.target === e.currentTarget) setLb(null) }}>
        <button className="lb-close" aria-label="Close" onClick={() => setLb(null)}>×</button>
        {lb && <img src={lb.src} alt={lb.cap} />}
        <div className="lb-cap">{lb?.cap}</div>
      </div>
    </section>
  )
}
