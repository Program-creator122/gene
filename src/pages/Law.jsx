import React from 'react'
import { Link } from 'react-router-dom'
import { birthCycle, glossary, meta, chapters } from '../data/story'
import Layout from '../components/Layout'
import Equation from '../components/Equation'
import CycleWheel from '../components/CycleWheel'

export default function Law() {
  return (
    <Layout>
      <div className="wrap">
        <section className="section" style={{ paddingBottom: 30 }}>
          <span className="eyebrow" style={{ marginBottom: 18 }}>
            <span className="dot" />
            الفصل الرابع · البوابة
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 7vw, 3.6rem)',
              margin: '0 0 14px',
              lineHeight: 1.15,
            }}
          >
            قانون الولادة
          </h1>
          <p style={{ color: 'var(--muted)', maxWidth: '58ch', fontSize: '1.02rem' }}>
            سبع كلمات مضيئة على عجلة تدور حول مركز من الضوء. ليست الولادة لحظة، بل عملية تمرّ بها كل فكرة قبل أن تصبح واقعًا.
          </p>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <Equation />
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <h2 className="section-title">العجلة</h2>
            <span className="section-note">الرؤية ← الولادة</span>
          </div>
          <CycleWheel />

          <div className="chapter-grid" style={{ marginTop: 26 }}>
            {birthCycle.map((step, i) => (
              <div
                className="chapter-card"
                key={step.id}
                style={{ '--card-accent': 'var(--violet)', cursor: 'default', paddingBottom: 24 }}
              >
                <div className="chapter-card-top">
                  <span>مرحلة {i + 1}</span>
                  <span>{i === birthCycle.length - 1 ? 'النتيجة' : '←'}</span>
                </div>
                <h3 style={{ marginBottom: 6 }}>{step.label}</h3>
                <p style={{ marginBottom: 0 }}>{step.hint}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="law-grid">
            <div className="panel">
              <h2>معجم الرواية</h2>
              <p className="lead">خمسة مصطلحات تُعرّف عالم {meta.title}.</p>
              <dl className="term-list">
                {glossary.map((g) => (
                  <div className="term-item" key={g.term}>
                    <dt>{g.term}</dt>
                    <dd>{g.def}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="panel" style={{ background: 'var(--ink)', color: '#f4efe4', borderColor: 'var(--ink)' }}>
              <h2 style={{ color: 'var(--gold-soft)' }}>ثلاث جمل تختصر الرواية</h2>
              <p className="lead" style={{ color: 'rgba(244,239,228,.6)' }}>
                كما قالها الشيخ وحرو في مدينة الإمكان.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  'كل مشروع يتردد قبل أن يبدأ.',
                  'الحركة هي التي تكسر الجمود.',
                  'أفكار كثيرة لم تمت، لكنها لم تولد.',
                ].map((line) => (
                  <li
                    key={line}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.3rem',
                      lineHeight: 1.8,
                      padding: '16px 0',
                      borderBottom: '1px solid rgba(244,239,228,.14)',
                    }}
                  >
                    {line}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 26 }}>
                <Link className="btn btn-primary" to={`/chapter/${chapters[3].id}`} style={{ background: 'var(--gold)', color: '#14161c' }}>
                  اقرأ الفصل الرابع
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
