import { GENERALIZATION_DATA, fmtId } from '../data/deckData'
import { ChartBuild, Emphasis, Morph, Reveal } from '../engine/primitives'

export function Slide16Generalization() {
  // Vertical grouped bar chart geometry (0% to 100%)
  const MAX_BAR_H = 510
  const yTicks = [100, 75, 50, 25, 0]

  return (
    <div className="slide-canvas">
      <header className="slide-header" style={{ marginBottom: 22 }}>
        <h1 className="slide-title">
          Generalisasi HAM10000: <span className="kw">Presisi Turun Tajam</span>
        </h1>
      </header>

      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1240px 1fr',
          gap: 60,
          alignItems: 'center',
        }}
      >
        {/* LEFT: Large Vertical Grouped Bar Chart (0% baseline, ISIC dark gray vs HAM light gray, Presisi HAM lime) */}
        <div style={{ display: 'flex', flexDirection: 'column', height: 740 }}>
          {/* Legend */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 36,
              marginLeft: 92,
              marginBottom: 22,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#A4AAA0' }}>
              <span style={{ width: 22, height: 22, borderRadius: 6, background: '#454952' }} />
              ISIC 2018
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#F5F7F0' }}>
              <span style={{ width: 22, height: 22, borderRadius: 6, background: '#C5CBC0' }} />
              HAM10000
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#B9EA45' }}>
              <span style={{ width: 22, height: 22, borderRadius: 6, background: '#B9EA45' }} />
              Presisi HAM10000
            </div>
          </div>

          {/* Plot Area */}
          <div style={{ position: 'relative', flex: 1, paddingLeft: 92, paddingBottom: 64 }}>
            {/* Horizontal grid lines & Y-axis ticks starting at 0% */}
            {yTicks.map((tick) => {
              const bottomPx = 64 + (tick / 100) * MAX_BAR_H
              return (
                <div
                  key={tick}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: bottomPx,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      width: 76,
                      textAlign: 'right',
                      paddingRight: 14,
                      fontSize: 24,
                      fontWeight: 600,
                      color: '#A4AAA0',
                      transform: 'translateY(1px)',
                    }}
                  >
                    {tick}%
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: tick === 0 ? 2 : 1,
                      background:
                        tick === 0 ? 'rgba(245, 247, 240, 0.28)' : 'rgba(245, 247, 240, 0.08)',
                    }}
                  />
                </div>
              )
            })}

            {/* 5 Grouped Vertical Bar Pairs */}
            <div
              style={{
                position: 'absolute',
                left: 92,
                right: 0,
                bottom: 0,
                top: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: 16,
                padding: '0 14px',
              }}
            >
              {GENERALIZATION_DATA.metrics.map((m, idx) => {
                const isPrecision = m.label === 'Presisi'
                const isicH = Math.round((m.isic / 100) * MAX_BAR_H)
                const hamH = Math.round((m.ham / 100) * MAX_BAR_H)
                // Bars grow sequentially from baseline; lime highlight fires last!
                const isicDelay = 0.14 + idx * 0.12
                const hamDelay = isPrecision ? 1.08 : 0.24 + idx * 0.12

                return (
                  <div
                    key={m.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        height: MAX_BAR_H + 46,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        gap: 14,
                        marginBottom: 16,
                      }}
                    >
                      {/* ISIC Bar (dark gray) */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Reveal show={true} delay={isicDelay + 0.18} y={18}>
                          <div
                            style={{
                              fontSize: 24,
                              fontWeight: 800,
                              color: '#A4AAA0',
                              marginBottom: 8,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {m.label === 'Akurasi' ? (
                              <Morph layoutId="metric-8652" managedByLayer={true}>
                                {fmtId(m.isic, 2)}
                              </Morph>
                            ) : (
                              fmtId(m.isic, 2)
                            )}
                          </div>
                        </Reveal>
                        <ChartBuild show={true} delay={isicDelay} duration={0.9} origin="bottom">
                          <div
                            style={{
                              width: 72,
                              height: isicH,
                              borderRadius: '10px 10px 0 0',
                              background: 'linear-gradient(180deg, #525760, #363A42)',
                              boxShadow: '0 10px 22px rgba(0, 0, 0, 0.45)',
                            }}
                          />
                        </ChartBuild>
                      </div>

                      {/* HAM Bar (light gray, or LIME for Presisi) */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Reveal show={true} delay={hamDelay + 0.18} y={18}>
                          <div
                            style={{
                              fontSize: 24,
                              fontWeight: 800,
                              color: isPrecision ? '#B9EA45' : '#F5F7F0',
                              marginBottom: 8,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {m.label === 'Akurasi' ? (
                              <Morph layoutId="metric-ham-78" managedByLayer={true}>
                                {fmtId(m.ham, 2)}
                              </Morph>
                            ) : (
                              fmtId(m.ham, 2)
                            )}
                          </div>
                        </Reveal>
                        <ChartBuild show={true} delay={hamDelay} duration={0.9} origin="bottom">
                          <div
                            style={{
                              width: 72,
                              height: hamH,
                              borderRadius: '10px 10px 0 0',
                              background: isPrecision
                                ? 'linear-gradient(180deg, #CCF564, #98CE28)'
                                : 'linear-gradient(180deg, #CFD4CA, #9CA298)',
                              boxShadow: isPrecision
                                ? '0 0 28px rgba(185, 234, 69, 0.35), 0 12px 24px rgba(0, 0, 0, 0.5)'
                                : '0 10px 22px rgba(0, 0, 0, 0.45)',
                            }}
                          />
                        </ChartBuild>
                      </div>
                    </div>

                    {/* Metric label below 0% baseline */}
                    <div
                      style={{
                        height: 48,
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: 26,
                        fontWeight: 800,
                        color: isPrecision ? '#B9EA45' : '#F5F7F0',
                      }}
                    >
                      {m.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: Clean typographic insights WITHOUT card box, without repeating chart numbers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 34, paddingLeft: 12 }}>
          <Reveal show={true} delay={1.25} y={18}>
            <Emphasis active={true} delay={1.4} mode="shake">
              <div>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#A4AAA0', marginBottom: 6 }}>
                  Penurunan Presisi
                </div>
                <div
                  style={{
                    fontSize: 88,
                    fontWeight: 800,
                    color: '#B9EA45',
                    lineHeight: 1,
                    letterSpacing: '-0.04em',
                  }}
                >
                  –{fmtId(GENERALIZATION_DATA.precisionDrop, 2)} pp
                </div>
              </div>
            </Emphasis>
          </Reveal>

          <Reveal show={true} delay={1.45} y={14}>
            <p style={{ fontSize: 28, fontWeight: 600, color: '#F5F7F0', lineHeight: 1.42 }}>
              Mayoritas prediksi ganas merupakan false positive.
            </p>
          </Reveal>

          <Reveal show={true} delay={1.6} y={14}>
            <div
              style={{
                paddingTop: 26,
                borderTop: '2px solid rgba(185, 234, 69, 0.4)',
                fontSize: 30,
                fontWeight: 800,
                color: '#B9EA45',
                lineHeight: 1.35,
              }}
            >
              {GENERALIZATION_DATA.missedHam} lesi ganas terlewat di HAM10000
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
