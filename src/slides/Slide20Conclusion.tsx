import { CheckCircle2, Eye, Stethoscope } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { CONCLUSION_DATA } from '../data/deckData'
import { Emphasis, Reveal } from '../engine/primitives'

const ANS_ICONS = [CheckCircle2, Eye]

export function Slide20Conclusion() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Kesimpulan: Tepat sebagai <span className="kw">Alat Bantu Dokter</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 44,
        }}
      >
        {CONCLUSION_DATA.answers.map((ans, idx) => {
          const Icon = ANS_ICONS[idx]
          return (
            <Reveal key={ans.label} delay={0.16 + idx * 0.36} y={16}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                <HexBadge size={104} lime={idx === 0} idSuffix={`conc-${idx}`}>
                  <Icon size={40} strokeWidth={2.2} />
                </HexBadge>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#B9EA45', marginBottom: 6 }}>
                    {ans.label}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: '#F5F7F0', lineHeight: 1.35 }}>
                    {ans.text}
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}

        <Reveal delay={1.0} y={18}>
          <Emphasis delay={1.25} mode="pulse">
            <div
              className="callout-surface focus"
              style={{
                marginTop: 12,
                padding: '32px 40px',
                display: 'flex',
                alignItems: 'center',
                gap: 28,
              }}
            >
              <HexBadge size={86} lime={true} active={true} idSuffix="conc-doc">
                <Stethoscope size={34} strokeWidth={2.3} />
              </HexBadge>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#B9EA45', lineHeight: 1.3 }}>
                {CONCLUSION_DATA.position}
              </div>
            </div>
          </Emphasis>
        </Reveal>
      </div>
    </div>
  )
}
