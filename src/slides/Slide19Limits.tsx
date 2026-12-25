import { AlertCircle, Cpu, Database, FlaskConical } from 'lucide-react'
import { HexBadge } from '../components/Infographic3D'
import { LIMITS_DATA } from '../data/deckData'
import { AccordionStep, Reveal } from '../engine/primitives'

const LIMIT_ICONS = [FlaskConical, Cpu, AlertCircle, Database]

export function Slide19Limits() {
  return (
    <div className="slide-canvas">
      <header className="slide-header">
        <h1 className="slide-title">
          Delapan <span className="kw">Keterbatasan</span> Penelitian
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 36,
          alignContent: 'center',
        }}
      >
        {LIMITS_DATA.groups.map((grp, idx) => {
          const Icon = LIMIT_ICONS[idx]
          const delay = 0.14 + idx * 0.24
          return (
            <Reveal key={grp.title} delay={delay} y={16}>
              <div
                style={{
                  padding: '30px 34px',
                  borderRadius: 24,
                  background: '#17181A',
                  border: '1.5px solid rgba(185, 234, 69, 0.4)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                  <HexBadge size={76} lime={true} idSuffix={`lim-${idx}`}>
                    <Icon size={30} strokeWidth={2.2} />
                  </HexBadge>
                  <div style={{ fontSize: 34, fontWeight: 800, color: '#F5F7F0' }}>{grp.title}</div>
                </div>

                <AccordionStep open={true} delay={delay + 0.16}>
                  <ul
                    style={{
                      listStyle: 'none',
                      marginTop: 22,
                      paddingLeft: 98,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    {grp.items.map((item) => (
                      <li
                        key={item}
                        style={{ fontSize: 26, fontWeight: 500, color: '#A4AAA0', lineHeight: 1.35 }}
                      >
                        • {item}
                      </li>
                    ))}
                  </ul>
                </AccordionStep>
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
