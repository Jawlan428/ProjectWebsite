import { useRef } from 'react'
import { ASSETS } from '../data/assets'
import { HERO_STATS } from '../data/content'
import { useCountUp } from '../hooks'

function Stat({ count, label }) {
  const [ref, value] = useCountUp(count)
  return (
    <div className="hstat">
      <div className="n" ref={ref}>{value}</div>
      <div className="l">{label}</div>
    </div>
  )
}

export default function Hero() {
  const tiltRef = useRef(null)
  const reduce = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMove = (e) => {
    if (reduce || !tiltRef.current) return
    const hv = e.currentTarget
    const r = hv.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    tiltRef.current.style.transform =
      `perspective(1200px) rotateY(${-7 + x * 8}deg) rotateX(${2 - y * 8}deg)`
  }
  const onLeave = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = 'perspective(1200px) rotateY(-7deg) rotateX(2deg)'
    }
  }

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow in"><span className="dot" />Smart Farm · Smart Future · Iteration 3</span>
          <h1 className="in">AgriMentor <span className="vr">VR</span></h1>
          <div className="tag in">An immersive smart-agriculture training world</div>
          <p className="lede in d1">Step inside a fully interactive virtual farm where you monitor crops in real time, manage smart irrigation, react to dynamic weather, and make data-driven decisions — all in VR.</p>
          <div className="hero-cta in d2">
            <a className="btn btn-primary" href="#features">See the features →</a>
            <a className="btn btn-ghost" href="#gallery">Walk the farm</a>
          </div>
          <div className="hero-stats in d3">
            {HERO_STATS.map((s) => <Stat key={s.label} {...s} />)}
          </div>
        </div>
        <div className="hero-visual in d2" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="hero-frame" ref={tiltRef}>
            <img src={ASSETS.hero_banner} alt="AgriMentor VR overview" />
          </div>
          <div className="float-chip chip-1"><div className="ic">🌱</div><div><b>62%</b><small>Growth progress</small></div></div>
          <div className="float-chip chip-2"><div className="ic">💧</div><div><b>98%</b><small>Soil moisture</small></div></div>
          <div className="float-chip chip-3"><div className="ic">☀️</div><div><b>Sunny</b><small>Dynamic weather</small></div></div>
        </div>
      </div>
    </section>
  )
}
