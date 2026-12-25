import { ArrowRight } from 'lucide-react'
import { TRAINING_DATA, fmtId } from '../data/deckData'
import { BeforeAfter, Counter, Reveal } from '../engine/primitives'

export function Slide11Training() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Pelatihan Kepala Xception <span className="kw">5 Epoch</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 54,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>
          {[
            { label: 'Akurasi Latih', pair: TRAINING_DATA.trainAcc, lime: false, delay: 0.45 },
            { label: 'Akurasi Validasi', pair: TRAINING_DATA.valAcc, lime: true, delay: 0.72 },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: '44px 48px',
                borderRadius: 26,
                background: '#17181A',
                border: item.lime
                  ? '2px solid rgba(185, 234, 69, 0.45)'
                  : '1px solid rgba(245, 247, 240, 0.12)',
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 700, color: '#A4AAA0', marginBottom: 28 }}>
                {item.label}
              </div>

              <BeforeAfter
                showAfter={true}
                delay={item.delay}
                before={
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
                    <span style={{ fontSize: 88, fontWeight: 800, color: '#F5F7F0' }}>
                      {fmtId(item.pair[0], 2)}%
                    </span>
                    <span style={{ fontSize: 26, fontWeight: 700, color: '#A4AAA0' }}>Epoch 1</span>
                  </div>
                }
                after={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                    <span style={{ fontSize: 42, fontWeight: 700, color: '#A4AAA0' }}>
                      {fmtId(item.pair[0], 2)}%
                    </span>
                    <ArrowRight size={38} color="#B9EA45" strokeWidth={2.8} />
                    <span
                      style={{
                        fontSize: 88,
                        fontWeight: 800,
                        color: item.lime ? '#B9EA45' : '#F5F7F0',
                        lineHeight: 1,
                      }}
                    >
                      <Counter
                        from={item.pair[0]}
                        to={item.pair[1]}
                        delayMs={Math.round(item.delay * 1000)}
                        durationMs={700}
                        decimals={2}
                        suffix="%"
                      />
                    </span>
                  </div>
                }
              />
            </div>
          ))}
        </div>

        <Reveal delay={1.25} y={14}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 64,
              paddingTop: 28,
              borderTop: '1px solid rgba(245, 247, 240, 0.14)',
            }}
          >
            {[
              { label: 'Loss Latih', pair: TRAINING_DATA.trainLoss },
              { label: 'Loss Validasi', pair: TRAINING_DATA.valLoss },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '0 24px',
                }}
              >
                <span style={{ fontSize: 30, fontWeight: 700, color: '#A4AAA0' }}>{row.label}</span>
                <span style={{ fontSize: 40, fontWeight: 800, color: '#F5F7F0' }}>
                  {fmtId(row.pair[0], 4)}{' '}
                  <span style={{ color: '#B9EA45', margin: '0 10px' }}>→</span>{' '}
                  {fmtId(row.pair[1], 4)}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
