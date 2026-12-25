import { ASSETS } from '../assets'
import { Reveal, TextReveal } from '../engine/primitives'

export function Slide21Thanks() {
  return (
    <div
      className="slide-canvas"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 36,
      }}
    >
      <Reveal delay={0.08} y={16}>
        <img
          src={ASSETS.logo}
          alt="Logo UPN Veteran Jawa Timur"
          style={{ width: 112, height: 112, objectFit: 'contain' }}
        />
      </Reveal>

      <h1
        style={{
          fontSize: 124,
          fontWeight: 800,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          color: '#F5F7F0',
        }}
      >
        <TextReveal text="Terima" delay={0.22} />
        <span style={{ color: '#B9EA45' }}>
          <TextReveal text="Kasih" delay={0.38} />
        </span>
      </h1>

      <Reveal delay={0.72} y={14}>
        <div style={{ fontSize: 32, fontWeight: 600, color: '#A4AAA0' }}>
          Final Project · Informatika UPN “Veteran” Jawa Timur · 2026
        </div>
      </Reveal>
    </div>
  )
}
