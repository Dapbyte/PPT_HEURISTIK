import { ASSETS } from '../assets'
import { COVER_DATA } from '../data/deckData'
import { Reveal, TextReveal } from '../engine/primitives'

export function Slide01Cover() {
  return (
    <div className="slide-canvas" style={{ justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img
            src={ASSETS[COVER_DATA.logo]}
            alt="Logo UPN Veteran Jawa Timur"
            style={{ width: 64, height: 64, objectFit: 'contain' }}
          />
          <div style={{ fontSize: 24, fontWeight: 700, color: '#A4AAA0' }}>
            {COVER_DATA.university}
          </div>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: '#B9EA45' }}>{COVER_DATA.place}</div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: 72,
          alignItems: 'center',
          flex: 1,
        }}
      >
        <div>
          <Reveal delay={0.08} y={12}>
            <p
              style={{
                fontSize: 30,
                fontWeight: 600,
                color: '#A4AAA0',
                lineHeight: 1.4,
                marginBottom: 22,
              }}
            >
              {COVER_DATA.intro}
            </p>
          </Reveal>

          <h1
            style={{
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.035em',
              color: '#F5F7F0',
              marginBottom: 28,
            }}
          >
            <TextReveal text="Klasifikasi" delay={0.18} />
            <span style={{ color: '#B9EA45' }}>
              <TextReveal text="Lesi Kulit" delay={0.34} />
            </span>
          </h1>

          <Reveal delay={0.62} y={16}>
            <p style={{ fontSize: 32, fontWeight: 700, color: '#F5F7F0', lineHeight: 1.38 }}>
              {COVER_DATA.end}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.28} x={26} y={0}>
          <div
            style={{
              position: 'relative',
              width: 660,
              height: 620,
              marginLeft: 'auto',
              borderRadius: 36,
              overflow: 'hidden',
              border: '2px solid rgba(185, 234, 69, 0.36)',
              boxShadow: '0 36px 72px rgba(0, 0, 0, 0.72), 0 0 42px rgba(185, 234, 69, 0.14)',
            }}
          >
            <img
              src={ASSETS[COVER_DATA.image]}
              alt="Citra dermoskopi lesi kulit"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
