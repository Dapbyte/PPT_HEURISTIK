import { ArrowRight, HelpCircle, Target } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { QUESTIONS_DATA } from '../data/deckData'
import { Reveal } from '../engine/primitives'

export function Slide05Questions() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Rumusan Masalah dan <span className="kw">Tujuan</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 52,
        }}
      >
        {QUESTIONS_DATA.pairs.map((pair, idx) => {
          // Reading order: Pair 1 (Q1 -> Arrow1 -> G1), then Pair 2 (Q2 -> Arrow2 -> G2)
          const base = idx === 0 ? 0.1 : 0.92
          return (
            <div
              key={pair.question}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 80px 1.08fr',
                alignItems: 'center',
                gap: 28,
              }}
            >
              {/* Question */}
              <Reveal delay={base} x={-18} y={0}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                  <HexBadge size={96} lime={false} idSuffix={`q-${idx}`}>
                    <HelpCircle size={38} strokeWidth={2.2} />
                  </HexBadge>
                  <div style={{ fontSize: 34, fontWeight: 700, color: '#F5F7F0', lineHeight: 1.32 }}>
                    {pair.question}
                  </div>
                </div>
              </Reveal>

              {/* Connecting arrow */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Reveal delay={base + 0.28} x={-12} y={0}>
                  <ArrowRight size={44} color="#B9EA45" strokeWidth={2.8} />
                </Reveal>
              </div>

              {/* Goal card: auto height, generous padding, zero overflow clipping */}
              <Reveal delay={base + 0.44} x={18} y={0}>
                <div
                  className="callout-surface focus"
                  style={{
                    padding: '32px 36px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 26,
                  }}
                >
                  <div style={{ flexShrink: 0 }}>
                    <HexBadge size={84} lime={true} active={true} idSuffix={`g-${idx}`}>
                      <Target size={32} strokeWidth={2.3} />
                    </HexBadge>
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: '#B9EA45', lineHeight: 1.32 }}>
                    {pair.goal}
                  </div>
                </div>
              </Reveal>
            </div>
          )
        })}
      </div>
    </div>
  )
}
