import React from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { chapters } from '../data/story'
import Layout from '../components/Layout'
import Block from '../components/Block'

export default function Chapter() {
  const { id } = useParams()
  const index = chapters.findIndex((c) => c.id === id)

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [id])

  if (index === -1) return <Navigate to="/" replace />

  const chapter = chapters[index]
  const prev = chapters[index - 1]
  const next = chapters[index + 1]

  return (
    <Layout>
      <article className="reader" data-accent={chapter.accent}>
        <header className="chapter-head">
          <div className="chapter-kicker">
            {chapter.number} · فصل {index + 1} من {chapters.length}
          </div>
          <h1>{chapter.title}</h1>
          <p className="chapter-epigraph">«{chapter.epigraph}»</p>
        </header>

        <div>
          {chapter.blocks.map((block, i) => (
            <Block key={i} block={block} index={i} />
          ))}
        </div>

        <nav className="pager">
          {prev ? (
            <Link className="pager-link" to={`/chapter/${prev.id}`}>
              <div className="label">→ السابق</div>
              <div className="name">{prev.title}</div>
            </Link>
          ) : (
            <span className="pager-link disabled">
              <div className="label">→ السابق</div>
              <div className="name">البداية</div>
            </span>
          )}
          {next ? (
            <Link className="pager-link next" to={`/chapter/${next.id}`}>
              <div className="label">التالي ←</div>
              <div className="name">{next.title}</div>
            </Link>
          ) : (
            <Link className="pager-link next" to="/law">
              <div className="label">في النهاية ←</div>
              <div className="name">قانون الولادة</div>
            </Link>
          )}
        </nav>
      </article>
    </Layout>
  )
}
