import { ASSETS } from '../assets'
import { GRADCAM_DATA } from '../data/deckData'
import { Reveal } from '../engine/primitives'

export function Slide17GradCam() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Grad-CAM: Aktivasi Sering di <span className="kw">Luar Lesi</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 36,
          alignItems: 'center',
        }}
      >
        {GRADCAM_DATA.examples.map((ex, idx) => (
          <Reveal key={ex.orig} delay={0.12 + idx * 0.22} y={18}>
            <div
              style={{
                padding: '24px 26px',
                borderRadius: 24,
                background: '#17181A',
                border: ex.onLesion
                  ? '2px solid rgba(185, 234, 69, 0.58)'
                  : '1px solid rgba(245, 247, 240, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <img
                  src={ASSETS[ex.orig]}
                  alt={`Citra asli ${ex.cls}`}
                  style={{
                    width: '100%',
                    height: 240,
                    objectFit: 'cover',
                    borderRadius: 14,
                    display: 'block',
                  }}
                />
                <img
                  src={ASSETS[ex.heat]}
                  alt={`Heatmap Grad-CAM ${ex.cls}`}
                  style={{
                    width: '100%',
                    height: 240,
                    objectFit: 'cover',
                    borderRadius: 14,
                    display: 'block',
                  }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: ex.onLesion ? '#B9EA45' : '#F5F7F0',
                  }}
                >
                  {ex.cls}
                </span>
                <span
                  style={{
                    fontSize: 24,
                    fontWeight: 600,
                    color: ex.onLesion ? '#B9EA45' : '#A4AAA0',
                  }}
                >
                  {ex.note}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
