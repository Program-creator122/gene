import React from 'react'
import PulseZeroOne from './PulseZeroOne'
import Equation from './Equation'
import CityMap from './CityMap'
import CycleWheel from './CycleWheel'
import {
  HaroArt,
  FofoArt,
  WebArt,
  CityArt,
  GateArt,
  EntityArt,
  DawnArt,
  HeartbeatArt,
  CodeContract,
} from './Art'

const SCENE_LABEL = {
  code: 'manuscript · code',
  city: 'city of possibility',
  entity: 'haro · stream',
  gate: 'gate · law',
  dawn: 'dawn',
  heartbeat: 'first pulse',
}

const SCENE_ART = {
  city: CityArt,
  gate: GateArt,
  entity: EntityArt,
  dawn: DawnArt,
  heartbeat: HeartbeatArt,
}

const GALLERY_ART = { car: HaroArt, formula: FofoArt, web: WebArt }

export default function Block({ block }) {
  switch (block.type) {
    case 'narration':
      return <p className="block-narration block">{block.text}</p>

    case 'dialogue':
      return (
        <div className={`block-dialogue block ${block.emphasis ? 'is-emphasis' : ''}`}>
          <span className="who">{block.who}</span>
          <span className="line">{block.text}</span>
        </div>
      )

    case 'quote':
      return (
        <blockquote
          className={`block-quote ${block.variant ? `is-${block.variant}` : ''} ${block.large ? 'is-large' : ''}`}
        >
          {block.text}
        </blockquote>
      )

    case 'divider':
      return (
        <div className="divider" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18">
            <circle cx="9" cy="9" r="3" fill="currentColor" />
            <circle cx="9" cy="9" r="7.4" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 3" />
          </svg>
        </div>
      )

    case 'scene': {
      const Art = SCENE_ART[block.variant]
      return (
        <figure className={`scene scene-${block.variant} block`}>
          {Art && <Art />}
          {block.variant === 'code' && <CodeContract />}
          <span className="scene-badge">{SCENE_LABEL[block.variant] || 'scene'}</span>
          <p>{block.text}</p>
        </figure>
      )
    }

    case 'gallery':
      return (
        <div className="gallery block">
          {block.items.map((item) => {
            const Art = GALLERY_ART[item.icon]
            return (
              <div className="gallery-card" key={item.id}>
                <div className="gallery-art">{Art && <Art />}</div>
                <div className="gallery-name">{item.name}</div>
                <p className="gallery-caption">{item.caption}</p>
              </div>
            )
          })}
        </div>
      )

    case 'pulse':
      return <PulseZeroOne />

    case 'cityMap':
      return <CityMap items={block.items} />

    case 'equation':
      return <Equation />

    case 'cycle':
      return <CycleWheel />

    case 'limbo':
      return (
        <div className="limbo block">
          <div className="limbo-items">
            {block.items.map((t) => (
              <span className="limbo-chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          <p className="limbo-caption">{block.caption}</p>
        </div>
      )

    default:
      return <p className="block-narration block">{block.text || ''}</p>
  }
}
