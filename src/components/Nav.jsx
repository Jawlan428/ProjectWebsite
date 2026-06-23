import { useEffect, useState } from 'react'
import { ASSETS } from '../data/assets'
import { NAV_LINKS } from '../data/content'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="progress" style={{ width: progress + '%' }} />
      <header className={'nav' + (scrolled ? ' scrolled' : '')}>
        <div className="nav-inner">
          <a className="brand" href="#top">
            <img className="mark" src={ASSETS.logo_mark} alt="AgriMentor VR logo" />
            AgriMentor<b>VR</b>
          </a>
          <nav className={'nav-links' + (open ? ' open' : '')}>
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </nav>
          <a className="nav-cta" href="#features">Explore the build</a>
          <button className="menu-btn" aria-label="Menu" onClick={() => setOpen((o) => !o)}>☰</button>
        </div>
      </header>
    </>
  )
}
