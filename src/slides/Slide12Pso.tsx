import {
  ArrowRight,
  Binary,
  CheckCircle2,
  Filter,
  Gauge,
  RefreshCw,
  Shuffle,
  Trophy,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { AreaStepChart, HexBadge } from '../components/Infographic3D'
import { PSO_DATA, fmtId } from '../data/deckData'
import {
  ChartBuild,
  Counter,
  Morph,
  PathDraw,
  ReplaceSwap,
  Reveal,
  useSlideInstant,
} from '../engine/primitives'

const FLOW_ICONS = [Shuffle, Filter, Gauge, Trophy, CheckCircle2, RefreshCw, Binary]
const EASE = [0.22, 1, 0.36, 1] as const

function FlowNode({
  idx,
  title,
  sub,
  x,
  y,
  active,
  dimmed,
}: {
  idx: number
  title: string
  sub: string
  x: number
  y: number
  active: boolean
  dimmed: boolean
}) {
  const instant = useSlideInstant()
  const Icon = FLOW_ICONS[idx]
  return (
    <motion.div
      animate={{
        opacity: dimmed ? 0.45 : 1,
        scale: active && !instant ? 1.07 : 1,
      }}
      transition={{ duration: instant ? 0 : 0.34, ease: EASE }}
      style={{
        position: 'absolute',
        left: x - 134,
        top: y - 94,
        width: 268,
        padding: '18px 18px 20px',
        borderRadius: 20,
        background: active ? '#B9EA45' : '#17181A',
        border: active ? '2px solid #E6FFA3' : '1px solid rgba(245, 247, 240, 0.12)',
        boxShadow: active
          ? '0 18px 36px rgba(185, 234, 69, 0.28)'
          : '0 16px 32px rgba(0, 0, 0, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ marginBottom: 12 }}>
        <HexBadge size={74} lime={!active} active={active} idSuffix={`flow-${idx}`}>
          <Icon size={28} strokeWidth={2.3} />
        </HexBadge>
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 800,
          color: active ? '#0B0B0C' : '#F5F7F0',
          lineHeight: 1.15,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 600,
          color: active ? '#1D2212' : '#A4AAA0',
          marginTop: 4,
          lineHeight: 1.2,
        }}
      >
        {sub}
      </div>
    </motion.div>
  )
}

// Slide 12 is the ONLY slide with keyboard-controlled steps:
// step 0: Grafik (auto-choreographed <= 1.8s)
// step 1: Flowchart normal overview
// step 2..8: Node 1..7 active
// step 9: Loop 7 -> 2 active
// step 10: Ya branch + gbest 497 counter
export function Slide12Pso({ step }: { step: number }) {
  const instant = useSlideInstant()
  const isFlowchart = step >= 1

  const fStep = step - 1
  const hasFocus = fStep >= 1
  const activeNode = fStep >= 1 && fStep <= 7 ? fStep : 0
  const isLoopStep = fStep === 8
  const isYesStep = fStep === 9

  const row1Y = 205
  const row2Y = 605
  const colX = [138, 448, 758, 1068, 1388]
  const outX = 1656

  return (
    <div className="slide-canvas">
      <header className="slide-header" style={{ marginBottom: 20 }}>
        <h1 className="slide-title">
          {isFlowchart ? (
            <>
              Alur Seleksi Fitur <span className="kw">PSO</span>
            </>
          ) : (
            <>
              Konvergensi <span className="kw">PSO</span> dari 1.024 ke 497 Fitur
            </>
          )}
        </h1>
      </header>

      <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
        <ReplaceSwap
          activeKey={isFlowchart ? 'flowchart' : 'chart'}
          style={{ width: '100%', height: '100%' }}
        >
          {!isFlowchart ? (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <div
                  style={{
                    position: 'absolute',
                    left: 132,
                    top: 6,
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#A4AAA0',
                  }}
                >
                  <span style={{ color: '#B9EA45', marginRight: 10 }}>Sumbu Y ≠ 0</span>
                  (0,862–0,874)
                </div>

                <div style={{ paddingTop: 34 }}>
                  <AreaStepChart
                    series={PSO_DATA.stepSeries}
                    checkpoints={PSO_DATA.checkpoints}
                    minY={0.862}
                    maxY={0.874}
                    initialVal={PSO_DATA.initial}
                    formatVal={fmtId}
                  />
                </div>

                {/* Bubble nilai muncul halus saat garis sampai ujung (1.98s) */}
                <Reveal
                  delay={1.98}
                  duration={0.48}
                  y={14}
                  style={{
                    position: 'absolute',
                    left: 1592,
                    top: 22,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div
                    className="lime-bubble"
                    style={{
                      padding: '10px 26px',
                      fontSize: 34,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    <Counter
                      from={PSO_DATA.initial}
                      to={PSO_DATA.final}
                      delayMs={1980}
                      durationMs={750}
                      decimals={4}
                    />
                  </div>
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderLeft: '10px solid transparent',
                      borderRight: '10px solid transparent',
                      borderTop: '12px solid #B9EA45',
                      marginTop: -1,
                    }}
                  />
                </Reveal>
              </div>

              <ChartBuild
                delay={2.15}
                duration={0.55}
                origin="bottom"
                style={{
                  marginTop: 18,
                  paddingTop: 24,
                  borderTop: '1px solid rgba(245, 247, 240, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 48,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexShrink: 0 }}>
                  <span style={{ fontSize: 72, fontWeight: 800, letterSpacing: '-0.03em' }}>
                    <Morph layoutId="metric-1024" managedByLayer={true}>1.024</Morph>
                  </span>
                  <ArrowRight size={42} color="#B9EA45" strokeWidth={2.8} />
                  <span
                    style={{
                      fontSize: 72,
                      fontWeight: 800,
                      color: '#B9EA45',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    <Morph layoutId="metric-497" managedByLayer={true}>497</Morph>
                  </span>
                  <span style={{ fontSize: 28, fontWeight: 700, color: '#A4AAA0', marginLeft: 4 }}>
                    fitur
                  </span>
                </div>

                <p
                  style={{
                    fontSize: 28,
                    fontWeight: 600,
                    color: '#F5F7F0',
                    lineHeight: 1.35,
                    maxWidth: 980,
                  }}
                >
                  {PSO_DATA.caveat}
                </p>
              </ChartBuild>
            </div>
          ) : (
            <div style={{ position: 'relative', width: '100%', height: 820 }}>
              <svg
                width="1760"
                height="820"
                viewBox="0 0 1760 820"
                style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}
              >
                {[
                  `M ${colX[0] + 134} ${row1Y} L ${colX[1] - 134} ${row1Y}`,
                  `M ${colX[1] + 134} ${row1Y} L ${colX[2] - 134} ${row1Y}`,
                  `M ${colX[2] + 134} ${row1Y} L ${colX[3] - 134} ${row1Y}`,
                  `M ${colX[3] + 134} ${row1Y} L ${colX[4] - 104} ${row1Y}`,
                  `M ${colX[4]} ${row1Y + 104} L ${colX[4]} ${row2Y} L ${colX[3] + 134} ${row2Y}`,
                  `M ${colX[3] - 134} ${row2Y} L ${colX[2] + 134} ${row2Y}`,
                  `M ${colX[2] - 134} ${row2Y} L ${colX[1]} ${row2Y} L ${colX[1]} ${row1Y + 114}`,
                  `M ${colX[4] + 104} ${row1Y} L ${outX - 96} ${row1Y}`,
                ].map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke="rgba(245, 247, 240, 0.22)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}

                <PathDraw
                  d={`M ${colX[0] + 134} ${row1Y} L ${colX[1] - 134} ${row1Y}`}
                  show={activeNode === 2}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.42}
                />
                <PathDraw
                  d={`M ${colX[1] + 134} ${row1Y} L ${colX[2] - 134} ${row1Y}`}
                  show={activeNode === 3}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.42}
                />
                <PathDraw
                  d={`M ${colX[2] + 134} ${row1Y} L ${colX[3] - 134} ${row1Y}`}
                  show={activeNode === 4}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.42}
                />
                <PathDraw
                  d={`M ${colX[3] + 134} ${row1Y} L ${colX[4] - 104} ${row1Y}`}
                  show={activeNode === 5}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.42}
                />
                <PathDraw
                  d={`M ${colX[4]} ${row1Y + 104} L ${colX[4]} ${row2Y} L ${colX[3] + 134} ${row2Y}`}
                  show={activeNode === 6}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.48}
                />
                <PathDraw
                  d={`M ${colX[3] - 134} ${row2Y} L ${colX[2] + 134} ${row2Y}`}
                  show={activeNode === 7}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.42}
                />
                <PathDraw
                  d={`M ${colX[2] - 134} ${row2Y} L ${colX[1]} ${row2Y} L ${colX[1]} ${row1Y + 114}`}
                  show={isLoopStep}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.55}
                />
                <PathDraw
                  d={`M ${colX[4] + 104} ${row1Y} L ${outX - 96} ${row1Y}`}
                  show={isYesStep}
                  stroke="#B9EA45"
                  strokeWidth={6}
                  duration={0.42}
                />

                {[
                  { x: colX[1] - 136, y: row1Y, dir: 'r', on: activeNode === 2 },
                  { x: colX[2] - 136, y: row1Y, dir: 'r', on: activeNode === 3 },
                  { x: colX[3] - 136, y: row1Y, dir: 'r', on: activeNode === 4 },
                  { x: colX[4] - 106, y: row1Y, dir: 'r', on: activeNode === 5 },
                  { x: colX[3] + 136, y: row2Y, dir: 'l', on: activeNode === 6 },
                  { x: colX[2] + 136, y: row2Y, dir: 'l', on: activeNode === 7 },
                  { x: colX[1], y: row1Y + 116, dir: 'u', on: isLoopStep },
                  { x: outX - 98, y: row1Y, dir: 'r', on: isYesStep },
                ].map((a, idx) => {
                  const pts =
                    a.dir === 'r'
                      ? `M ${a.x - 14} ${a.y - 10} L ${a.x} ${a.y} L ${a.x - 14} ${a.y + 10}`
                      : a.dir === 'l'
                        ? `M ${a.x + 14} ${a.y - 10} L ${a.x} ${a.y} L ${a.x + 14} ${a.y + 10}`
                        : `M ${a.x - 10} ${a.y + 14} L ${a.x} ${a.y} L ${a.x + 10} ${a.y + 14}`
                  return (
                    <path
                      key={idx}
                      d={pts}
                      fill="none"
                      stroke={a.on ? '#B9EA45' : 'rgba(245, 247, 240, 0.4)'}
                      strokeWidth={a.on ? 5 : 3.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )
                })}
              </svg>

              {PSO_DATA.flowchart.slice(0, 4).map((node, idx) => (
                <FlowNode
                  key={node.id}
                  idx={idx}
                  title={node.title}
                  sub={node.sub}
                  x={colX[idx]}
                  y={row1Y}
                  active={activeNode === node.id || (isLoopStep && node.id === 2)}
                  dimmed={hasFocus && activeNode !== node.id && !(isLoopStep && node.id === 2)}
                />
              ))}

              <motion.div
                animate={{
                  opacity: hasFocus && activeNode !== 5 && !isYesStep ? 0.45 : 1,
                  scale: activeNode === 5 && !instant ? 1.07 : 1,
                }}
                transition={{ duration: instant ? 0 : 0.35, ease: EASE }}
                style={{
                  position: 'absolute',
                  left: colX[4] - 106,
                  top: row1Y - 106,
                  width: 212,
                  height: 212,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="212"
                  height="212"
                  viewBox="0 0 212 212"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    filter:
                      activeNode === 5
                        ? 'drop-shadow(0 0 22px rgba(185, 234, 69, 0.38))'
                        : 'drop-shadow(0 16px 26px rgba(0, 0, 0, 0.55))',
                  }}
                >
                  <polygon
                    points="106,12 204,110 106,208 8,110"
                    fill={activeNode === 5 ? '#6E9C16' : '#0D0E10'}
                  />
                  <polygon
                    points="106,4 204,102 106,200 8,102"
                    fill={activeNode === 5 ? '#B9EA45' : '#17181A'}
                    stroke={activeNode === 5 ? '#E6FFA3' : 'rgba(185, 234, 69, 0.42)'}
                    strokeWidth="2.5"
                  />
                </svg>
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    textAlign: 'center',
                    fontSize: 26,
                    fontWeight: 800,
                    color: activeNode === 5 ? '#0B0B0C' : '#F5F7F0',
                    lineHeight: 1.15,
                    width: 140,
                  }}
                >
                  100 Iterasi?
                </div>
              </motion.div>

              <div
                style={{
                  position: 'absolute',
                  left: colX[4] + 18,
                  top: 390,
                  fontSize: 26,
                  fontWeight: 800,
                  color: activeNode === 6 ? '#B9EA45' : '#A4AAA0',
                }}
              >
                Belum
              </div>

              <div
                style={{
                  position: 'absolute',
                  left: colX[4] + 108,
                  top: row1Y - 46,
                  fontSize: 26,
                  fontWeight: 800,
                  color: isYesStep ? '#B9EA45' : '#A4AAA0',
                }}
              >
                Ya
              </div>

              <FlowNode
                idx={5}
                title={PSO_DATA.flowchart[5].title}
                sub={PSO_DATA.flowchart[5].sub}
                x={colX[3]}
                y={row2Y}
                active={activeNode === 6}
                dimmed={hasFocus && activeNode !== 6}
              />
              <FlowNode
                idx={6}
                title={PSO_DATA.flowchart[6].title}
                sub={PSO_DATA.flowchart[6].sub}
                x={colX[2]}
                y={row2Y}
                active={activeNode === 7}
                dimmed={hasFocus && activeNode !== 7}
              />

              <motion.div
                animate={{
                  opacity: hasFocus && !isYesStep ? 0.45 : 1,
                  scale: isYesStep && !instant ? 1.07 : 1,
                }}
                transition={{ duration: instant ? 0 : 0.35, ease: EASE }}
                style={{
                  position: 'absolute',
                  left: outX - 96,
                  top: row1Y - 94,
                  width: 192,
                  padding: '22px 16px',
                  borderRadius: 20,
                  background: isYesStep ? '#B9EA45' : '#17181A',
                  border: isYesStep
                    ? '2px solid #E6FFA3'
                    : '1px solid rgba(185, 234, 69, 0.35)',
                  boxShadow: isYesStep
                    ? '0 20px 40px rgba(185, 234, 69, 0.32)'
                    : '0 16px 32px rgba(0, 0, 0, 0.5)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: isYesStep ? '#0B0B0C' : '#B9EA45',
                  }}
                >
                  gbest
                </div>
                <div
                  style={{
                    fontSize: 72,
                    fontWeight: 800,
                    lineHeight: 1.05,
                    color: isYesStep ? '#0B0B0C' : '#F5F7F0',
                    letterSpacing: '-0.03em',
                    marginTop: 4,
                  }}
                >
                  <Morph layoutId="metric-497" managedByLayer={true}>
                    <Counter from={1024} to={497} active={isYesStep} durationMs={520} decimals={0} />
                  </Morph>
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: isYesStep ? '#1D2212' : '#A4AAA0',
                  }}
                >
                  fitur
                </div>
              </motion.div>
            </div>
          )}
        </ReplaceSwap>
      </div>
    </div>
  )
}
