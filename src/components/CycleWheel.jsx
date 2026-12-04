import React, { useMemo } from 'react'
import { birthCycle } from '../data/story'

// عجلة قانون الولادة — سبع مراحل على دائرة
export default function CycleWheel() {
  const [active, setActive] = React.useState(null)

  const size = 460
  const c = size / 2
  const r = 158
  const nodeR = 40

  const nodes = useMemo(
    () =>
      birthCycle.map((step, i) => {
        const angle = (i / birthCycle.length) * Math.PI * 2 - Math.PI / 2
        return {
          ...step,
          x: c + r * Math.cos(angle),
          y: c + r * Math.sin(angle),
          index: i,
        }
      }),
    []
  )

  return (
    <div className="cycle">
      <svg className="cycle-svg" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="دورة الولادة">
        <circle cx={c} cy={c} r={r} fill="none" stroke="#e4dccb" strokeWidth="1.2" strokeDasharray="3 6" />
        {nodes.map((n, i) => {
          const next = nodes[(i + 1) % nodes.length]
          return (
            <path
              key={`arc-${n.id}`}
              d={`M ${n.x} ${n.y} Q ${c} ${c} ${next.x} ${next.y}`}
              fill="none"
              stroke={active === i ? 'var(--accent)' : '#e8e0cf'}
              strokeWidth={active === i ? 1.6 : 0.9}
              opacity={active === i ? 0.9 : 0.7}
            />
          )
        })}
        <circle cx={c} cy={c} r="52" fill="#fbf8f2" stroke="#e4dccb" />
        <text className="cycle-center" x={c} y={c - 2} textAnchor="middle">
          الولادة
        </text>
        <text x={c} y={c + 16} textAnchor="middle" fontSize="10" fill="#6b7280">
          عملية لا لحظة
        </text>
        {nodes.map((n, i) => (
          <g
            key={n.id}
            className={`cycle-node ${active === i ? 'is-active' : ''}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
          >
            <circle cx={n.x} cy={n.y} r={nodeR} fill="#fff" stroke={active === i ? 'var(--accent)' : '#e0d7c4'} strokeWidth="1.2" />
            <text x={n.x} y={n.y + 4} textAnchor="middle">
              {n.label}
            </text>
            <text x={n.x} y={n.y + 19} textAnchor="middle" fontSize="9" fill={active === i ? 'rgba(255,255,255,.85)' : '#9ca3af'}>
              {n.index + 1}
            </text>
          </g>
        ))}
      </svg>
      <p className="cycle-hint">
        {active === null ? (
          <span style={{ color: 'var(--muted)' }}>مرّر على أي مرحلة لرؤية دورها في الدورة</span>
        ) : (
          <>
            <span className="step">{birthCycle[active].index ?? ''}</span>
            <strong>{nodes[active].label}</strong> — {nodes[active].hint}
          </>
        )}
      </p>
    </div>
  )
}
