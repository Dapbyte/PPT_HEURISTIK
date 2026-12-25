import { AlertTriangle } from 'lucide-react'
import { Donut3D, HexBadge, IsoBar3D } from '../components/Infographic3D'
import { ISIC_DATA } from '../data/deckData'
import { Counter, Morph, Reveal, Spotlight } from '../engine/primitives'

export function Slide15Isic() {
  const barScale = 360 / 317

  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Akurasi <span className="kw">86,52%</span> pada Uji ISIC 2018
        </h1>
      </header>

      <div
        style={{
          position: 'relative',
          flex: 1,
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: '580px 1fr',
          gap: 72,
          alignItems: 'center',
        }}
      >
        {/* Left: 3D Donut fills while 86,52% climbs */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Donut3D percentage={ISIC_DATA.accuracy} size={500} delay={0.1}>
            <div
              style={{
                fontSize: 92,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-0.04em',
                color: '#F5F7F0',
              }}
            >
              <Morph layoutId="metric-8652" managedByLayer={true}>
                <Counter from={0} to={ISIC_DATA.accuracy} delayMs={100} durationMs={900} decimals={2} suffix="%" />
              </Morph>
            </div>
            <Reveal delay={0.7} y={10}>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#B9EA45', marginTop: 14 }}>
                {ISIC_DATA.correct} dari {ISIC_DATA.total} benar
              </div>
            </Reveal>
          </Donut3D>
        </div>

        {/* Right: 4 Proportional 3D Isometric Bars grow sequentially, lime spotlight fires last */}
        <div
          style={{
            position: 'relative',
            height: 740,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            paddingBottom: 34,
          }}
        >
          <Reveal
            delay={1.38}
            y={12}
            className="callout-surface focus"
            style={{
              position: 'absolute',
              right: 24,
              top: 72,
              padding: '22px 30px',
              zIndex: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <HexBadge size={62} lime={true} active={true} idSuffix="warn-fn">
              <AlertTriangle size={26} strokeWidth={2.4} />
            </HexBadge>
            <div style={{ fontSize: 32, fontWeight: 800, color: '#B9EA45' }}>
              {ISIC_DATA.fnWarning}
            </div>
          </Reveal>

          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              padding: '0 22px 24px',
              borderBottom: '2px solid rgba(245, 247, 240, 0.16)',
            }}
          >
            {ISIC_DATA.matrix.map((cell, idx) => (
              <IsoBar3D
                key={cell.code}
                heightPx={Math.round(cell.count * barScale)}
                maxHeightPx={380}
                value={cell.count}
                label={cell.cls}
                sublabel={cell.caption}
                lime={cell.isLime}
                delay={0.3 + idx * 0.18}
              />
            ))}
          </div>

          <Spotlight active={true} delay={1.28} x={548} y={338} w={524} h={382} radius={28} />
        </div>
      </div>
    </div>
  )
}
