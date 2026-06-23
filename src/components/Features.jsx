import SectionHead from './SectionHead'
import { FEATURES } from '../data/content'
import { useRevealGroup } from '../hooks'

export default function Features() {
  const ref = useRevealGroup()
  return (
    <section id="features" ref={ref}>
      <div className="wrap">
        <SectionHead eyebrow="Built this iteration" title="Eight features, one connected farm">
          Every system was designed for VR interaction — touch a panel, switch a mode, watch the data respond.
        </SectionHead>
        <div className="feat-grid">
          {FEATURES.map((f, i) => (
            <div className={`feat reveal d${(i % 2) + 1}`} key={f.n}>
              <div className="ficon">{f.icon}</div>
              <div>
                <span className="num">{f.n}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="tag-en">{f.en}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
