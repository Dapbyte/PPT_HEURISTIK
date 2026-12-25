import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  ChevronDown,
  FileText,
  Grid2x2,
  Maximize2,
  MonitorPlay,
  Pause,
  Play,
  RotateCcw,
  Timer as TimerIcon,
} from 'lucide-react'
import type { SlideMeta } from '../data/deckData'
import { SlideMotionProvider } from './primitives'
import { getSlideVariants } from './transitions'

export interface SlideEntry {
  meta: SlideMeta
  component: React.ComponentType<{ step: number }>
}

const CHANNEL_NAME = 'fp-deck-v2-sync'
const STORAGE_KEY = 'fp-deck-v2-state'
const MOTION_KEY = 'fp-deck-motion-off'

function getSlideAnimMs(slideNumber: number) {
  if (slideNumber === 3 || slideNumber === 9 || slideNumber === 11) return 3200
  if (slideNumber === 14) return 2750
  return 1250
}

function parseUrlState(slides: SlideEntry[]) {
  const search = new URLSearchParams(window.location.search)
  const hash = window.location.hash.replace(/^#/, '')
  const params = new URLSearchParams(hash)
  const slideNum = Number(params.get('slide'))
  const stepNum = Number(params.get('step'))
  const instantFlag = params.get('instant') === '1'
  const presentFlag = search.get('present') === '1' || params.get('present') === '1'
  const idx = slides.findIndex((s) => s.meta.number === slideNum)
  const safeIdx = idx >= 0 ? idx : 0
  const maxStep = slides[safeIdx].meta.steps - 1
  const safeStep = Number.isFinite(stepNum) ? Math.max(0, Math.min(maxStep, stepNum)) : 0
  return { slideIdx: safeIdx, step: safeStep, instant: instantFlag, presenting: presentFlag }
}

function ScaledStage({
  width,
  height,
  children,
}: {
  width: number
  height: number
  children: React.ReactNode
}) {
  const scale = Math.min(width / 1920, height / 1080)
  return (
    <div
      style={{
        position: 'relative',
        width: 1920 * scale,
        height: 1080 * scale,
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      <div
        className="slide-stage"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

// Memoized static thumbnail strip using real slide components with isolated layoutId
const ThumbnailStrip = memo(function ThumbnailStrip({
  slides,
  activeIdx,
  onSelect,
}: {
  slides: SlideEntry[]
  activeIdx: number
  onSelect: (idx: number) => void
}) {
  const activeRef = useRef<HTMLButtonElement | null>(null)
  const stripRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [activeIdx])

  const thumbScale = 156 / 1920

  return (
    <SlideMotionProvider instant={true}>
      <div className="workspace-thumbs-wrap">
          <div
            ref={stripRef}
            className="workspace-thumbs custom-scroll"
            data-testid="thumbnail-strip"
            onWheel={(e) => {
              if (!stripRef.current) return
              if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                stripRef.current.scrollLeft += e.deltaY
              }
            }}
          >
            {slides.map((entry, idx) => {
              const Comp = entry.component
              const isActive = idx === activeIdx
              return (
                <button
                  key={entry.meta.id}
                  ref={isActive ? activeRef : null}
                  type="button"
                  className={`thumb-btn ${isActive ? 'active' : ''}`}
                  onClick={() => onSelect(idx)}
                  title={`Slide ${entry.meta.number}: ${entry.meta.title}`}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      width: 1920,
                      height: 1080,
                      transform: `scale(${thumbScale})`,
                      transformOrigin: 'top left',
                      pointerEvents: 'none',
                    }}
                  >
                    <Comp step={0} />
                  </div>
                  <span className="thumb-num">{entry.meta.number}</span>
                </button>
              )
            })}
          </div>
        </div>
      </SlideMotionProvider>
  )
})

export function Deck({ slides }: { slides: SlideEntry[] }) {
  const isPresenter = useMemo(
    () => new URLSearchParams(window.location.search).get('presenter') === '1',
    [],
  )

  const initial = useMemo(() => parseUrlState(slides), [slides])
  const [slideIdx, setSlideIdx] = useState(initial.slideIdx)
  const [step, setStep] = useState(initial.step)
  const [dir, setDir] = useState(1)
  const [instant, setInstant] = useState(initial.instant)
  const [presenting, setPresenting] = useState(initial.presenting)
  const [showProgress, setShowProgress] = useState(false)
  const [cursorHidden, setCursorHidden] = useState(false)
  const [motionOff, setMotionOff] = useState(() => {
    try {
      return localStorage.getItem(MOTION_KEY) === '1'
    } catch {
      return false
    }
  })

  // Canva workspace UI states
  const [menuOpen, setMenuOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [timerOpen, setTimerOpen] = useState(false)
  const [zoomPct, setZoomPct] = useState(100)
  const [overview, setOverview] = useState(false)
  const [jumpBuf, setJumpBuf] = useState('')
  const [viewport, setViewport] = useState({ w: window.innerWidth, h: window.innerHeight })
  const [elapsed, setElapsed] = useState(0)
  const [timerRunning, setTimerRunning] = useState(isPresenter)

  const animatingRef = useRef(!initial.instant && !motionOff)
  const animTimerRef = useRef<number | null>(null)
  const cursorTimerRef = useRef<number | null>(null)
  const jumpTimerRef = useRef<number | null>(null)
  const channelRef = useRef<BroadcastChannel | null>(null)

  const current = slides[slideIdx]
  const nextSlide = slides[slideIdx + 1]

  const startEntranceTimer = useCallback(
    (isInstant: boolean, targetSlideNum: number) => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current)
      if (isInstant || motionOff) {
        animatingRef.current = false
        return
      }
      animatingRef.current = true
      animTimerRef.current = window.setTimeout(() => {
        animatingRef.current = false
      }, getSlideAnimMs(targetSlideNum))
    },
    [motionOff],
  )

  useEffect(() => {
    startEntranceTimer(initial.instant, slides[initial.slideIdx].meta.number)
    return () => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current)
    }
  }, [initial.instant, initial.slideIdx, slides, startEntranceTimer])

  const broadcastState = useCallback(
    (nextIdx: number, nextStep: number, nextDir: number, isPres: boolean) => {
      const payload = { slideIdx: nextIdx, step: nextStep, dir: nextDir, ts: Date.now() }
      try {
        channelRef.current?.postMessage(payload)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      } catch {
        // Ignore storage errors
      }
      if (!isPresenter) {
        const num = slides[nextIdx].meta.number
        const suffix = isPres ? '&present=1' : ''
        window.history.replaceState(null, '', `#slide=${num}&step=${nextStep}${suffix}`)
      }
    },
    [isPresenter, slides],
  )

  const goTo = useCallback(
    (targetIdx: number, targetStep = 0, forceDir?: number) => {
      const clampedIdx = Math.max(0, Math.min(slides.length - 1, targetIdx))
      const clampedStep = Math.max(0, Math.min(slides[clampedIdx].meta.steps - 1, targetStep))
      const nextDir = forceDir ?? (clampedIdx >= slideIdx ? 1 : -1)
      const isBack = nextDir < 0
      setDir(nextDir)
      setSlideIdx(clampedIdx)
      setStep(clampedStep)
      setInstant(isBack || motionOff)
      startEntranceTimer(isBack || motionOff, slides[clampedIdx].meta.number)
      broadcastState(clampedIdx, clampedStep, nextDir, presenting)
    },
    [broadcastState, motionOff, presenting, slideIdx, slides, startEntranceTimer],
  )

  const next = useCallback(() => {
    if (animatingRef.current && !instant && !motionOff) {
      animatingRef.current = false
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current)
      setInstant(true)
      return
    }
    if (step < current.meta.steps - 1) {
      const ns = step + 1
      setStep(ns)
      setInstant(motionOff)
      broadcastState(slideIdx, ns, 1, presenting)
    } else if (slideIdx < slides.length - 1) {
      goTo(slideIdx + 1, 0, 1)
    }
  }, [broadcastState, current.meta.steps, goTo, instant, motionOff, presenting, slideIdx, slides.length, step])

  const prev = useCallback(() => {
    if (step > 0) {
      const ps = step - 1
      setStep(ps)
      setInstant(true)
      broadcastState(slideIdx, ps, -1, presenting)
    } else if (slideIdx > 0) {
      const prevLastStep = slides[slideIdx - 1].meta.steps - 1
      goTo(slideIdx - 1, prevLastStep, -1)
    }
  }, [broadcastState, goTo, presenting, slideIdx, slides, step])

  const enterPresentation = useCallback(
    (requestFs: boolean) => {
      setMenuOpen(false)
      setPresenting(true)
      setCursorHidden(false)
      setInstant(motionOff)
      startEntranceTimer(motionOff, slides[slideIdx].meta.number)
      broadcastState(slideIdx, step, 1, true)
      if (requestFs && !document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {})
      }
    },
    [broadcastState, motionOff, slideIdx, slides, startEntranceTimer, step],
  )

  const exitPresentation = useCallback(() => {
    setPresenting(false)
    setCursorHidden(false)
    broadcastState(slideIdx, step, 1, false)
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [broadcastState, slideIdx, step])

  const openPresenter = useCallback(() => {
    setMenuOpen(false)
    const url = new URL(window.location.href)
    url.searchParams.set('presenter', '1')
    url.hash = `#slide=${current.meta.number}&step=${step}`
    window.open(url.toString(), 'fp-presenter-view', 'width=1280,height=760')
  }, [current.meta.number, step])

  const toggleMotion = useCallback(() => {
    setMotionOff((prevOff) => {
      const nextOff = !prevOff
      try {
        localStorage.setItem(MOTION_KEY, nextOff ? '1' : '0')
      } catch {
        // Ignore storage error
      }
      if (nextOff) setInstant(true)
      return nextOff
    })
  }, [])

  // Hide cursor after 2s of stillness in Presentation Mode
  useEffect(() => {
    if (!presenting) return
    const resetCursor = () => {
      setCursorHidden(false)
      if (cursorTimerRef.current) window.clearTimeout(cursorTimerRef.current)
      cursorTimerRef.current = window.setTimeout(() => setCursorHidden(true), 2000)
    }
    resetCursor()
    window.addEventListener('mousemove', resetCursor)
    return () => {
      window.removeEventListener('mousemove', resetCursor)
      if (cursorTimerRef.current) window.clearTimeout(cursorTimerRef.current)
    }
  }, [presenting])

  // Sync across tabs (BroadcastChannel + storage fallback)
  useEffect(() => {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(CHANNEL_NAME)
      channelRef.current = ch
      ch.onmessage = (ev) => {
        const d = ev.data
        if (typeof d?.slideIdx === 'number' && typeof d?.step === 'number') {
          setDir(d.dir ?? 1)
          setSlideIdx(d.slideIdx)
          setStep(d.step)
          setInstant((d.dir ?? 1) < 0)
        }
      }
      return () => ch.close()
    }
  }, [])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return
      try {
        const d = JSON.parse(e.newValue)
        if (typeof d?.slideIdx === 'number' && typeof d?.step === 'number') {
          setDir(d.dir ?? 1)
          setSlideIdx(d.slideIdx)
          setStep(d.step)
          setInstant((d.dir ?? 1) < 0)
        }
      } catch {
        // Ignore malformed payload
      }
    }
    const onHashChange = () => {
      const parsed = parseUrlState(slides)
      setSlideIdx(parsed.slideIdx)
      setStep(parsed.step)
      setPresenting(parsed.presenting)
      setInstant(parsed.instant || motionOff)
      startEntranceTimer(parsed.instant || motionOff, slides[parsed.slideIdx].meta.number)
    }
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight })
    const onVisibility = () => {
      // Prevent sticky/frozen mid-animation state when returning from another browser tab
      if (!document.hidden && animatingRef.current) {
        animatingRef.current = false
        if (animTimerRef.current) window.clearTimeout(animTimerRef.current)
        setInstant(true)
      }
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [motionOff, slides, startEntranceTimer])

  // Timer tick (shared by Presenter View and Workspace Timer)
  useEffect(() => {
    if (!timerRunning) return
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [timerRunning])

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault()
        setJumpBuf((buf) => (buf + e.key).slice(0, 3))
        if (jumpTimerRef.current) window.clearTimeout(jumpTimerRef.current)
        jumpTimerRef.current = window.setTimeout(() => setJumpBuf(''), 2500)
        return
      }

      if (e.key === 'Enter' && jumpBuf) {
        e.preventDefault()
        const num = Number(jumpBuf)
        const byNumber = slides.findIndex((s) => s.meta.number === num)
        if (byNumber >= 0) {
          goTo(byNumber, 0, 1)
        } else if (num >= 1 && num <= slides.length) {
          goTo(num - 1, 0, 1)
        }
        setJumpBuf('')
        return
      }

      if (e.key === 'Escape') {
        if (overview) {
          setOverview(false)
        } else if (menuOpen) {
          setMenuOpen(false)
        } else if (presenting) {
          exitPresentation()
        }
        setJumpBuf('')
        return
      }

      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault()
        setOverview((v) => !v)
        return
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        if (presenting) exitPresentation()
        else enterPresentation(true)
        return
      }

      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault()
        if (!isPresenter) openPresenter()
        return
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault()
        toggleMotion()
        return
      }

      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault()
        setShowProgress((v) => !v)
        return
      }

      if (overview) return

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        next()
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        prev()
      } else if (e.key === 'Home') {
        e.preventDefault()
        goTo(0, 0, -1)
      } else if (e.key === 'End') {
        e.preventDefault()
        const last = slides.length - 1
        goTo(last, slides[last].meta.steps - 1, -1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    enterPresentation,
    exitPresentation,
    goTo,
    isPresenter,
    jumpBuf,
    menuOpen,
    next,
    openPresenter,
    overview,
    presenting,
    prev,
    slides,
    toggleMotion,
  ])

  const totalSteps = useMemo(() => slides.reduce((acc, s) => acc + s.meta.steps, 0), [slides])
  const completedSteps = useMemo(() => {
    let sum = 0
    for (let i = 0; i < slideIdx; i++) sum += slides[i].meta.steps
    return sum + step + 1
  }, [slideIdx, slides, step])
  const progressPct = (completedSteps / totalSteps) * 100

  const SlideComp = current.component
  const NextComp = nextSlide?.component
  const mins = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const secs = String(elapsed % 60).padStart(2, '0')

  const variants = getSlideVariants(current.meta.transition, motionOff || instant)

  // 1. PRESENTER VIEW (?presenter=1)
  if (isPresenter) {
    return (
      <MotionConfig reducedMotion="always">
        <SlideMotionProvider instant={true}>
          <div className="presenter-layout">
            <div
              style={{
                gridColumn: '1 / -1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="lime-bubble" style={{ padding: '6px 14px', fontSize: 13 }}>
                  PRESENTER VIEW
                </span>
                <span style={{ fontSize: 18, fontWeight: 700 }}>
                  Slide {current.meta.number} · {current.meta.title}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    fontVariantNumeric: 'tabular-nums',
                    fontSize: 22,
                    fontWeight: 800,
                    color: 'var(--lime)',
                  }}
                >
                  {mins}:{secs}
                </span>
                <button
                  type="button"
                  className="bar-btn"
                  onClick={() => setTimerRunning((r) => !r)}
                >
                  {timerRunning ? 'Jeda' : 'Lanjut'}
                </button>
                <button type="button" className="bar-btn" onClick={() => setElapsed(0)}>
                  Reset
                </button>
              </div>
            </div>

            <div className="presenter-panel">
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--lime)' }}>SLIDE AKTIF</div>
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#060607',
                  borderRadius: 12,
                  overflow: 'hidden',
                }}
              >
                <ScaledStage width={Math.min(760, viewport.w * 0.52)} height={440}>
                  <SlideComp step={step} />
                </ScaledStage>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="presenter-panel" style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
                  SLIDE BERIKUTNYA
                </div>
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#060607',
                    borderRadius: 12,
                    overflow: 'hidden',
                  }}
                >
                  {NextComp ? (
                    <ScaledStage width={Math.min(440, viewport.w * 0.32)} height={250}>
                      <NextComp step={0} />
                    </ScaledStage>
                  ) : (
                    <span style={{ color: 'var(--muted)', fontSize: 16 }}>Akhir presentasi</span>
                  )}
                </div>
              </div>

              <div className="presenter-panel" style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--lime)' }}>
                  CATATAN SPEAKER
                </div>
                <div
                  className="custom-scroll"
                  style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}
                >
                  {current.meta.notes.map((note) => (
                    <div
                      key={note}
                      style={{
                        padding: '10px 14px',
                        borderRadius: 10,
                        background: 'rgba(185, 234, 69, 0.1)',
                        color: 'var(--text)',
                        fontSize: 15,
                        lineHeight: 1.45,
                      }}
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{
                gridColumn: '1 / -1',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{ color: 'var(--muted)', fontSize: 14 }}>
                Sinkron aktif · Gunakan ← / → / Space / PageUp / PageDown
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="bar-btn" onClick={prev}>
                  ← Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={next}
                  style={{
                    background: 'var(--lime)',
                    color: 'var(--ink)',
                    border: 'none',
                    borderRadius: 10,
                    padding: '8px 20px',
                    fontFamily: 'var(--font)',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Berikutnya →
                </button>
              </div>
            </div>
          </div>
        </SlideMotionProvider>
      </MotionConfig>
    )
  }

  // Shared Overview Grid modal (G)
  const overviewModal = (
    <AnimatePresence>
      {overview && (
        <motion.div
          className="overview-overlay custom-scroll"
          data-testid="overview-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: 32, fontWeight: 800 }}>Pilih Slide</h2>
            <button
              type="button"
              onClick={() => setOverview(false)}
              style={{
                background: 'var(--surface)',
                color: 'var(--text)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '10px 18px',
                fontFamily: 'var(--font)',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Tutup (Esc / G)
            </button>
          </div>
          <div className="overview-grid">
            {slides.map((s, i) => (
              <button
                key={s.meta.id}
                type="button"
                className={`overview-card ${i === slideIdx ? 'active' : ''}`}
                onClick={() => {
                  goTo(i, 0, i >= slideIdx ? 1 : -1)
                  setOverview(false)
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: 'var(--lime)' }}>
                    SLIDE {String(s.meta.number).padStart(2, '0')}
                  </span>
                  <span style={{ color: 'var(--muted)' }}>{s.meta.chapter}</span>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{s.meta.title}</div>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  // 2. PURE PRESENTATION MODE (Zero buttons, zero toolbar, cursor hides after 2s, L toggles progress bar)
  if (presenting) {
    return (
      <MotionConfig reducedMotion={motionOff ? 'always' : 'never'}>
        <SlideMotionProvider instant={instant || motionOff}>
          <div
            className={`deck-viewport ${cursorHidden ? 'cursor-hidden' : ''}`}
            data-testid="presentation-mode"
            onClick={() => {
              if (!overview) next()
            }}
          >
            <ScaledStage width={viewport.w} height={viewport.h}>
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={current.meta.id}
                  data-slide-num={current.meta.number}
                  custom={dir}
                  variants={variants}
                  initial={instant || motionOff ? false : 'enter'}
                  animate="center"
                  exit="exit"
                  style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d' }}
                >
                  <SlideComp step={step} />
                </motion.div>
              </AnimatePresence>
            </ScaledStage>

            {showProgress && (
              <div className="deck-progress-track" data-testid="progress-bar" aria-hidden="true">
                <div className="deck-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            )}

            {jumpBuf && (
              <div className="jump-toast" data-testid="jump-toast">
                Ke slide #{jumpBuf} ↵
              </div>
            )}

            {overviewModal}
          </div>
        </SlideMotionProvider>
      </MotionConfig>
    )
  }

  // 3. DEFAULT WORKSPACE VIEW (Canva-style layout, dark lime-hitam theme, no edit sidebar)
  const chromeHeight = 56 + 112 + 44 + (notesOpen ? 104 : 0) + 44
  const availW = Math.max(480, viewport.w - 64)
  const availH = Math.max(270, viewport.h - chromeHeight)
  const fitScale = Math.min(availW / 1920, availH / 1080)
  const appliedW = Math.round(1920 * fitScale * (zoomPct / 100))
  const appliedH = Math.round(1080 * fitScale * (zoomPct / 100))

  return (
    <MotionConfig reducedMotion={motionOff ? 'always' : 'never'}>
      <div
        className="workspace-shell"
        data-testid="workspace-view"
        onClick={() => {
          if (menuOpen) setMenuOpen(false)
        }}
      >
        {/* Top bar */}
        <header className="workspace-topbar">
          <div className="workspace-title">Final Project · Klasifikasi Lesi Kulit</div>

          <div className="present-split" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="present-main-btn"
              data-testid="btn-present"
              onClick={() => enterPresentation(true)}
            >
              <Play size={16} fill="currentColor" />
              Tampilkan
            </button>
            <button
              type="button"
              className="present-drop-btn"
              data-testid="btn-present-menu"
              aria-label="Opsi tampilkan"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <ChevronDown size={16} />
            </button>

            {menuOpen && (
              <div className="present-menu" data-testid="present-dropdown">
                <button type="button" onClick={() => enterPresentation(true)}>
                  <Maximize2 size={16} />
                  Layar penuh
                </button>
                <button type="button" onClick={openPresenter}>
                  <MonitorPlay size={16} />
                  Tampilan presenter
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Center active slide workspace */}
        <main className="workspace-stage-area">
          <SlideMotionProvider instant={instant || motionOff}>
            <div className="workspace-slide-frame" style={{ width: appliedW, height: appliedH }}>
              <ScaledStage width={appliedW} height={appliedH}>
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={current.meta.id}
                    data-slide-num={current.meta.number}
                    custom={dir}
                    variants={variants}
                    initial={instant || motionOff ? false : 'enter'}
                    animate="center"
                    exit="exit"
                    style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d' }}
                  >
                    <SlideComp step={step} />
                  </motion.div>
                </AnimatePresence>
              </ScaledStage>
            </div>
          </SlideMotionProvider>
        </main>

        {/* Collapsible Speaker Notes drawer */}
        {notesOpen && (
          <div className="workspace-notes-drawer custom-scroll" data-testid="notes-drawer">
            <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--lime)', marginBottom: 6 }}>
              CATATAN SLIDE {current.meta.number}
            </div>
            {current.meta.notes.map((n) => (
              <p key={n} style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.45 }}>
                {n}
              </p>
            ))}
          </div>
        )}

        {/* Bottom scrollable numbered thumbnail strip */}
        <ThumbnailStrip
          slides={slides}
          activeIdx={slideIdx}
          onSelect={(idx) => goTo(idx, 0, idx >= slideIdx ? 1 : -1)}
        />

        {/* Bottom-most control bar */}
        <footer className="workspace-bottombar">
          <div className="bottom-group">
            <button
              type="button"
              className={`bar-btn ${notesOpen ? 'active' : ''}`}
              data-testid="btn-notes"
              onClick={() => setNotesOpen((v) => !v)}
            >
              <FileText size={15} />
              Catatan
            </button>

            <button
              type="button"
              className={`bar-btn ${timerOpen ? 'active' : ''}`}
              data-testid="btn-timer"
              onClick={() => {
                setTimerOpen((v) => !v)
                if (!timerOpen && elapsed === 0) setTimerRunning(true)
              }}
            >
              <TimerIcon size={15} />
              {timerOpen ? `${mins}:${secs}` : 'Timer'}
            </button>

            {timerOpen && (
              <>
                <button
                  type="button"
                  className="bar-btn"
                  aria-label="Jeda atau lanjut timer"
                  onClick={() => setTimerRunning((r) => !r)}
                >
                  {timerRunning ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button
                  type="button"
                  className="bar-btn"
                  aria-label="Reset timer"
                  onClick={() => setElapsed(0)}
                >
                  <RotateCcw size={14} />
                </button>
              </>
            )}
          </div>

          <div className="bottom-group">
            <input
              type="range"
              min={50}
              max={130}
              value={zoomPct}
              aria-label="Zoom slide"
              className="zoom-slider"
              data-testid="zoom-slider"
              onChange={(e) => setZoomPct(Number(e.target.value))}
            />
            <button
              type="button"
              className="bar-btn"
              title="Reset zoom ke 100%"
              onClick={() => setZoomPct(100)}
            >
              {zoomPct}%
            </button>

            <span data-testid="page-counter" style={{ color: 'var(--text)', fontWeight: 700 }}>
              {current.meta.number}/{slides.length}
            </span>

            <button
              type="button"
              className="bar-btn"
              data-testid="btn-grid"
              title="Grid view (G)"
              onClick={() => setOverview(true)}
            >
              <Grid2x2 size={16} />
            </button>

            <button
              type="button"
              className="bar-btn"
              data-testid="btn-fullscreen"
              title="Layar penuh (F)"
              onClick={() => enterPresentation(true)}
            >
              <Maximize2 size={15} />
            </button>
          </div>
        </footer>

        {jumpBuf && (
          <div className="jump-toast" data-testid="jump-toast">
            Ke slide #{jumpBuf} ↵
          </div>
        )}

        {overviewModal}
      </div>
    </MotionConfig>
  )
}
