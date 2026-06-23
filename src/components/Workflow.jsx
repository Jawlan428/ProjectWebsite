import SectionHead from './SectionHead'
import { STEPS } from '../data/content'
import { useRevealGroup } from '../hooks'

export default function Workflow() {
  const ref = useRevealGroup()
  return (
    <section id="workflow" ref={ref}>
      <div className="wrap">
        <SectionHead eyebrow="The user journey" title="From entry to decision">
          A guided path that takes the user from logging in to making data-driven decisions — combining monitoring, analysis, and learning.
        </SectionHead>
        <div className="flow">
          {STEPS.map((s, i) => (
            <div className={`step reveal d${(i % 3) + 1}`} key={i}>
              <div className="sn">{i + 1}</div>
              <h4>{s[0]}</h4>
              <p>{s[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
