import React from 'react'
import { meta } from '../data/story'

export default function Layout({ children }) {
  return (
    <>
      {children}
      <footer className="footer">
        <div className="footer-inner">
          <span dir="rtl">
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{meta.title}</strong> — {meta.subtitle}
          </span>
          <span dir="ltr">Fan al-Wilada · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  )
}
