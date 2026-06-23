import SectionHead from './SectionHead'
import { CAPABILITIES } from '../data/content'
import { useRevealGroup } from '../hooks'

export default function Vision() {
  const ref = useRevealGroup()
  return (
    <section id="vision" ref={ref}>
      <div className="wrap">
        <SectionHead eyebrow="The vision" title="A living classroom for smart agriculture">
          AgriMentor VR lets users learn, practice, and decide inside a smart farm — blending technology, sustainability, and data-driven management into one immersive environment.
        </SectionHead>
        <div className="cap-grid">
          {CAPABILITIES.map((c, i) => (
            <div className={`cap reveal d${i + 1}`} key={c.title}>
              <div className="ring">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
