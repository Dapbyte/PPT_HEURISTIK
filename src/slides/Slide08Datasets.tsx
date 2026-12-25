import { Donut3D } from '../components/Infographic3D'
import { DATASETS_DATA, fmtId } from '../data/deckData'
import { Counter, Morph, Reveal } from '../engine/primitives'

export function Slide08Datasets() {
  const { isic, ham } = DATASETS_DATA
  const isicMalignantPct = (isic.malignant / isic.total) * 100
  const isicBenignPct = 100 - isicMalignantPct
  const hamMalignantPct = (ham.malignant / ham.total) * 100
  const hamBenignPct = 100 - hamMalignantPct

  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Dua <span className="kw">Dataset</span>: ISIC 2018 dan HAM10000
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}
      >
        {/* Left: ISIC 2018 Twin 3D Donut */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: 36, fontWeight: 800, color: '#F5F7F0', marginBottom: 22 }}>
            ISIC 2018 · Latih &amp; Uji
          </div>
          <Donut3D percentage={isicMalignantPct} size={460} delay={0.12}>
            <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1, color: '#F5F7F0' }}>
              <Morph layoutId="metric-3297" managedByLayer={true}>
                <Counter from={0} to={isic.total} delayMs={120} durationMs={900} decimals={0} />
              </Morph>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#A4AAA0', marginTop: 12 }}>
              citra dermoskopi
            </div>
          </Donut3D>
          <Reveal delay={0.92} y={14}>
            <div style={{ display: 'flex', gap: 64, marginTop: 32 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 44, fontWeight: 800, color: '#F5F7F0' }}>
                  {isic.benign.toLocaleString('id-ID')}
                </div>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#A4AAA0', marginTop: 4 }}>
                  Jinak · {fmtId(isicBenignPct, 1)}%
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 44, fontWeight: 800, color: '#B9EA45' }}>
                  {isic.malignant.toLocaleString('id-ID')}
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#B9EA45', marginTop: 4 }}>
                  Ganas · {fmtId(isicMalignantPct, 1)}%
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: HAM10000 Twin 3D Donut (clean Jinak vs Ganas) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: 36, fontWeight: 800, color: '#F5F7F0', marginBottom: 22 }}>
            HAM10000 · Holdout Uji
          </div>
          <Donut3D percentage={hamMalignantPct} size={460} delay={0.32}>
            <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1, color: '#F5F7F0' }}>
              <Counter from={0} to={ham.total} delayMs={320} durationMs={900} decimals={0} />
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#A4AAA0', marginTop: 12 }}>
              7 kelas → 2 kelas
            </div>
          </Donut3D>
          <Reveal delay={1.08} y={14}>
            <div style={{ display: 'flex', gap: 64, marginTop: 32 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 44, fontWeight: 800, color: '#F5F7F0' }}>
                  {ham.benign.toLocaleString('id-ID')}
                </div>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#A4AAA0', marginTop: 4 }}>
                  Jinak · {fmtId(hamBenignPct, 1)}%
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 44, fontWeight: 800, color: '#B9EA45' }}>
                  {ham.malignant.toLocaleString('id-ID')}
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#B9EA45', marginTop: 4 }}>
                  Ganas · {fmtId(hamMalignantPct, 1)}%
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
