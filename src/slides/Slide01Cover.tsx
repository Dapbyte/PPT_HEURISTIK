import type { CSSProperties } from 'react'
import { ASSETS } from '../assets'
import { COVER_DATA } from '../data/deckData'
import { Reveal } from '../engine/primitives'

const DISPLAY_HEADLINE_STYLE: CSSProperties = {
  fontFamily: "'Anton', 'Impact', 'Arial Narrow', sans-serif",
  fontSize: 204,
  fontWeight: 400,
  lineHeight: 0.94,
  letterSpacing: '0.012em',
  textTransform: 'uppercase',
  textAlign: 'center',
  whiteSpace: 'nowrap',
  margin: 0,
}

export function Slide01Cover() {
  return (
    <div
      className="slide-canvas"
      style={{
        padding: 0,
        overflow: 'hidden',
        backgroundColor: '#0B0B0C',
      }}
    >
      {/* Layer 0: Full-bleed atmospheric dermoscopy + Grad-CAM horizon */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 460,
          bottom: 0,
          zIndex: 1,
          pointerEvents: 'none',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 26%, rgba(0,0,0,0.92) 66%, #000 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 26%, rgba(0,0,0,0.92) 66%, #000 100%)',
        }}
      >
        <img
          src={ASSETS.camh}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 42%',
            filter: 'blur(26px) saturate(1.25) contrast(1.25) brightness(0.42)',
            transform: 'scale(1.12)',
          }}
        />
        <img
          src={ASSETS.camg}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 48%',
            opacity: 0.28,
            mixBlendMode: 'luminosity',
            filter: 'contrast(1.35) brightness(0.55)',
            transform: 'scale(1.06)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 64% 58% at 50% 34%, rgba(185, 234, 69, 0.18) 0%, rgba(11, 11, 12, 0.45) 56%, rgba(11, 11, 12, 0.94) 100%)',
          }}
        />
      </div>

      {/* Subtle ambient lime backlight behind display typography */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: 390,
          width: 1180,
          height: 360,
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse at center, rgba(185, 234, 69, 0.11) 0%, rgba(185, 234, 69, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Layer 1: Minimal editorial top masthead */}
      <header
        style={{
          position: 'relative',
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '46px 76px 0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <img
            src={ASSETS[COVER_DATA.logo]}
            alt="Logo UPN Veteran Jawa Timur"
            style={{
              width: 58,
              height: 58,
              objectFit: 'contain',
              flexShrink: 0,
              display: 'block',
            }}
          />
          <span
            style={{
              fontSize: 21,
              fontWeight: 600,
              color: '#A4AAA0',
              letterSpacing: '0.01em',
            }}
          >
            {COVER_DATA.university}
          </span>
        </div>

        <span
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: '#B9EA45',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          {COVER_DATA.place}
        </span>
      </header>

      {/* Layer 2: Dominant editorial typography block */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 184,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0 64px',
        }}
      >
        <Reveal delay={0.08} y={12}>
          <p
            style={{
              fontSize: 27,
              fontWeight: 600,
              color: '#D5DBD1',
              letterSpacing: '0.018em',
              lineHeight: 1.32,
              textAlign: 'center',
              maxWidth: 1380,
              marginBottom: 16,
            }}
          >
            {COVER_DATA.intro}
          </p>
        </Reveal>

        <Reveal delay={0.18} y={20}>
          <h1 style={{ ...DISPLAY_HEADLINE_STYLE, color: '#F5F7F0' }}>
            Klasifikasi <span style={{ color: '#B9EA45' }}>Lesi Kulit</span>
          </h1>
        </Reveal>
      </div>

      {/* Layer 3: Foreground optical dermoscopy + Grad-CAM focal object overlapping headline */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 388,
          width: 560,
          height: 560,
          transform: 'translateX(-50%)',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <Reveal delay={0.28} y={28} style={{ width: '100%', height: '100%', position: 'relative' }}>
          {/* Deep drop shadow to carve depth against the giant condensed letters */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 14,
              borderRadius: '50%',
              boxShadow:
                '0 -18px 64px rgba(0, 0, 0, 0.88), 0 0 80px rgba(185, 234, 69, 0.18)',
            }}
          />

          {/* Masked circular optical aperture emerging seamlessly from the lower field */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              overflow: 'hidden',
              backgroundColor: '#0B0B0C',
              WebkitMaskImage:
                'linear-gradient(to bottom, #000 0%, #000 62%, rgba(0,0,0,0.48) 84%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, #000 0%, #000 62%, rgba(0,0,0,0.48) 84%, transparent 100%)',
            }}
          >
            {/* Base authentic dermoscopy lesion */}
            <img
              src={ASSETS.camg}
              alt="Citra dermoskopi lesi kulit dengan aktivasi Grad-CAM"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 46%',
                transform: 'scale(1.16)',
                filter: 'contrast(1.18) brightness(0.84) saturate(1.06)',
                display: 'block',
              }}
            />

            {/* Authentic Grad-CAM activation overlay blended over the lesion */}
            <img
              src={ASSETS.camh}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 46%',
                transform: 'scale(1.16)',
                opacity: 0.72,
                mixBlendMode: 'hard-light',
                filter: 'contrast(1.22) saturate(1.28)',
                WebkitMaskImage:
                  'radial-gradient(circle at 48% 52%, #000 0%, #000 38%, rgba(0,0,0,0.25) 66%, transparent 86%)',
                maskImage:
                  'radial-gradient(circle at 48% 52%, #000 0%, #000 38%, rgba(0,0,0,0.25) 66%, transparent 86%)',
                display: 'block',
              }}
            />

            {/* Optical vignette inside lens for studio 3D curvature */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 50% 44%, transparent 36%, rgba(11, 11, 12, 0.56) 72%, rgba(11, 11, 12, 0.96) 100%)',
              }}
            />
          </div>

          {/* Crisp precision optical rim and upper calibration arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 560 560"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              overflow: 'visible',
            }}
          >
            <defs>
              <linearGradient id="cover-lens-rim" x1="0%" y1="0%" x2="0%" y2="85%">
                <stop offset="0%" stopColor="#B9EA45" stopOpacity="0.88" />
                <stop offset="35%" stopColor="#F5F7F0" stopOpacity="0.34" />
                <stop offset="75%" stopColor="#F5F7F0" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#0B0B0C" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="280"
              cy="280"
              r="278"
              fill="none"
              stroke="url(#cover-lens-rim)"
              strokeWidth="2"
            />
            <circle
              cx="280"
              cy="280"
              r="254"
              fill="none"
              stroke="rgba(185, 234, 69, 0.2)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
            {/* Minimal dermatoscope axis ticks */}
            <line x1="280" y1="8" x2="280" y2="28" stroke="#B9EA45" strokeWidth="1.5" opacity="0.7" />
            <line x1="8" y1="280" x2="28" y2="280" stroke="#F5F7F0" strokeWidth="1" opacity="0.35" />
            <line x1="532" y1="280" x2="552" y2="280" stroke="#F5F7F0" strokeWidth="1" opacity="0.35" />
          </svg>
        </Reveal>
      </div>

      {/* Layer 4: Ghost-stroke typography echo over the overlap for editorial depth and legibility */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 184,
          zIndex: 24,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0 64px',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <div
          style={{
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.32,
            marginBottom: 16,
            visibility: 'hidden',
          }}
        >
          {COVER_DATA.intro}
        </div>
        <Reveal delay={0.18} y={20}>
          <div
            style={{
              ...DISPLAY_HEADLINE_STYLE,
              color: 'transparent',
              WebkitTextStroke: '2px rgba(245, 247, 240, 0.42)',
            }}
          >
            Klasifikasi{' '}
            <span style={{ WebkitTextStroke: '2px rgba(185, 234, 69, 0.56)' }}>Lesi Kulit</span>
          </div>
        </Reveal>
      </div>

      {/* Layer 5: Bottom gradient vignette + concluding supporting title */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 30,
          padding: '96px 88px 54px',
          background:
            'linear-gradient(to top, rgba(11, 11, 12, 0.96) 0%, rgba(11, 11, 12, 0.72) 54%, rgba(11, 11, 12, 0) 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Reveal delay={0.44} y={14}>
          <div
            style={{
              width: 56,
              height: 2,
              backgroundColor: '#B9EA45',
              margin: '0 auto 18px',
            }}
          />
          <p
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: '#F5F7F0',
              letterSpacing: '0.012em',
              lineHeight: 1.34,
              textAlign: 'center',
              maxWidth: 1420,
              textShadow: '0 2px 18px rgba(0, 0, 0, 0.85)',
            }}
          >
            {COVER_DATA.end}
          </p>
        </Reveal>
      </div>
    </div>
  )
}
