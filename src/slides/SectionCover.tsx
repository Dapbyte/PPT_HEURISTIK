import { BarChart3, BookOpen, CheckSquare, Cpu } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { Reveal, TextReveal } from '../engine/primitives'

const SECTION_ICONS = [BookOpen, Cpu, BarChart3, CheckSquare]

export interface SectionCoverProps {
  index: 0 | 1 | 2 | 3
  num: string
  titleLead: string
  titleAccent: string
}

export function SectionCover({ index, num, titleLead, titleAccent }: SectionCoverProps) {
  const Icon = SECTION_ICONS[index]

  return (
    <div
      className="slide-canvas"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 44,
      }}
    >
      <Reveal delay={0.08} y={18}>
        <HexBadge size={184} lime={true} active={true} idSuffix={`sec-${num}`}>
          <Icon size={72} strokeWidth={2.2} />
        </HexBadge>
      </Reveal>

      <h1
        style={{
          fontSize: 96,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: '-0.035em',
          color: '#F5F7F0',
        }}
      >
        {titleLead && <TextReveal text={titleLead} delay={0.18} />}
        <span style={{ color: '#B9EA45' }}>
          <TextReveal text={titleAccent} delay={0.32} />
        </span>
      </h1>
    </div>
  )
}
