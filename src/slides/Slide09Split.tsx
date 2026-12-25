import { useEffect } from 'react'
import { useAnimate } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SPLIT_DATA } from '../data/deckData'
import { MOTION } from '../engine/motionTokens'
import { Morph, useSlideInstant } from '../engine/primitives'

const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms))

export function Slide09Split() {
  const instant = useSlideInstant()
  const [scope, animate] = useAnimate()
  const branchYs = [150, 340, 530, 720]

  useEffect(() => {
    let cancelled = false

    const safeAnimate = (selector: string, keyframes: Record<string, number>, options: Record<string, unknown>) => {
      if (cancelled || !scope.current) return Promise.resolve()
      return animate(selector, keyframes, options)
    }

    const snapAll = () => {
      if (!scope.current) return
      safeAnimate('[data-root]', { opacity: 1, scale: 1 }, { duration: 0 })
      for (let i = 0; i < 4; i++) {
        safeAnimate(`[data-bseg="${i}"]`, { pathLength: 1, opacity: 1 }, { duration: 0 })
        safeAnimate(`[data-brow="${i}"]`, { opacity: 1, x: 0 }, { duration: 0 })
      }
      safeAnimate('[data-bnote]', { opacity: 1, y: 0 }, { duration: 0 })
    }

    if (instant) {
      snapAll()
      return
    }

    const run = async () => {
      if (!scope.current) return
      safeAnimate('[data-root]', { opacity: 0, scale: 0.9 }, { duration: 0 })
      for (let i = 0; i < 4; i++) {
        safeAnimate(`[data-bseg="${i}"]`, { pathLength: 0, opacity: 0 }, { duration: 0 })
        safeAnimate(`[data-brow="${i}"]`, { opacity: 0, x: 18 }, { duration: 0 })
      }
      safeAnimate('[data-bnote]', { opacity: 0, y: 12 }, { duration: 0 })

      await safeAnimate('[data-root]', { opacity: 1, scale: 1 }, { duration: MOTION.node, ease: MOTION.ease })
      for (let i = 0; i < 4; i++) {
        if (cancelled || !scope.current) return
        await safeAnimate(
          `[data-bseg="${i}"]`,
          { pathLength: 1, opacity: 1 },
          { duration: MOTION.segment, ease: MOTION.easeLine },
        )
        if (cancelled || !scope.current) return
        await safeAnimate(
          `[data-brow="${i}"]`,
          { opacity: 1, x: 0 },
          { duration: MOTION.info, ease: MOTION.ease },
        )
        if (i < 3) await sleep(MOTION.gap * 1000)
      }
      if (cancelled || !scope.current) return
      await safeAnimate('[data-bnote]', { opacity: 1, y: 0 }, { duration: MOTION.info, ease: MOTION.ease })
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
          Bagi Dulu, Lalu <span className="kw">Perbanyak</span>
        </h1>
      </header>

      <div style={{ position: 'relative', flex: 1 }}>
        <svg
          width="1760"
          height="820"
          viewBox="0 0 1760 820"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {branchYs.map((by, idx) => (
            <path
              key={by}
              data-bseg={idx}
              d={`M 360 435 C 470 435, 470 ${by}, 580 ${by}`}
              fill="none"
              stroke={idx < 2 ? '#B9EA45' : 'rgba(245, 247, 240, 0.28)'}
              strokeWidth={idx < 2 ? 4.5 : 3.5}
              strokeLinecap="round"
              pathLength={1}
            />
          ))}
        </svg>

        <div
          data-root=""
          style={{
            position: 'absolute',
            left: 20,
            top: 340,
            width: 340,
            padding: '32px 28px',
            borderRadius: 24,
            background: '#17181A',
            border: '1.5px solid rgba(185, 234, 69, 0.4)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1, color: '#F5F7F0' }}>
            <Morph layoutId="metric-3297" managedByLayer={true}>
              {SPLIT_DATA.total.toLocaleString('id-ID')}
            </Morph>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#B9EA45', marginTop: 12 }}>
            Citra Asli ISIC
          </div>
        </div>

        {SPLIT_DATA.branches.map((br, idx) => {
          const isAug = br.factor > 1
          return (
            <div
              key={br.name}
              data-brow={idx}
              style={{
                position: 'absolute',
                left: 590,
                top: branchYs[idx] - 58,
                width: 1140,
                height: 116,
                display: 'grid',
                gridTemplateColumns: '300px 210px 150px 1fr',
                alignItems: 'center',
                gap: 24,
                padding: '0 32px',
                borderRadius: 20,
                background: isAug ? 'rgba(185, 234, 69, 0.1)' : '#17181A',
                border: isAug
                  ? '1.5px solid rgba(185, 234, 69, 0.45)'
                  : '1px solid rgba(245, 247, 240, 0.1)',
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 800, color: '#F5F7F0' }}>{br.name}</div>
              <div style={{ fontSize: 38, fontWeight: 800, color: '#A4AAA0' }}>
                {br.orig.toLocaleString('id-ID')}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {isAug ? (
                  <span className="lime-bubble" style={{ padding: '6px 18px', fontSize: 26 }}>
                    ×{br.factor}
                  </span>
                ) : (
                  <ArrowRight size={30} color="#A4AAA0" />
                )}
              </div>

              <div style={{ textAlign: 'right' }}>
                {isAug ? (
                  <span style={{ fontSize: 52, fontWeight: 800, color: '#B9EA45' }}>
                    {br.augmented.toLocaleString('id-ID')}
                  </span>
                ) : (
                  <span style={{ fontSize: 36, fontWeight: 700, color: '#F5F7F0' }}>
                    {br.orig.toLocaleString('id-ID')} asli
                  </span>
                )}
              </div>
            </div>
          )
        })}

        <div
          data-bnote=""
          style={{
            position: 'absolute',
            left: 20,
            bottom: 16,
            fontSize: 26,
            fontWeight: 700,
            color: '#A4AAA0',
          }}
        >
          Validasi SK dan Data Uji tetap memakai citra asli tanpa augmentasi.
        </div>
      </div>
    </div>
  )
}
