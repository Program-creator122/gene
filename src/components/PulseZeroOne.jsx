import React from 'react'

// 0 يتحول إلى نبضة ضوئية ثم إلى 1
export default function PulseZeroOne() {
  const [lit, setLit] = React.useState(false)

  React.useEffect(() => {
    const t = setTimeout(() => setLit(true), 1400)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <div className="pulse-wrap">
        <span className={`pulse-digit ${lit ? '' : 'is-lit'}`}>0</span>
        <svg className="pulse-arrow" width="42" height="24" viewBox="0 0 42 24" aria-hidden="true">
          <path d="M2 12h34" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M30 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={`pulse-digit ${lit ? 'is-lit' : ''}`}>1</span>
      </div>
      <p className="pulse-caption">{lit ? 'النبضة الأولى: الصفر يصبح واحدًا' : 'نبضة ضوئية...'}</p>
    </>
  )
}
