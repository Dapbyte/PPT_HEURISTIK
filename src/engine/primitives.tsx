import React, { createContext, useContext, useEffect, useRef } from 'react'
import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion'
import { MOTION } from './motionTokens'

const SlideMotionContext = createContext({ instant: false, disableMorph: false })

export function SlideMotionProvider({
  instant,
  disableMorph = false,
  children,
}: {
  instant: boolean
  disableMorph?: boolean
  children: React.ReactNode
}) {
  return (
    <SlideMotionContext.Provider value={{ instant, disableMorph }}>
      {children}
    </SlideMotionContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSlideInstant() {
  return useContext(SlideMotionContext).instant
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDisableMorph() {
  return useContext(SlideMotionContext).disableMorph
}

// (1) Reveal & (13) Entrance — GPU transform + opacity only
export function Reveal({
  show = true,
  delay = 0,
  duration = MOTION.info,
  y = 18,
  x = 0,
  className,
  style,
  children,
}: {
  show?: boolean
  delay?: number
  duration?: number
  y?: number
  x?: number
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  return (
    <motion.div
      className={className}
      style={style}
      initial={instant ? false : { opacity: 0, x, y }}
      animate={
        show
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, x: instant ? 0 : x, y: instant ? 0 : y }
      }
      transition={{ duration: instant ? 0 : duration, delay: show && !instant ? delay : 0, ease: MOTION.ease }}
    >
      {children}
    </motion.div>
  )
}

// (2) Highlight & Dim others
export function HighlightDim({
  active,
  dimmed,
  scale = 1.03,
  className,
  style,
  children,
}: {
  active: boolean
  dimmed: boolean
  scale?: number
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  return (
    <motion.div
      className={className}
      style={style}
      animate={{
        opacity: dimmed ? 0.45 : 1,
        scale: active && !instant ? scale : 1,
      }}
      transition={{ duration: instant ? 0 : MOTION.node, ease: MOTION.ease }}
    >
      {children}
    </motion.div>
  )
}

// (3) Replace / Swap
export function ReplaceSwap({
  activeKey,
  className,
  style,
  children,
}: {
  activeKey: string
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeKey}
        className={className}
        style={style}
        initial={instant ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: instant ? 0 : -14 }}
        transition={{ duration: instant ? 0 : MOTION.node, ease: MOTION.ease }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

// (4) Accordion — GPU transform + opacity (avoids animating layout height)
export function AccordionStep({
  open = true,
  delay = 0,
  children,
}: {
  open?: boolean
  delay?: number
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  return (
    <motion.div
      initial={instant ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: open ? 1 : 0, y: open ? 0 : -8 }}
      transition={{ duration: instant ? 0 : MOTION.info, delay: open && !instant ? delay : 0, ease: MOTION.ease }}
    >
      {children}
    </motion.div>
  )
}

// (5) Zoom / Pan
export function ZoomPan({
  scale = 1,
  x = 0,
  y = 0,
  className,
  style,
  children,
}: {
  scale?: number
  x?: number
  y?: number
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  return (
    <motion.div
      className={className}
      style={{ transformOrigin: '50% 50%', ...style }}
      animate={instant ? { scale: 1, x: 0, y: 0 } : { scale, x, y }}
      transition={{ duration: MOTION.node, ease: MOTION.ease }}
    >
      {children}
    </motion.div>
  )
}

// (6) Pass-through inline wrapper (MorphLayer removed for clean, bug-free slide isolation)
export function Morph({
  className,
  style,
  children,
}: {
  layoutId?: string
  managedByLayer?: boolean
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  return (
    <span className={className} style={{ display: 'inline-block', ...style }}>
      {children}
    </span>
  )
}

// (7) Before / After wipe reveal (opacity + transform only)
export function BeforeAfter({
  showAfter = true,
  delay = 0.55,
  before,
  after,
}: {
  showAfter?: boolean
  delay?: number
  before: React.ReactNode
  after: React.ReactNode
}) {
  const instant = useSlideInstant()
  return (
    <div style={{ position: 'relative' }}>
      <motion.div
        initial={instant ? false : { opacity: 1 }}
        animate={{ opacity: showAfter ? 0 : 1 }}
        transition={{ duration: instant ? 0 : 0.3, delay: showAfter && !instant ? delay : 0, ease: MOTION.ease }}
      >
        {before}
      </motion.div>
      <motion.div
        style={{ position: 'absolute', inset: 0 }}
        initial={instant ? false : { opacity: 0, x: 18 }}
        animate={{ opacity: showAfter ? 1 : 0, x: showAfter ? 0 : 18 }}
        transition={{ duration: instant ? 0 : MOTION.node, delay: showAfter && !instant ? delay : 0, ease: MOTION.ease }}
      >
        {after}
      </motion.div>
    </div>
  )
}

// (8) SVG Path Drawing — easeInOut
export function PathDraw({
  d,
  show = true,
  stroke = '#B9EA45',
  strokeWidth = 4,
  delay = 0,
  duration = MOTION.segment,
  filter,
  strokeDasharray,
}: {
  d: string
  show?: boolean
  stroke?: string
  strokeWidth?: number
  delay?: number
  duration?: number
  filter?: string
  strokeDasharray?: string
}) {
  const instant = useSlideInstant()
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={strokeDasharray}
      filter={filter}
      initial={instant ? false : { pathLength: 0, opacity: 0.4 }}
      animate={{
        pathLength: show ? 1 : 0,
        opacity: show ? 1 : 0,
      }}
      transition={{ duration: instant ? 0 : duration, delay: show && !instant ? delay : 0, ease: MOTION.easeLine }}
    />
  )
}

// (9) Chart Build — 900ms GPU scale from baseline
export function ChartBuild({
  show = true,
  delay = 0,
  duration = MOTION.chart,
  origin = 'bottom',
  className,
  style,
  children,
}: {
  show?: boolean
  delay?: number
  duration?: number
  origin?: 'bottom' | 'left' | 'center'
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  const hidden =
    origin === 'bottom'
      ? { scaleY: 0, opacity: 0 }
      : origin === 'left'
        ? { scaleX: 0, opacity: 0 }
        : { scale: 0.88, opacity: 0 }
  return (
    <motion.div
      className={className}
      style={{
        transformOrigin:
          origin === 'bottom' ? '50% 100%' : origin === 'left' ? '0% 50%' : '50% 50%',
        willChange: 'transform, opacity',
        ...style,
      }}
      initial={instant ? false : hidden}
      animate={show ? { scaleX: 1, scaleY: 1, scale: 1, opacity: 1 } : instant ? { opacity: 0 } : hidden}
      transition={{ duration: instant ? 0 : duration, delay: show && !instant ? delay : 0, ease: MOTION.ease }}
    >
      {children}
    </motion.div>
  )
}

// (11) Zero-rerender MotionValue Counter
export function Counter({
  from = 0,
  to,
  active = true,
  delayMs = 0,
  decimals = 2,
  suffix = '',
  durationMs = MOTION.chart * 1000,
}: {
  from?: number
  to: number
  active?: boolean
  delayMs?: number
  decimals?: number
  suffix?: string
  durationMs?: number
}) {
  const instant = useSlideInstant()
  const mv = useMotionValue(instant || !active ? (active ? to : from) : from)
  const ref = useRef<HTMLSpanElement | null>(null)

  const formatNum = (v: number) =>
    (decimals === 0 ? Math.round(v).toLocaleString('id-ID') : v.toFixed(decimals).replace('.', ',')) +
    suffix

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!active) {
      mv.set(from)
      el.textContent = formatNum(from)
      return
    }
    if (instant) {
      mv.set(to)
      el.textContent = formatNum(to)
      return
    }
    mv.set(from)
    el.textContent = formatNum(from)
    const unsub = mv.on('change', (latest) => {
      if (ref.current) ref.current.textContent = formatNum(latest)
    })
    const controls = animate(mv, to, {
      duration: durationMs / 1000,
      delay: delayMs / 1000,
      ease: MOTION.ease,
    })
    return () => {
      unsub()
      controls.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, delayMs, durationMs, from, instant, to, decimals, suffix])

  return <span ref={ref}>{formatNum(active ? (instant ? to : from) : from)}</span>
}

// (12) Spotlight focus frame (GPU transform + opacity)
export function Spotlight({
  active = true,
  delay = 1.25,
  x,
  y,
  w,
  h,
  radius = 24,
}: {
  active?: boolean
  delay?: number
  x: number
  y: number
  w: number
  h: number
  radius?: number
}) {
  const instant = useSlideInstant()
  return (
    <motion.div
      initial={instant ? false : { opacity: 0, scale: 0.96 }}
      animate={{
        opacity: active ? 1 : 0,
        scale: active ? 1 : 0.96,
      }}
      transition={{ duration: instant ? 0 : MOTION.node, delay: active && !instant ? delay : 0, ease: MOTION.ease }}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: radius,
        border: '2px solid rgba(185, 234, 69, 0.72)',
        boxShadow: '0 0 36px rgba(185, 234, 69, 0.22), inset 0 0 24px rgba(185, 234, 69, 0.08)',
        pointerEvents: 'none',
        zIndex: 18,
      }}
    />
  )
}

// (15) Emphasis (GPU transform only)
export function Emphasis({
  active = true,
  delay = 1.25,
  mode = 'pulse',
  children,
}: {
  active?: boolean
  delay?: number
  mode?: 'pulse' | 'shake' | 'color'
  children: React.ReactNode
}) {
  const instant = useSlideInstant()
  if (instant) return <>{children}</>
  const anim = !active
    ? {}
    : mode === 'shake'
      ? { x: [0, -6, 6, -4, 4, 0] }
      : { scale: [1, 1.04, 1] }
  return (
    <motion.div animate={anim} transition={{ duration: 0.5, delay, ease: MOTION.ease }}>
      {children}
    </motion.div>
  )
}

// (17) Text Reveal per word
export function TextReveal({
  text,
  show = true,
  delay = 0,
}: {
  text: string
  show?: boolean
  delay?: number
}) {
  const instant = useSlideInstant()
  const words = text.split(' ')
  return (
    <>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
          initial={instant ? false : { opacity: 0, y: 12 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: instant ? 0 : 12 }}
          transition={{
            duration: instant ? 0 : MOTION.info,
            delay: show && !instant ? delay + idx * 0.05 : 0,
            ease: MOTION.ease,
          }}
        >
          {word}
        </motion.span>
      ))}
    </>
  )
}
