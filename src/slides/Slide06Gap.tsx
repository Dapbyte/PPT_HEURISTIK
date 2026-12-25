import { Check, Minus } from 'lucide-react'
import { GAP_DATA } from '../data/deckData'
import { Reveal } from '../engine/primitives'

export function Slide06Gap() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Celah <span className="kw">Penelitian</span> Terdahulu
        </h1>
      </header>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr 1fr 1fr 1fr',
            alignItems: 'center',
            padding: '0 28px 22px',
            borderBottom: '2px solid rgba(245, 247, 240, 0.16)',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, color: '#A4AAA0' }}>Penelitian</div>
          {GAP_DATA.columns.map((col) => (
            <div
              key={col}
              style={{ fontSize: 26, fontWeight: 800, color: '#F5F7F0', textAlign: 'center' }}
            >
              {col}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
          {GAP_DATA.studies.map((row, idx) => (
            <Reveal
              key={row.name}
              delay={row.isOurs ? 0.95 : 0.1 + idx * 0.12}
              y={14}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.3fr 1fr 1fr 1fr',
                  alignItems: 'center',
                  padding: '22px 28px',
                  borderRadius: 16,
                  background: row.isOurs ? '#B9EA45' : '#17181A',
                  color: row.isOurs ? '#0B0B0C' : '#F5F7F0',
                  boxShadow: row.isOurs ? '0 14px 32px rgba(185, 234, 69, 0.24)' : 'none',
                }}
              >
                <div style={{ fontSize: 30, fontWeight: 800 }}>{row.name}</div>
                {row.flags.map((ok, fi) => (
                  <div key={fi} style={{ display: 'flex', justifyContent: 'center' }}>
                    {ok ? (
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 999,
                          background: row.isOurs ? '#0B0B0C' : 'rgba(185, 234, 69, 0.18)',
                          color: '#B9EA45',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Check size={26} strokeWidth={3} />
                      </div>
                    ) : (
                      <Minus size={28} color="#A4AAA0" strokeWidth={2.5} />
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
