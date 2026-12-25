import React from 'react'
import { motion } from 'framer-motion'
import { MOTION } from '../engine/motionTokens'
import { ChartBuild, PathDraw, Reveal, useSlideInstant } from '../engine/primitives'

// 3D Hexagon Icon Badge with extruded thickness and layered shadow
export function HexBadge({
  size = 104,
  lime = false,
  active = false,
  idSuffix = '0',
  children,
}: {
  size?: number
  lime?: boolean
  active?: boolean
  idSuffix?: string
  children: React.ReactNode
}) {
  const gradId = lime ? `hexLime-${idSuffix}` : `hexDark-${idSuffix}`
  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        filter: active
          ? 'drop-shadow(0 0 20px rgba(185, 234, 69, 0.42)) drop-shadow(0 16px 24px rgba(0,0,0,0.65))'
          : 'drop-shadow(0 14px 20px rgba(0, 0, 0, 0.6))',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 104"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={lime ? '#CCF564' : '#26282C'} />
            <stop offset="100%" stopColor={lime ? '#96CE28' : '#141517'} />
          </linearGradient>
        </defs>
        <polygon
          points="50,10 91,33 91,79 50,102 9,79 9,33"
          fill={lime ? '#689314' : '#09090A'}
        />
        <polygon
          points="50,3 91,26 91,72 50,95 9,72 9,26"
          fill={`url(#${gradId})`}
          stroke={lime ? '#E4FF9E' : active ? '#B9EA45' : 'rgba(245,247,240,0.16)'}
          strokeWidth={active ? 2.6 : 1.5}
        />
      </svg>
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          color: lime ? '#0B0B0C' : '#B9EA45',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'translateY(-3px)',
        }}
      >
        {children}
      </div>
    </div>
  )
}

// 3D Layered Tilted Donut: ring fills smoothly while center number counts up
export function Donut3D({
  percentage,
  size = 500,
  delay = 0.1,
  children,
}: {
  percentage: number
  size?: number
  delay?: number
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  const r = 184
  const circ = 2 * Math.PI * r
  const dashOffset = circ * (1 - percentage / 100)

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: 1100,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 500 500"
        style={{
          position: 'absolute',
          inset: 0,
          transform: 'rotateX(22deg) rotateZ(-4deg)',
          filter: 'drop-shadow(0 32px 38px rgba(0, 0, 0, 0.72))',
        }}
      >
        <defs>
          <linearGradient id="donutLimeFace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D6FA7A" />
            <stop offset="100%" stopColor="#9CD42B" />
          </linearGradient>
        </defs>

        {[18, 12, 6].map((dy, idx) => (
          <g key={dy}>
            <circle
              cx="250"
              cy={250 + dy}
              r={r}
              fill="none"
              stroke={idx === 0 ? '#0D0E10' : '#141619'}
              strokeWidth="46"
            />
            <motion.circle
              cx="250"
              cy={250 + dy}
              r={r}
              fill="none"
              stroke={idx === 0 ? '#5A8010' : '#73A118'}
              strokeWidth="44"
              strokeLinecap="round"
              strokeDasharray={circ}
              initial={instant ? false : { strokeDashoffset: circ }}
              animate={{ strokeDashoffset: dashOffset }}
              transition={{ duration: instant ? 0 : MOTION.chart, delay: instant ? 0 : delay, ease: MOTION.ease }}
              transform={`rotate(-90 250 ${250 + dy})`}
            />
          </g>
        ))}

        <circle cx="250" cy="250" r={r} fill="none" stroke="#1E2023" strokeWidth="44" />
        <motion.circle
          cx="250"
          cy="250"
          r={r}
          fill="none"
          stroke="url(#donutLimeFace)"
          strokeWidth="44"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={instant ? false : { strokeDashoffset: circ }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: instant ? 0 : MOTION.chart, delay: instant ? 0 : delay, ease: MOTION.ease }}
          transform="rotate(-90 250 250)"
        />
      </svg>

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', marginTop: -10 }}>
        {children}
      </div>
    </div>
  )
}

