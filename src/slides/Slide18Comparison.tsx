import { COMPARISON_DATA, fmtId } from '../data/deckData'
import { ChartBuild, Morph, Reveal } from '../engine/primitives'

export function Slide18Comparison() {
  const MAX_BAR_H = 440
  const yTicks = [100, 75, 50, 25, 0]

  return (
    <div className="slide-canvas">
      <header className="slide-header" style={{ marginBottom: 18 }}>
        <h1 className="slide-title">
          Perbandingan dengan <span className="kw">Shah et al. (2024)</span>
        </h1>
      </header>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {/* Legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginLeft: 92, fontSize: 24, fontWeight: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#B9EA45' }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: '#B9EA45' }} />
            Penelitian Ini
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#A4AAA0' }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: '#5A606B' }} />
            Shah et al. (2024)
          </div>
        </div>

        {/* Vertical Grouped Bar Chart starting at 0% */}
        <div style={{ position: 'relative', height: 590, paddingLeft: 92, paddingBottom: 64 }}>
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

          <div
            style={{
              position: 'absolute',
              left: 92,
              right: 0,
              bottom: 0,
              top: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: 20,
              padding: '0 18px',
            }}
          >
            {COMPARISON_DATA.rows.map((row, idx) => {
              const oursH = Math.round((row.ours / 100) * MAX_BAR_H)
              const shahH = row.shah !== null ? Math.round((row.shah / 100) * MAX_BAR_H) : 0
              const baseDelay = 0.14 + idx * 0.14

              return (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      height: MAX_BAR_H + 54,
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      gap: 18,
                      marginBottom: 16,
                    }}
                  >
                    {/* Penelitian Ini (Lime) */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <Reveal delay={baseDelay + 0.18} y={16}>
                        <div
                          style={{
                            fontSize: 24,
                            fontWeight: 800,
                            color: '#B9EA45',
                            marginBottom: 8,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {row.label === 'Akurasi ISIC' ? (
                            <Morph layoutId="metric-8652" managedByLayer={true}>
                              {fmtId(row.ours, 2)}%
                            </Morph>
                          ) : row.label === 'Akurasi HAM' ? (
                            <Morph layoutId="metric-ham-78" managedByLayer={true}>
                              {fmtId(row.ours, 2)}%
                            </Morph>
                          ) : (
                            `${fmtId(row.ours, 2)}%`
                          )}
                        </div>
                      </Reveal>
                      <ChartBuild delay={baseDelay} duration={0.9} origin="bottom">
                        <div
                          style={{
                            width: 82,
                            height: oursH,
                            borderRadius: '10px 10px 0 0',
                            background: 'linear-gradient(180deg, #CCF564, #96CE28)',
                            boxShadow: '0 12px 24px rgba(0, 0, 0, 0.45)',
                          }}
                        />
                      </ChartBuild>
                    </div>

                    {/* Shah et al. (Gray) OR "tidak dilaporkan" */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      {row.shah !== null ? (
                        <>
                          <Reveal delay={baseDelay + 0.28} y={16}>
                            <div
                              style={{
                                fontSize: 24,
                                fontWeight: 700,
                                color: '#A4AAA0',
                                marginBottom: 8,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {fmtId(row.shah, 2)}%
                            </div>
                          </Reveal>
                          <ChartBuild delay={baseDelay + 0.1} duration={0.9} origin="bottom">
                            <div
                              style={{
                                width: 82,
                                height: shahH,
                                borderRadius: '10px 10px 0 0',
                                background: 'linear-gradient(180deg, #6A707C, #454A54)',
                                boxShadow: '0 12px 24px rgba(0, 0, 0, 0.45)',
                              }}
                            />
                          </ChartBuild>
                        </>
                      ) : (
                        <Reveal delay={baseDelay + 0.26} y={12}>
                          <div
                            style={{
                              width: 146,
                              padding: '10px 12px',
                              marginBottom: 14,
                              borderRadius: 10,
                              border: '1.5px dashed rgba(245, 247, 240, 0.24)',
                              textAlign: 'center',
                              fontSize: 24,
                              fontWeight: 600,
                              color: '#A4AAA0',
                              lineHeight: 1.25,
                            }}
                          >
                            tidak dilaporkan
                          </div>
                        </Reveal>
                      )}
                    </div>
                  </div>

                  {/* X-axis category label */}
                  <div
                    style={{
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 26,
                      fontWeight: 800,
                      color: '#F5F7F0',
                      textAlign: 'center',
                    }}
                  >
                    {row.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Protocol difference note */}
        <Reveal delay={1.25} y={12}>
          <p
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: '#F5F7F0',
              paddingTop: 18,
              borderTop: '2px solid rgba(185, 234, 69, 0.38)',
            }}
          >
            {COMPARISON_DATA.note}
          </p>
        </Reveal>
      </div>
    </div>
  )
}
