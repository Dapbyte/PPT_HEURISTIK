import { IsoBar3D } from '../components/Infographic3D'
import { CROSSVAL_DATA, fmtId } from '../data/deckData'
import { Counter, Reveal } from '../engine/primitives'

export function Slide14CrossVal() {
  const barScale = 4.0

  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Validasi Silang <span className="kw">5 Lipatan</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '480px 1fr',
          gap: 64,
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#A4AAA0', marginBottom: 10 }}>
            Rata-rata Akurasi
          </div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 800,
              color: '#B9EA45',
              lineHeight: 1,
              letterSpacing: '-0.04em',
            }}
          >
            <Counter from={0} to={CROSSVAL_DATA.mean} delayMs={150} durationMs={900} decimals={2} suffix="%" />
          </div>
          <Reveal delay={0.95} y={10}>
            <div style={{ fontSize: 26, fontWeight: 600, color: '#F5F7F0', marginTop: 18 }}>
              Rentang 86,65% – 90,38%
            </div>
          </Reveal>

          <Reveal delay={1.25} y={14}>
            <p
              style={{
                marginTop: 40,
                paddingTop: 24,
                borderTop: '2px solid rgba(185, 234, 69, 0.35)',
                fontSize: 26,
                fontWeight: 600,
                color: '#A4AAA0',
                lineHeight: 1.4,
              }}
            >
              {CROSSVAL_DATA.caveat}
            </p>
          </Reveal>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: '0 20px 24px',
            borderBottom: '2px solid rgba(245, 247, 240, 0.16)',
          }}
        >
          {CROSSVAL_DATA.folds.map((val, idx) => (
            <IsoBar3D
              key={idx}
              heightPx={Math.round(val * barScale)}
              maxHeightPx={380}
              value={Number(val.toFixed(1))}
              label={`Fold ${idx + 1}`}
              sublabel={`${fmtId(val, 2)}%`}
              lime={val >= CROSSVAL_DATA.mean}
              delay={0.2 + idx * 0.14}
              width={118}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
