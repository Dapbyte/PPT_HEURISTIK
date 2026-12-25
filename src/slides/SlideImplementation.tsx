import { Code2, Cpu, Server } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { IMPLEMENTATION_DATA } from '../data/deckData'
import { Reveal } from '../engine/primitives'

const ENV_ICONS = [Server, Code2, Cpu]

export function SlideImplementation() {
  const { environment, config } = IMPLEMENTATION_DATA

  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          <span className="kw">Implementasi</span> dan Lingkungan Program
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '680px 1fr',
          gap: 92,
          alignItems: 'center',
        }}
      >
        {/* Left: 3 Environment anchors with 3D Hexagons (no card boxes) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 46 }}>
          {environment.map((item, idx) => {
            const Icon = ENV_ICONS[idx]
            return (
              <Reveal key={item.title} delay={0.12 + idx * 0.22} x={-18} y={0}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                  <HexBadge size={102} lime={idx === 0} idSuffix={`impl-${idx}`}>
                    <Icon size={38} strokeWidth={2.2} />
                  </HexBadge>
                  <div>
                    <div style={{ fontSize: 36, fontWeight: 800, color: '#F5F7F0', lineHeight: 1.15 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 600, color: '#A4AAA0', marginTop: 6 }}>
                      {item.detail}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Right: Clean typographic configuration list (no card boxes, hairline dividers) */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {config.map((row, idx) => (
            <Reveal key={row.label} delay={0.34 + idx * 0.18} x={18} y={0}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 28,
                  padding: '32px 0',
                  borderBottom:
                    idx < config.length - 1 ? '1px solid rgba(245, 247, 240, 0.14)' : 'none',
                }}
              >
                <span style={{ fontSize: 28, fontWeight: 700, color: '#A4AAA0', flexShrink: 0 }}>
                  {row.label}
                </span>
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: row.accent ? '#B9EA45' : '#F5F7F0',
                    textAlign: 'right',
                  }}
                >
                  {row.value}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
