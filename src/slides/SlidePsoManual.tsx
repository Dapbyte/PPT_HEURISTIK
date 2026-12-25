import { ArrowDown } from 'lucide-react'
import { PSO_MANUAL_DATA } from '../data/deckData'
import { ChartBuild, Reveal } from '../engine/primitives'

export function SlidePsoManual() {
  const { bits, initialX2, gbest, velocity, sigmoid, randVals, nextX2 } = PSO_MANUAL_DATA

  return (
    <div className="slide-canvas">
      <header className="slide-header" style={{ marginBottom: 24 }}>
        <h1 className="slide-title">
          Contoh Perhitungan <span className="kw">Manual PSO</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingTop: 8,
        }}
      >
        {/* Row 1: Initial Particle x2 vs gbest */}
        <Reveal delay={0.1} y={14}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '380px repeat(5, 1fr)',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <div>
              <div style={{ fontSize: 30, fontWeight: 800, color: '#F5F7F0' }}>Posisi Awal x₂</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: '#A4AAA0', marginTop: 4 }}>
                Target gbest: [1, 0, 1, 1, 0]
              </div>
            </div>
            {bits.map((b, i) => (
              <div key={b} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#A4AAA0', marginBottom: 10 }}>
                  {b}
                </div>
                <div
                  style={{
                    height: 82,
                    borderRadius: 16,
                    background: initialX2[i] === 1 ? '#2A2E34' : '#141517',
                    border: '1.5px solid rgba(245, 247, 240, 0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 40,
                    fontWeight: 800,
                    color: initialX2[i] === 1 ? '#F5F7F0' : '#A4AAA0',
                  }}
                >
                  {initialX2[i]}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Row 2: Updated Velocity (w = 0,944) */}
        <Reveal delay={0.45} y={14}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '380px repeat(5, 1fr)',
              alignItems: 'center',
              gap: 24,
              paddingTop: 18,
              borderTop: '1px solid rgba(245, 247, 240, 0.1)',
            }}
          >
            <div>
              <div style={{ fontSize: 30, fontWeight: 800, color: '#F5F7F0' }}>Kecepatan Baru v₂</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: '#B9EA45', marginTop: 4 }}>
                Inersia w = 0,944
              </div>
            </div>
            {velocity.map((v, i) => (
              <div
                key={i}
                style={{
                  textAlign: 'center',
                  fontSize: 34,
                  fontWeight: 800,
                  color: v >= 0 ? '#B9EA45' : '#A4AAA0',
                }}
              >
                {v >= 0 ? `+${v.toFixed(2).replace('.', ',')}` : v.toFixed(2).replace('.', ',')}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Row 3: Sigmoid probability vs random threshold */}
        <Reveal delay={0.82} y={14}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '380px repeat(5, 1fr)',
              alignItems: 'center',
              gap: 24,
              paddingTop: 18,
              borderTop: '1px solid rgba(245, 247, 240, 0.1)',
            }}
          >
            <div>
              <div style={{ fontSize: 30, fontWeight: 800, color: '#F5F7F0' }}>Sigmoid S(v₂)</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: '#A4AAA0', marginTop: 4 }}>
                Bandingkan dengan acak r
              </div>
            </div>
            {sigmoid.map((s, i) => {
              const active = randVals[i] < s
              return (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, fontWeight: 700 }}>
                    <span style={{ color: active ? '#B9EA45' : '#F5F7F0' }}>
                      {s.toFixed(2).replace('.', ',')}
                    </span>
                    <span style={{ color: '#A4AAA0' }}>
                      r {randVals[i].toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 16,
                      borderRadius: 999,
                      background: 'rgba(245, 247, 240, 0.08)',
                      overflow: 'hidden',
                    }}
                  >
                    <ChartBuild
                      delay={0.9 + i * 0.08}
                      duration={0.65}
                      origin="left"
                      style={{
                        width: `${Math.round(s * 100)}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: active ? '#B9EA45' : '#525760',
                      }}
                    >
                      <div />
                    </ChartBuild>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* Row 4: New Binary Position x2' matching gbest */}
        <Reveal delay={1.25} y={14}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '380px repeat(5, 1fr)',
              alignItems: 'center',
              gap: 24,
              paddingTop: 18,
              borderTop: '2px solid rgba(185, 234, 69, 0.35)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 30, fontWeight: 800, color: '#B9EA45' }}>
                <ArrowDown size={28} strokeWidth={2.8} />
                Posisi Baru x₂¹
              </div>
              <div style={{ fontSize: 24, fontWeight: 600, color: '#F5F7F0', marginTop: 4 }}>
                Bergerak menuju gbest
              </div>
            </div>
            {nextX2.map((bit, i) => (
              <div
                key={i}
                style={{
                  height: 86,
                  borderRadius: 16,
                  background: bit === 1 ? '#B9EA45' : '#17181A',
                  border:
                    bit === gbest[i]
                      ? '2px solid rgba(185, 234, 69, 0.5)'
                      : '1px solid rgba(245, 247, 240, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 44,
                  fontWeight: 800,
                  color: bit === 1 ? '#0B0B0C' : '#A4AAA0',
                }}
              >
                {bit}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
