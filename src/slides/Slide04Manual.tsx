import { Clock, EyeOff, Stethoscope } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { MANUAL_DATA } from '../data/deckData'
import { AccordionStep, Emphasis, Reveal } from '../engine/primitives'

const BARRIER_ICONS = [EyeOff, Clock, Stethoscope]

export function Slide04Manual() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Pemeriksaan Manual <span className="kw">Tak Cukup</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '640px 1fr',
          gap: 80,
          alignItems: 'center',
        }}
      >
        <div>
          <Emphasis delay={0.15} mode="pulse">
            <div
              style={{
                fontSize: 120,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-0.04em',
                color: '#B9EA45',
                marginBottom: 24,
              }}
            >
              {MANUAL_DATA.stat}
            </div>
          </Emphasis>
          <Reveal delay={0.18} y={12}>
            <p style={{ fontSize: 30, fontWeight: 600, color: '#F5F7F0', lineHeight: 1.42 }}>
              {MANUAL_DATA.statDesc}
            </p>
          </Reveal>

          <Reveal delay={1.25} y={14}>
            <p
              style={{
                marginTop: 44,
                paddingTop: 28,
                borderTop: '2px solid rgba(185, 234, 69, 0.38)',
                fontSize: 28,
                fontWeight: 700,
                color: '#B9EA45',
                lineHeight: 1.4,
              }}
            >
              {MANUAL_DATA.takeaway}
            </p>
          </Reveal>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {MANUAL_DATA.barriers.map((b, idx) => {
            const Icon = BARRIER_ICONS[idx]
            const delay = 0.25 + idx * 0.28
            return (
              <Reveal key={b.title} delay={delay} x={20} y={0}>
                <div
                  style={{
                    padding: '26px 32px',
                    borderRadius: 22,
                    background: '#17181A',
                    border: '1.5px solid rgba(185, 234, 69, 0.38)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                    <HexBadge size={76} lime={true} active={false} idSuffix={`man-${idx}`}>
                      <Icon size={30} strokeWidth={2.2} />
                    </HexBadge>
                    <div style={{ fontSize: 36, fontWeight: 800, color: '#F5F7F0' }}>{b.title}</div>
                  </div>
                  <AccordionStep open={true} delay={delay + 0.14}>
                    <p
                      style={{
                        fontSize: 26,
                        fontWeight: 500,
                        color: '#A4AAA0',
                        lineHeight: 1.4,
                        marginTop: 18,
                        paddingLeft: 100,
                      }}
                    >
                      {b.detail}
                    </p>
                  </AccordionStep>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  )
}
