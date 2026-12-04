import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// شريط تقدّم القراءة أعلى الصفحة
export default function ReadingProgress() {
  const [pct, setPct] = useState(0)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      setPct(total > 0 ? Math.min(100, (doc.scrollTop / total) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  return <div className="progress-bar" style={{ width: `${pct}%` }} aria-hidden="true" />
}
