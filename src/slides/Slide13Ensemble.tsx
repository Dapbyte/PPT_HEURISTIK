import { motion } from 'framer-motion'
import { ENSEMBLE_DATA, fmtId } from '../data/deckData'
import { Morph, Reveal, useSlideInstant } from '../engine/primitives'

export function Slide13Ensemble() {
  const instant = useSlideInstant()
  const learners = Array.from({ length: ENSEMBLE_DATA.learners }, (_, i) => i)

  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Subspace KNN-Ensemble <span className="kw">21 Learner</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '420px 1fr 440px',
          gap: 48,
          alignItems: 'center',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 92, fontWeight: 800, color: '#B9EA45', lineHeight: 1 }}>
            <Morph layoutId="metric-497" managedByLayer={true}>497</Morph>
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#F5F7F0', marginTop: 12 }}>
            fitur terpilih PSO
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: '#A4AAA0', marginTop: 14 }}>
            {ENSEMBLE_DATA.featuresPerLearner} fitur acak per learner · k = {ENSEMBLE_DATA.k}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 18,
            padding: '28px',
            borderRadius: 28,
            background: '#17181A',
            border: '1px solid rgba(245, 247, 240, 0.1)',
          }}
        >
          {learners.map((idx) => (
            <motion.div
              key={idx}
              initial={instant ? false : { opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: instant ? 0 : 0.3,
                delay: instant ? 0 : 0.16 + idx * 0.032,
              }}
              style={{
                height: 78,
                borderRadius: 16,
                background: '#B9EA45',
                color: '#0B0B0C',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 26,
                fontWeight: 800,
                boxShadow: '0 10px 20px rgba(0, 0, 0, 0.45)',
              }}
            >
              {idx + 1}
            </motion.div>
          ))}
        </div>

        <div>
          <Reveal delay={0.95} x={14} y={0}>
            <div style={{ fontSize: 38, fontWeight: 800, color: '#F5F7F0', lineHeight: 1.2 }}>
              Voting Mayoritas
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#B9EA45', marginTop: 10 }}>
              Jinak atau Ganas
            </div>
          </Reveal>

          <Reveal delay={1.2} y={14}>
            <div
              style={{
                marginTop: 42,
                paddingTop: 28,
                borderTop: '2px solid rgba(185, 234, 69, 0.36)',
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 700, color: '#A4AAA0' }}>F1 Validasi SK</div>
              <div style={{ fontSize: 72, fontWeight: 800, color: '#B9EA45', lineHeight: 1.05 }}>
                {fmtId(ENSEMBLE_DATA.chosenF1, 2)}%
              </div>
              <div style={{ fontSize: 24, fontWeight: 600, color: '#F5F7F0', marginTop: 8 }}>
                Naik +{fmtId(ENSEMBLE_DATA.gainF1, 2)} pp dari {fmtId(ENSEMBLE_DATA.baseF1, 2)}%
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
