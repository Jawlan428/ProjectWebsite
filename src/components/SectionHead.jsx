export default function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="sec-head reveal">
      <div className="sec-eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}
