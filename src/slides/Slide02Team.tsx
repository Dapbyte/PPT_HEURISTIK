import { motion } from 'framer-motion'
import { ASSETS } from '../assets'
import { TEAM_DATA } from '../data/deckData'
import { TextReveal, useSlideInstant } from '../engine/primitives'

const EASE = [0.22, 1, 0.36, 1] as const

export function Slide02Team() {
  const instant = useSlideInstant()

  return (
    <div className="slide-canvas">
      <header className="slide-header" style={{ marginBottom: 18 }}>
        <h1 className="slide-title">
          Meet Our <span className="kw">Team</span>
        </h1>
        <p style={{ fontSize: 24, fontWeight: 600, color: '#A4AAA0', textAlign: 'right' }}>
          {TEAM_DATA.advisor}
        </p>
      </header>

      {/* 5 vertical full-pill capsules staggered up-down, transparent B&W cutouts anchored to bottom */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 34,
          padding: '0 16px',
        }}
      >
        {TEAM_DATA.members.map((m, idx) => {
          const isEven = idx % 2 === 0
          const baseY = isEven ? -38 : 38
          const enterFromY = isEven ? 100 : -100

          return (
            <motion.div
              key={m.npm}
              initial={instant ? false : { opacity: 0, y: enterFromY }}
              animate={{ opacity: 1, y: baseY }}
              transition={{
                duration: instant ? 0 : 0.5,
                delay: instant ? 0 : idx * 0.09,
                ease: EASE,
              }}
              style={{
                position: 'relative',
                width: 318,
                height: 700,
                borderRadius: 999,
                background: m.lime ? '#B9EA45' : '#E6E9DF',
                color: '#0B0B0C',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: 64,
                boxShadow: '0 24px 48px rgba(0, 0, 0, 0.65)',
                flexShrink: 0,
              }}
            >
              {/* Name + NPM cleanly at top, never covered by photo */}
              <div style={{ position: 'relative', zIndex: 2, padding: '0 24px', textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    lineHeight: 1.15,
                    letterSpacing: '-0.02em',
                    color: '#0B0B0C',
                  }}
                >
                  <TextReveal text={m.short} show={true} delay={0.28 + idx * 0.09} />
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#22261C',
                    marginTop: 8,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {m.npm}
                </div>
              </div>

              {/* Transparent B&W cutout anchored to bottom of capsule, uniform eye-line & head size */}
              <motion.img
                src={ASSETS[m.photo]}
                alt={m.name}
                initial={instant ? false : { opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: instant ? 0 : 0.45,
                  delay: instant ? 0 : 0.22 + idx * 0.09,
                  ease: EASE,
                }}
                style={{
                  position: 'absolute',
                  left: -46,
                  bottom: 0,
                  width: 410,
                  height: 'auto',
                  transformOrigin: '50% 100%',
                  display: 'block',
                  pointerEvents: 'none',
                }}
              />
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
