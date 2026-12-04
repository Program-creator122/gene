import React from 'react'
import { chapters, meta, readingMinutes, glossary } from '../data/story'
import Layout from '../components/Layout'
import Equation from '../components/Equation'
import { Link } from 'react-router-dom'

const accents = {
  ch1: '#b8892b',
  ch2: '#2f6f9f',
  ch3: '#3f7fa8',
  ch4: '#6b4fa1',
  ch5: '#d97742',
}

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-inner">
          <span className="eyebrow">
            <span className="dot" />
            رواية تفاعلية · {chapters.length} فصول
          </span>
          <h1>{meta.title}</h1>
          <p className="hero-sub">{meta.subtitle}</p>
          <blockquote className="hero-quote">«{meta.hero}»</blockquote>

          <div className="hero-actions">
            <Link className="btn btn-primary" to={`/chapter/${chapters[0].id}`}>
              ابدأ القراءة
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link className="btn btn-ghost" to="/law">
              ما قانون الولادة؟
            </Link>
          </div>

          <div className="hero-meta">
            <span>
              زمن القراءة <strong>~{readingMinutes} دقيقة</strong>
            </span>
            <span>
              الشخصيات <strong>أيمن · الشيخ · حرو</strong>
            </span>
            <span>
              المكان <strong>المنصورة ← مدينة الإمكان</strong>
            </span>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">الفصول</h2>
            <span className="section-note">خمس محطات من الصفر إلى الفجر</span>
          </div>

          <div className="chapter-grid">
            {chapters.map((ch, i) => (
              <Link
                key={ch.id}
                to={`/chapter/${ch.id}`}
                className="chapter-card reveal"
                style={{ '--card-accent': accents[ch.id], animationDelay: `${i * 70}ms` }}
              >
                <span className="chapter-num-big">{i + 1}</span>
                <div className="chapter-card-top">
                  <span>{ch.number}</span>
                  <span>{ch.blocks.length} مقطعًا</span>
                </div>
                <h3>{ch.title}</h3>
                <p>«{ch.epigraph}»</p>
                <div className="chapter-card-foot">
                  <span>اقرأ الفصل</span>
                  <span className="arrow">←</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <h2 className="section-title">قانون الولادة</h2>
            <span className="section-note">ما يظهر في الفصل الرابع</span>
          </div>
          <Equation />
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <h2 className="section-title">من عالم الرواية</h2>
            <span className="section-note">مصطلحات ومفاتيح</span>
          </div>
          <div className="law-grid">
            <div className="panel">
              <h2>مفاهيم</h2>
              <p className="lead">كل مصطلح هنا يحمل معنى داخل النص.</p>
              <dl className="term-list">
                {glossary.slice(0, 4).map((g) => (
                  <div className="term-item" key={g.term}>
                    <dt>{g.term}</dt>
                    <dd>{g.def}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="panel" style={{ background: 'var(--paper-2)' }}>
              <h2>اقتباس</h2>
              <p className="lead">الرسالة الأخيرة لحرو.</p>
              <blockquote
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  lineHeight: 1.85,
                  margin: 0,
                  color: 'var(--ink-2)',
                }}
              >
                ليست أعظم معجزة أن تخلق فكرة جديدة.
                <br />
                أعظم معجزة أن تمنحها فرصة لتولد.
              </blockquote>
              <div style={{ marginTop: 22 }}>
                <Link className="btn btn-ghost" to={`/chapter/${chapters[4].id}`} style={{ padding: '10px 20px' }}>
                  اقرأ الفصل الخامس
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
