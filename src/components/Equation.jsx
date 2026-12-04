import React from 'react'
import { meta } from '../data/story'

// معادلة الولادة = الإمكانية − الخوف + الحركة
export default function Equation({ compact = false }) {
  const { equation } = meta
  return (
    <div className="equation">
      <div className="formula" dir="rtl">
        <span className="term lhs">{equation.birth}</span>
        <span className="op">=</span>
        <span className="term pos" title="ما هو ممكن قبل أن يوجد">{equation.possibility}</span>
        <span className="op">−</span>
        <span className="term neg" title="ما يمنع الحركة">{equation.fear}</span>
        <span className="op">+</span>
        <span className="term pos" title="ما يكسر الجمود">{equation.motion}</span>
      </div>
      {!compact && (
        <p className="equation-note">مرّر على الحدود لتعرف اتجاهها في المعادلة</p>
      )}
    </div>
  )
}