// 3D Isometric Bar growing from baseline while number rises above it
export function IsoBar3D({
  heightPx,
  maxHeightPx = 380,
  value,
  label,
  sublabel,
  lime,
  show = true,
  delay = 0,
  width = 136,
}: {
  heightPx: number
  maxHeightPx?: number
  value: number
  label: string
  sublabel: string
  lime: boolean
  show?: boolean
  delay?: number
  width?: number
}) {
  const dX = 26
  const dY = 18
  const gradFront = lime ? 'isoFrontLime' : 'isoFrontDark'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: width + 66 }}>
      <div
        style={{
          height: maxHeightPx + 66,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
        }}
      >
        <Reveal show={show} delay={delay + 0.22} y={24}>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: lime ? '#B9EA45' : '#F5F7F0',
              letterSpacing: '-0.02em',
              marginBottom: 12,
            }}
          >
            {value}
          </div>
        </Reveal>
        <ChartBuild show={show} delay={delay} duration={MOTION.chart} origin="bottom">
          <svg
            width={width + dX + 6}
            height={heightPx + dY + 6}
            viewBox={`0 0 ${width + dX + 6} ${heightPx + dY + 6}`}
            style={{
              display: 'block',
              overflow: 'visible',
              filter: 'drop-shadow(0 18px 24px rgba(0, 0, 0, 0.65))',
            }}
          >
            <defs>
              <linearGradient id="isoFrontLime" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C8F45A" />
                <stop offset="100%" stopColor="#94CC26" />
              </linearGradient>
              <linearGradient id="isoFrontDark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A2D32" />
                <stop offset="100%" stopColor="#16181B" />
              </linearGradient>
            </defs>
            <polygon
              points={`2,${dY} ${dX + 2},2 ${width + dX + 2},2 ${width + 2},${dY}`}
              fill={lime ? '#DBFC84' : '#3A3E45'}
            />
            <polygon
              points={`2,${dY} ${width + 2},${dY} ${width + 2},${heightPx + dY} 2,${heightPx + dY}`}
              fill={`url(#${gradFront})`}
            />
            <polygon
              points={`${width + 2},${dY} ${width + dX + 2},2 ${width + dX + 2},${heightPx + 2} ${width + 2},${heightPx + dY}`}
              fill={lime ? '#75A118' : '#101114'}
            />
          </svg>
        </ChartBuild>
      </div>

      <div style={{ marginTop: 20, textAlign: 'center' }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: '#F5F7F0' }}>{label}</div>
        <div style={{ fontSize: 24, fontWeight: 500, color: '#A4AAA0', marginTop: 4 }}>
          {sublabel}
        </div>
      </div>
    </div>
  )
}

