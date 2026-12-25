import { useEffect } from 'react'
import { useAnimate } from 'framer-motion'
import { Cpu, Database, Eye, GitBranch, Layers, Sparkles } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { PIPELINE_DATA } from '../data/deckData'
import { MOTION } from '../engine/motionTokens'
import { useSlideInstant } from '../engine/primitives'

const STAGE_ICONS = [Layers, Cpu, Sparkles, GitBranch]
const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms))

export function Slide07Pipeline() {
  const instant = useSlideInstant()
  const [scope, animate] = useAnimate()
  const { sources, stages, gradcam } = PIPELINE_DATA

  const xs = [136, 480, 824, 1168, 1528]
  const topY = 200
  const gradY = 530
  const hamY = 720

  useEffect(() => {
    let cancelled = false

    const safeAnimate = (selector: string, keyframes: Record<string, number>, options: Record<string, unknown>) => {
      if (cancelled || !scope.current) return Promise.resolve()
      return animate(selector, keyframes, options)
    }

    const snapAll = () => {
      if (!scope.current) return
      for (let i = 0; i < 5; i++) {
        safeAnimate(`[data-pnode="${i}"]`, { opacity: 1, scale: 1 }, { duration: 0 })
        safeAnimate(`[data-pinfo="${i}"]`, { opacity: 1, y: 0 }, { duration: 0 })
        if (i < 4) safeAnimate(`[data-pseg="${i}"]`, { pathLength: 1, opacity: 1 }, { duration: 0 })
      }
      safeAnimate('[data-ham-node]', { opacity: 1, x: 0 }, { duration: 0 })
      safeAnimate('[data-ham-seg]', { pathLength: 1, opacity: 1 }, { duration: 0 })
      safeAnimate('[data-ham-info]', { opacity: 1, y: 0 }, { duration: 0 })
      safeAnimate('[data-grad-seg]', { pathLength: 1, opacity: 1 }, { duration: 0 })
      safeAnimate('[data-grad-node]', { opacity: 1, scale: 1 }, { duration: 0 })
      safeAnimate('[data-grad-info]', { opacity: 1, y: 0 }, { duration: 0 })
    }

    if (instant) {
      snapAll()
      return
    }

    const run = async () => {
      if (!scope.current) return
      for (let i = 0; i < 5; i++) {
        safeAnimate(`[data-pnode="${i}"]`, { opacity: 0, scale: 0.78 }, { duration: 0 })
        safeAnimate(`[data-pinfo="${i}"]`, { opacity: 0, y: 12 }, { duration: 0 })
        if (i < 4) safeAnimate(`[data-pseg="${i}"]`, { pathLength: 0, opacity: 0 }, { duration: 0 })
      }
      safeAnimate('[data-ham-node]', { opacity: 0, x: -16 }, { duration: 0 })
      safeAnimate('[data-ham-seg]', { pathLength: 0, opacity: 0 }, { duration: 0 })
      safeAnimate('[data-ham-info]', { opacity: 0, y: 10 }, { duration: 0 })
      safeAnimate('[data-grad-seg]', { pathLength: 0, opacity: 0 }, { duration: 0 })
      safeAnimate('[data-grad-node]', { opacity: 0, scale: 0.78 }, { duration: 0 })
      safeAnimate('[data-grad-info]', { opacity: 0, y: 10 }, { duration: 0 })

      for (let i = 0; i < 5; i++) {
        if (cancelled || !scope.current) return
        await safeAnimate(
          `[data-pnode="${i}"]`,
          { opacity: 1, scale: 1 },
          { duration: MOTION.node, ease: MOTION.ease },
        )
        if (cancelled || !scope.current) return
        await safeAnimate(
          `[data-pinfo="${i}"]`,
          { opacity: 1, y: 0 },
          { duration: MOTION.info, ease: MOTION.ease },
        )
        if (cancelled || !scope.current) return
        if (i < 4) {
          await sleep(MOTION.gap * 1000)
          if (cancelled || !scope.current) return
          await safeAnimate(
            `[data-pseg="${i}"]`,
            { pathLength: 1, opacity: 1 },
            { duration: MOTION.segment, ease: MOTION.easeLine },
          )
        }
      }

      if (cancelled || !scope.current) return
      await sleep(MOTION.gap * 1000)
      await safeAnimate('[data-ham-node]', { opacity: 1, x: 0 }, { duration: MOTION.node, ease: MOTION.ease })
      if (cancelled || !scope.current) return
      await safeAnimate('[data-ham-seg]', { pathLength: 1, opacity: 1 }, { duration: MOTION.segment, ease: MOTION.easeLine })
      if (cancelled || !scope.current) return
      await safeAnimate('[data-ham-info]', { opacity: 1, y: 0 }, { duration: MOTION.info, ease: MOTION.ease })

      if (cancelled || !scope.current) return
      await sleep(MOTION.gap * 1000)
      await safeAnimate('[data-grad-seg]', { pathLength: 1, opacity: 1 }, { duration: MOTION.segment, ease: MOTION.easeLine })
      if (cancelled || !scope.current) return
      await safeAnimate('[data-grad-node]', { opacity: 1, scale: 1 }, { duration: MOTION.node, ease: MOTION.ease })
      if (cancelled || !scope.current) return
      await safeAnimate('[data-grad-info]', { opacity: 1, y: 0 }, { duration: MOTION.info, ease: MOTION.ease })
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
          Satu <span className="kw">Pipeline</span> Klasifikasi dan Penjelasan
        </h1>
      </header>

      <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        <svg
          width="1760"
          height="840"
          viewBox="0 0 1760 840"
          style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}
        >
          {/* 4 individual spine segments between consecutive nodes */}
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              data-pseg={i}
              d={`M ${xs[i] + 64} ${topY} L ${xs[i + 1] - 64} ${topY}`}
              fill="none"
              stroke="#B9EA45"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength={1}
            />
          ))}

          {/* HAM10000 direct bypass segment */}
          <path
            data-ham-seg=""
            d={`M ${xs[0] + 260} ${hamY} L 1692 ${hamY} Q 1720 ${hamY} 1720 ${hamY - 28} L 1720 ${topY + 28} Q 1720 ${topY} 1692 ${topY} L ${xs[4] + 72} ${topY}`}
            fill="none"
            stroke="#B9EA45"
            strokeWidth="4"
            strokeDasharray="12 8"
            strokeLinecap="round"
            pathLength={1}
          />

          {/* Grad-CAM converging segments */}
          <path
            data-grad-seg=""
            d={`M ${xs[2]} 398 L ${xs[2]} ${gradY - 28} Q ${xs[2]} ${gradY} ${xs[2] + 28} ${gradY} L ${xs[3] - 72} ${gradY}`}
            fill="none"
            stroke="#B9EA45"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={1}
          />
          <path
            data-grad-seg=""
            d={`M ${xs[4]} 398 L ${xs[4]} ${gradY - 28} Q ${xs[4]} ${gradY} ${xs[4] - 28} ${gradY} L ${xs[3] + 72} ${gradY}`}
            fill="none"
            stroke="#B9EA45"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={1}
          />
        </svg>

        {/* Node 0: ISIC 2018 */}
        <div
          style={{
            position: 'absolute',
            left: xs[0] - 120,
            top: topY - 66,
            width: 240,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div data-pnode={0} style={{ marginBottom: 22 }}>
            <HexBadge size={126} lime={false} idSuffix="src-isic">
              <Database size={46} strokeWidth={2.2} />
            </HexBadge>
          </div>
          <div data-pinfo={0}>
            <div style={{ fontSize: 32, fontWeight: 800, color: '#F5F7F0' }}>{sources.isic.name}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#B9EA45', marginTop: 4 }}>
              {sources.isic.role}
            </div>
          </div>
        </div>

        {/* Nodes 1..4: Augmentasi, Xception, PSO, SK-Ensemble */}
        {stages.map((st, idx) => {
          const Icon = STAGE_ICONS[idx]
          const isCore = idx === 1 || idx === 2
          const nodeIdx = idx + 1
          return (
            <div
              key={st.id}
              style={{
                position: 'absolute',
                left: xs[nodeIdx] - 140,
                top: topY - 66,
                width: 280,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div data-pnode={nodeIdx} style={{ marginBottom: 22 }}>
                <HexBadge size={126} lime={isCore} idSuffix={`pstage-${st.id}`}>
                  <Icon size={46} strokeWidth={2.2} />
                </HexBadge>
              </div>
              <div data-pinfo={nodeIdx}>
                <div style={{ fontSize: 32, fontWeight: 800, color: '#F5F7F0' }}>{st.name}</div>
                {st.metric && (
                  <div
                    style={{
                      fontSize: st.unit ? 34 : 26,
                      fontWeight: 800,
                      color: st.unit ? '#B9EA45' : '#A4AAA0',
                      marginTop: 6,
                    }}
                  >
                    {st.unit ? `${st.metric} ${st.unit}` : st.metric}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {/* Source 2: HAM10000 */}
        <div
          data-ham-node=""
          style={{
            position: 'absolute',
            left: 36,
            top: hamY - 60,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <HexBadge size={116} lime={false} active={true} idSuffix="src-ham">
            <Database size={42} strokeWidth={2.2} />
          </HexBadge>
          <div>
            <div style={{ fontSize: 32, fontWeight: 800, color: '#F5F7F0' }}>{sources.ham.name}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#B9EA45' }}>{sources.ham.role}</div>
          </div>
        </div>

        <div
          data-ham-info=""
          style={{
            position: 'absolute',
            left: 820,
            top: hamY - 46,
            fontSize: 24,
            fontWeight: 700,
            color: '#A4AAA0',
          }}
        >
          Langsung ke tahap uji SK-Ensemble
        </div>

        <div
          data-grad-info=""
          style={{
            position: 'absolute',
            left: 882,
            top: gradY - 46,
            fontSize: 24,
            fontWeight: 700,
            color: '#B9EA45',
          }}
        >
          {gradcam.leftInput}
        </div>

        <div
          data-grad-info=""
          style={{
            position: 'absolute',
            left: 1324,
            top: gradY - 46,
            fontSize: 24,
            fontWeight: 700,
            color: '#B9EA45',
          }}
        >
          {gradcam.rightInput}
        </div>

        <div
          style={{
            position: 'absolute',
            left: xs[3] - 130,
            top: gradY - 59,
            width: 260,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div data-grad-node="">
            <HexBadge size={118} lime={true} active={true} idSuffix="pstage-gradcam">
              <Eye size={44} strokeWidth={2.3} />
            </HexBadge>
          </div>
          <div data-grad-info="">
            <div style={{ fontSize: 32, fontWeight: 800, color: '#B9EA45', marginTop: 10, lineHeight: 1.1 }}>
              {gradcam.label}
            </div>
            <div style={{ fontSize: 24, fontWeight: 600, color: '#F5F7F0', marginTop: 2 }}>
              {gradcam.detail}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
