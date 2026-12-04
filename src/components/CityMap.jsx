import React from 'react'

// مخطّط مدينة الإمكان: مركز الذاكرة / مركز الحركة / ساحة الميلاد
export default function CityMap({ items }) {
  return (
    <div className="city-map">
      <svg className="city-map-svg" viewBox="0 0 640 250" role="img" aria-label="مدينة الإمكان">
        <defs>
          <linearGradient id="centerFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2f6f9f" />
            <stop offset="100%" stopColor="#3f8ab5" />
          </linearGradient>
        </defs>

        {/* bridges */}
        <path d="M120 62 C 210 90, 250 120, 320 125" fill="none" stroke="#c7d9e5" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M520 62 C 430 90, 390 120, 320 125" fill="none" stroke="#c7d9e5" strokeWidth="2" strokeDasharray="5 5" />

        {/* memory tower */}
        <g>
          <rect x="66" y="26" width="108" height="48" rx="10" fill="#fff" stroke="#d8e7f2" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="80" y={40 + i * 10} width={72 - i * 14} height="4" rx="2" fill="#9dc3dd" />
          ))}
          <text x="120" y="18" textAnchor="middle" fontSize="12" fontWeight="600" fill="#2f6f9f">
            {items[0].label}
          </text>
        </g>

        {/* motion tower */}
        <g>
          <rect x="466" y="26" width="108" height="48" rx="10" fill="#fff" stroke="#f3e5c4" />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M480 ${40 + i * 11} l6 -5 l6 5`}
              stroke="#d3ab5e"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          <text x="520" y="18" textAnchor="middle" fontSize="12" fontWeight="600" fill="#b8892b">
            {items[1].label}
          </text>
        </g>

        {/* birth square */}
        <g>
          <circle cx="320" cy="112" r="30" fill="url(#centerFill)" />
          <circle cx="320" cy="112" r="44" fill="none" stroke="#c7d9e5" strokeWidth="1" strokeDasharray="2 5" />
          <text x="320" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
            ساحة
          </text>
          <text x="320" y="129" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,.85)">
            الميلاد
          </text>
          <text x="320" y="80" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2b3a4a">
            {items[2].label}
          </text>
        </g>

        {/* ground line */}
        <path d="M20 200 H620" stroke="#e4dccb" strokeWidth="1.4" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={50 + i * 72} y={168 - (i % 3) * 14} width="42" height={32 + (i % 3) * 14} rx="3" fill="#f0eadb" />
        ))}
        <text x="320" y="228" textAnchor="middle" fontSize="11" fill="#9ca3af">
          جسور ضوئية تربط الذاكرة بالحركة
        </text>
      </svg>
    </div>
  )
}