// Step Area Chart (Image #2): axes -> line draws -> markers follow -> arrowhead
export function AreaStepChart({
  series,
  checkpoints,
  minY,
  maxY,
  initialVal,
  formatVal,
}: {
  series: readonly (readonly [number, number])[]
  checkpoints: readonly { readonly iter: number; readonly val: number }[]
  minY: number
  maxY: number
  initialVal: number
  formatVal: (v: number, d?: number) => string
}) {
  const instant = useSlideInstant()
  const W = 1760
  const H = 500
  const padL = 132
  const padR = 80
  const padT = 84
  const padB = 72
  const baseY = H - padB

  const mapX = (iter: number) => padL + (iter / 100) * (W - padL - padR)
  const mapY = (val: number) => H - padB - ((val - minY) / (maxY - minY)) * (H - padT - padB)

  const lineD = series
    .map(([iter, val], idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(iter).toFixed(1)} ${mapY(val).toFixed(1)}`)
    .join(' ')
  const areaD = `${lineD} L ${mapX(100).toFixed(1)} ${baseY} L ${mapX(0).toFixed(1)} ${baseY} Z`

  const endX = mapX(100)
  const endY = mapY(series[series.length - 1][1])

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="areaStepGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9EA45" stopOpacity="0.44" />
          <stop offset="55%" stopColor="#B9EA45" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#B9EA45" stopOpacity="0" />
        </linearGradient>
        <filter id="areaLineGlow" x="-8%" y="-20%" width="116%" height="145%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 1. Axes & guides */}
      {[0.864, 0.868, 0.872].map((tick) => {
        const y = mapY(tick)
        return (
          <g key={tick}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke="rgba(245, 247, 240, 0.08)"
              strokeDasharray="5 7"
            />
            <text
              x={padL - 20}
              y={y + 8}
              textAnchor="end"
              fill="#A4AAA0"
              fontSize="24"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              {formatVal(tick, 3)}
            </text>
          </g>
        )
      })}

      {checkpoints.map((cp) => {
        const x = mapX(cp.iter)
        const y = mapY(cp.val)
        const cpDelay = 0.28 + (cp.iter / 100) * 1.62
        return (
          <g key={cp.iter}>
            <motion.line
              x1={x}
              y1={y}
              x2={x}
              y2={baseY}
              stroke="rgba(185, 234, 69, 0.24)"
              strokeWidth="2"
              initial={instant ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: instant ? 0 : 0.42, delay: instant ? 0 : cpDelay, ease: MOTION.ease }}
            />
            <text
              x={x}
              y={baseY + 42}
              textAnchor="middle"
              fill="#A4AAA0"
              fontSize="24"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              {cp.iter}
            </text>
          </g>
        )
      })}

      <text
        x={padL}
        y={baseY + 42}
        textAnchor="middle"
        fill="#A4AAA0"
        fontSize="24"
        fontWeight="600"
        fontFamily="Manrope, sans-serif"
      >
        0
      </text>
      <text
        x={padL - 20}
        y={baseY + 42}
        textAnchor="end"
        fill="#A4AAA0"
        fontSize="24"
        fontWeight="700"
        fontFamily="Manrope, sans-serif"
      >
        Iterasi
      </text>

      <line
        x1={padL}
        y1={baseY}
        x2={W - padR}
        y2={baseY}
        stroke="rgba(245, 247, 240, 0.2)"
        strokeWidth="2"
      />

      {/* 2. Gradient fill glides smoothly left-to-right in sync with the drawing step line */}
      <motion.path
        d={areaD}
        fill="url(#areaStepGrad)"
        initial={instant ? false : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.7 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        transition={{ duration: instant ? 0 : 1.75, delay: instant ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* 2. Step line draws smoothly over 1.75s */}
      <PathDraw
        d={lineD}
        show={true}
        stroke="#B9EA45"
        strokeWidth={6}
        delay={0.25}
        duration={1.75}
        filter="url(#areaLineGlow)"
      />

      {/* Arrowhead appears smoothly when line arrives at iter 100 */}
      <motion.path
        d={`M ${endX - 15} ${endY - 12} L ${endX + 7} ${endY} L ${endX - 15} ${endY + 12}`}
        fill="none"
        stroke="#B9EA45"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={instant ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: instant ? 0 : 0.35, delay: instant ? 0 : 1.92, ease: MOTION.ease }}
      />

      {/* Start marker */}
      <g>
        <circle
          cx={mapX(0)}
          cy={mapY(initialVal)}
          r="10"
          fill="#F5F7F0"
          stroke="#B9EA45"
          strokeWidth="5"
        />
        <rect
          x={mapX(0) - 4}
          y={mapY(initialVal) - 62}
          width="118"
          height="38"
          rx="10"
          fill="#17181A"
          stroke="rgba(185, 234, 69, 0.42)"
        />
        <text
          x={mapX(0) + 55}
          y={mapY(initialVal) - 34}
          textAnchor="middle"
          fill="#F5F7F0"
          fontSize="26"
          fontWeight="800"
          fontFamily="Manrope, sans-serif"
        >
          {formatVal(initialVal, 4)}
        </text>
      </g>

      {/* 3. White circular markers follow line proportionally */}
      {checkpoints.slice(0, 4).map((cp) => (
        <motion.circle
          key={cp.iter}
          cx={mapX(cp.iter)}
          cy={mapY(cp.val)}
          r="8.5"
          fill="#F5F7F0"
          stroke="#B9EA45"
          strokeWidth="4.5"
          initial={instant ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: instant ? 0 : 0.36,
            delay: instant ? 0 : 0.28 + (cp.iter / 100) * 1.62,
            ease: MOTION.ease,
          }}
        />
      ))}

      <motion.circle
        cx={endX}
        cy={endY}
        r="12"
        fill="#F5F7F0"
        stroke="#B9EA45"
        strokeWidth="6"
        initial={instant ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: instant ? 0 : 0.38, delay: instant ? 0 : 1.94, ease: MOTION.ease }}
      />
    </svg>
  )
}
