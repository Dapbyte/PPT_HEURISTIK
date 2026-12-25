import { XCEPTION_DATA } from '../data/deckData'
import { Morph, Reveal } from '../engine/primitives'

export function Slide10Xception() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Ekstraksi <span className="kw">1.024 Fitur</span> dengan Xception
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingTop: 28,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 28,
          }}
        >
          {XCEPTION_DATA.flow.map((blk, idx) => {
            const isHead = idx >= 3
            const height = 340 - idx * 34
            return (
              <Reveal
                key={blk.name}
                delay={0.1 + idx * 0.16}
                x={-16}
                y={0}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 240,
                    height,
                    borderRadius: 24,
                    background: isHead
                      ? 'linear-gradient(160deg, #CCF564, #96CE28)'
                      : 'linear-gradient(160deg, #25282D, #15171A)',
                    color: isHead ? '#0B0B0C' : '#F5F7F0',
                    border: isHead
                      ? '2px solid #E8FFA8'
                      : '1.5px solid rgba(245, 247, 240, 0.14)',
                    boxShadow: isHead
                      ? '14px 18px 0 #5C8310, 0 28px 44px rgba(0,0,0,0.65)'
                      : '14px 18px 0 #0D0E10, 0 24px 40px rgba(0,0,0,0.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 20,
                  }}
                >
                  <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.15 }}>{blk.name}</div>
                  <div
                    style={{
                      fontSize: idx === 4 ? 44 : 24,
                      fontWeight: 800,
                      marginTop: 14,
                      color: isHead ? '#0B0B0C' : '#A4AAA0',
                    }}
                  >
                    {idx === 4 ? <Morph layoutId="metric-1024" managedByLayer={true}>1.024</Morph> : blk.detail}
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 32,
                    fontSize: 24,
                    fontWeight: 700,
                    color: isHead ? '#B9EA45' : '#A4AAA0',
                  }}
                >
                  {isHead ? 'Kepala dilatih' : 'Backbone beku'}
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={1.08} y={14}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-around',
              paddingTop: 28,
              borderTop: '1px solid rgba(245, 247, 240, 0.14)',
            }}
          >
            {XCEPTION_DATA.stats.map((st) => (
              <div key={st.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 58, fontWeight: 800, color: '#B9EA45', lineHeight: 1 }}>
                  {st.value}
                </div>
                <div style={{ fontSize: 26, fontWeight: 600, color: '#A4AAA0', marginTop: 8 }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
