// رسمات SVG أصلية للفصول — بلا صور خارجية
import React from 'react'

export function HaroArt({ size = 84 }) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 120 74" role="img" aria-label="HARO — سيارة">
      <path d="M8 52h104" stroke="#cbbfa6" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 5" />
      <path
        d="M22 52c-4-2-6-6-5-11l3-9c1.5-4 5-6 9-6h34l16 12h18c6 0 11 4 12 10l1 4z"
        fill="#2b3a4a"
      />
      <path d="M38 40l4-10h20l12 10z" fill="#d8e7f2" />
      <circle cx="42" cy="52" r="8" fill="#14161c" />
      <circle cx="42" cy="52" r="3" fill="#b8892b" />
      <circle cx="92" cy="52" r="8" fill="#14161c" />
      <circle cx="92" cy="52" r="3" fill="#b8892b" />
      <path d="M66 33h-8l6-8 4 8z" fill="#b8892b" opacity="0.85" />
    </svg>
  )
}

export function FofoArt({ size = 84 }) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 120 74" role="img" aria-label="FOFO — معادلة">
      <rect x="10" y="8" width="100" height="58" rx="8" fill="#f4efe4" stroke="#d9d0bd" />
      <text x="26" y="32" fontFamily="Georgia, serif" fontSize="13" fill="#2b3a4a">
        M →
      </text>
      <text x="26" y="54" fontFamily="Georgia, serif" fontSize="13" fill="#2b3a4a">
        ΔI
      </text>
      <path d="M44 20v26" stroke="#b8892b" strokeWidth="1.4" />
      <path d="M56 30h14M63 23v14" stroke="#6b4fa1" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M76 30h14M83 23v14" stroke="#6b4fa1" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M76 20h14M76 40h14" stroke="#2f6f9f" strokeWidth="1.6" />
      <circle cx="98" cy="30" r="3" fill="#b8892b" />
    </svg>
  )
}

export function WebArt({ size = 84 }) {
  const nodes = [
    [60, 12],
    [30, 30],
    [90, 30],
    [22, 58],
    [60, 48],
    [98, 58],
  ]
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 120 74" role="img" aria-label="شبكة العنكبوت المائية">
      {nodes.map(([x, y], i) => {
        const targets = nodes.filter((_, j) => j !== i)
        return targets.map(([tx, ty], k) => (
          <line key={`${i}-${k}`} x1={x} y1={y} x2={tx} y2={ty} stroke="#a9c6d8" strokeWidth="0.8" />
        ))
      })}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4.5} fill="#2f6f9f" stroke="#fff" strokeWidth="1.4" />
      ))}
    </svg>
  )
}

export function CityArt() {
  return (
    <svg className="art" viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="cityGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd3ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8fd3ff" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {[40, 120, 200, 280, 360, 440, 520].map((x, i) => (
        <g key={i}>
          <rect
            x={x}
            y={140 - (i % 3) * 26}
            width="54"
            height={200}
            fill="url(#cityGlow)"
            opacity="0.35"
            rx="2"
          />
          {[0, 1, 2, 3].map((r) => (
            <rect
              key={r}
              x={x + 8}
              y={160 - (i % 3) * 26 + r * 22}
              width="38"
              height="4"
              fill="#d8f1ff"
              opacity="0.35"
            />
          ))}
        </g>
      ))}
      <path d="M0 250 Q150 210 300 250 T600 250" stroke="#8fd3ff" strokeWidth="1.5" fill="none" opacity="0.6" />
    </svg>
  )
}

export function GateArt() {
  return (
    <svg className="art" viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="300" cy="170" r="58" fill="none" stroke="#c9b3ee" strokeWidth="1.4" opacity="0.7" />
      <circle cx="300" cy="170" r="88" fill="none" stroke="#c9b3ee" strokeWidth="1" opacity="0.35" strokeDasharray="6 8" />
      <path d="M210 300V170a90 90 0 0 1 180 0v130" fill="none" stroke="#c9b3ee" strokeWidth="2.4" />
      <path d="M150 300V170a150 150 0 0 1 300 0v130" fill="none" stroke="#c9b3ee" strokeWidth="1" opacity="0.4" />
      {[200, 260, 380, 440].map((x) => (
        <line key={x} x1={x} y1="300" x2={x} y2="170" stroke="#c9b3ee" strokeWidth="0.8" opacity="0.35" />
      ))}
    </svg>
  )
}

export function EntityArt() {
  return (
    <svg className="art" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d={`M-20 ${30 + i * 20} Q 150 ${10 + i * 22} 300 ${40 + i * 18} T 620 ${20 + i * 20}`}
          fill="none"
          stroke="#a8e0ff"
          strokeWidth={i % 4 === 0 ? 1.6 : 0.8}
          opacity={0.5 - i * 0.025}
        />
      ))}
    </svg>
  )
}

export function DawnArt() {
  return (
    <svg className="art" viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="300" cy="300" r="150" fill="#ffd9a8" opacity="0.28" />
      <circle cx="300" cy="300" r="96" fill="#ffe9c9" opacity="0.22" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={70 + i * 100} y={210 - i * 6} width="64" height="120" fill="#3b1d10" opacity="0.35" rx="2" />
      ))}
    </svg>
  )
}

export function HeartbeatArt() {
  return (
    <svg className="art" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 160 H180 l18-52 l26 104 l24-74 l20 22 H600"
        fill="none"
        stroke="#ffcf9e"
        strokeWidth="2"
        opacity="0.75"
        strokeDasharray="900"
        strokeDashoffset="900"
        style={{ animation: 'drawLine 2.4s ease forwards' }}
      />
    </svg>
  )
}

export function CodeContract() {
  return (
    <pre className="contract">{`// birth.contract — v1
given   possibility > 0
require faith
         * motion

repeat {
  attempt()
  surrender(fear)
  learn(failure)
  refine()
}

emit birth
while (alive)`}</pre>
  )
}
