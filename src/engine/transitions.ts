import type { Variants } from 'framer-motion'
import type { TransitionKind } from '../data/deckData'
import { MOTION } from './motionTokens'

// Default Morph-friendly transition: no full-screen black fade, GPU transform + opacity only
export function getSlideVariants(kind: TransitionKind, instant: boolean): Variants {
  if (instant) {
    return {
      enter: { opacity: 1, x: 0, scale: 1 },
      center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0 } },
      exit: { opacity: 0, transition: { duration: 0 } },
    }
  }

  switch (kind) {
    case 'cube':
      return {
        enter: (dir: number) => ({ x: dir >= 0 ? 72 : -72, scale: 0.985, opacity: 0 }),
        center: {
          x: 0,
          scale: 1,
          opacity: 1,
          transition: { duration: MOTION.slide, ease: MOTION.ease },
        },
        exit: (dir: number) => ({
          x: dir >= 0 ? -56 : 56,
          scale: 0.99,
          opacity: 0,
          transition: { duration: MOTION.slide * 0.72, ease: MOTION.ease },
        }),
      }
    case 'zoom':
      return {
        enter: (dir: number) => ({ scale: dir >= 0 ? 0.96 : 1.03, opacity: 0 }),
        center: {
          scale: 1,
          opacity: 1,
          transition: { duration: MOTION.slide, ease: MOTION.ease },
        },
        exit: (dir: number) => ({
          scale: dir >= 0 ? 1.03 : 0.96,
          opacity: 0,
          transition: { duration: MOTION.slide * 0.7, ease: MOTION.ease },
        }),
      }
    case 'push':
    case 'wipe':
    case 'fade':
    default:
      return {
        enter: (dir: number) => ({ x: dir >= 0 ? 44 : -44, opacity: 0 }),
        center: {
          x: 0,
          opacity: 1,
          transition: { duration: MOTION.slide, ease: MOTION.ease },
        },
        exit: (dir: number) => ({
          x: dir >= 0 ? -36 : 36,
          opacity: 0,
          transition: { duration: MOTION.slide * 0.68, ease: MOTION.ease },
        }),
      }
  }
}
