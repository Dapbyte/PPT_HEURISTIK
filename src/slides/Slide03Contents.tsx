import { useEffect } from 'react'
import { useAnimate } from 'framer-motion'
import { BarChart3, BookOpen, CheckSquare, Cpu } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { CONTENTS_DATA } from '../data/deckData'
import { MOTION } from '../engine/motionTokens'
import { useSlideInstant } from '../engine/primitives'

const ICONS = [BookOpen, Cpu, BarChart3, CheckSquare]
const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms))

export function Slide03Contents() {
  const instant = useSlideInstant()
  const [scope, animate] = useAnimate()
  const xs = [220, 660, 1100, 1540]
  const lineY = 270

  useEffect(() => {
    let cancelled = false

    const safeAnimate = (selector: string, keyframes: Record<string, number>, options: Record<string, unknown>) => {
      if (cancelled || !scope.current) return Promise.resolve()
      return animate(selector, keyframes, options)
    }

    const snapAll = () => {
      if (!scope.current) return
      for (let i = 0; i < 4; i++) {
        safeAnimate(`[data-node="${i}"]`, { opacity: 1, scale: 1 }, { duration: 0 })
        safeAnimate(`[data-info="${i}"]`, { opacity: 1, y: 0 }, { duration: 0 })
        if (i < 3) {
          safeAnimate(`[data-seg="${i}"]`, { pathLength: 1, opacity: 1 }, { duration: 0 })
        }
      }
    }

    if (instant) {
      snapAll()
      return
    }

    const run = async () => {
      if (!scope.current) return
      for (let i = 0; i < 4; i++) {
        safeAnimate(`[data-node="${i}"]`, { opacity: 0, scale: 0.78 }, { duration: 0 })
        safeAnimate(`[data-info="${i}"]`, { opacity: 0, y: 14 }, { duration: 0 })
        if (i < 3) {
          safeAnimate(`[data-seg="${i}"]`, { pathLength: 0, opacity: 0 }, { duration: 0 })
        }
      }

      for (let i = 0; i < 4; i++) {
        if (cancelled || !scope.current) return
        await safeAnimate(
          `[data-node="${i}"]`,
          { opacity: 1, scale: 1 },
          { duration: MOTION.node, ease: MOTION.ease },
        )
        if (cancelled || !scope.current) return
        await safeAnimate(
          `[data-info="${i}"]`,
          { opacity: 1, y: 0 },
          { duration: MOTION.info, ease: MOTION.ease },
        )
        if (cancelled || !scope.current) return
        if (i < 3) {
          await sleep(MOTION.gap * 1000)
          if (cancelled || !scope.current) return
          await safeAnimate(
            `[data-seg="${i}"]`,
            { pathLength: 1, opacity: 1 },
            { duration: MOTION.segment, ease: MOTION.easeLine },
          )
        }
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [animate, instant, scope])

  return (
    <div className="slide-canvas" ref={scope}>
      <header className="slide-header">
        <h1 className="slide-title">
          Alur <span className="kw">Presentasi</span>
        </h1>
      </header>

      <div style={{ position: 'relative', flex: 1 }}>
        <svg
          width="1760"
          height="740"
          viewBox="0 0 1760 740"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* 3 Individual path segments between consecutive nodes */}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              data-seg={i}
              d={`M ${xs[i] + 72} ${lineY} L ${xs[i + 1] - 72} ${lineY}`}
              fill="none"
              stroke="#B9EA45"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength={1}
            />
          ))}
        </svg>

        {CONTENTS_DATA.stages.map((st, idx) => {
          const Icon = ICONS[idx]
          return (
            <div
              key={st.num}
              style={{
                position: 'absolute',
                left: xs[idx] - 185,
                top: lineY - 70,
                width: 370,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div data-node={idx} style={{ marginBottom: 32, willChange: 'transform, opacity' }}>
                <HexBadge size={140} lime={idx % 2 === 1} active={idx === 1} idSuffix={`cnt-${idx}`}>
                  <Icon size={50} strokeWidth={2.2} />
                </HexBadge>
              </div>
              <div data-info={idx} style={{ willChange: 'transform, opacity' }}>
                <div style={{ fontSize: 34, fontWeight: 800, color: '#F5F7F0', marginBottom: 10 }}>
                  {st.title}
                </div>
                <div style={{ fontSize: 24, fontWeight: 500, color: '#A4AAA0', lineHeight: 1.38 }}>
                  {st.desc}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
