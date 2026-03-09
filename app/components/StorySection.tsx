'use client';
import { useEffect, useRef } from 'react';

const milestones = [
  { year: 'May 2017', event: 'Father & son use first samples — Roof of Africa Bronze Qualifier' },
  { year: 'Nov 2017', event: 'Pre-production units sold at Roof of Africa · Curtis Mobile appointed worldwide distributor' },
  { year: 'Jan 2018', event: 'Production samples complete — final version ready for the world' },
  { year: 'Mar 2018', event: 'Version 1 delivered to first owner' },
  { year: 'Jul 2018', event: 'Seen at Red Bull Romaniacs — used by top Hard Enduro riders worldwide' },
];

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="section-pad"
      style={{
        background: 'linear-gradient(135deg, var(--darker) 0%, rgba(80,10,90,0.15) 50%, var(--darker) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative purple glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: '-200px',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(128,24,143,0.12) 0%, transparent 70%)',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-max" style={{ position: 'relative' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'center',
          }}
          className="story-grid"
        >
          {/* Left — Copy */}
          <div>
            <div className="eyebrow reveal">◈ The Founder Story</div>
            <h2
              className="reveal"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                color: '#fff',
                marginBottom: '1.5rem',
              }}
            >
              Born on the<br />
              <span style={{ color: 'var(--yellow)' }}>Race Track</span>
            </h2>

            <p
              className="reveal"
              style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '1rem' }}
            >
              J-MOUNT™ was born from a real problem — keeping a GPS unit from vibrating off the bike
              during racing. Jay van der Walt, a keen rider and navigator himself, had tried every
              conceivable method. None worked reliably under the punishment of hard enduro.
            </p>

            <p
              className="reveal"
              style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1rem' }}
            >
              So he built his own. Tested it at the Roof of Africa. Watched it survive conditions
              that destroyed every other mount. That proof became J-MOUNT™ — and it&apos;s now
              trusted by some of the top Hard Enduro riders in the world.
            </p>

            {/* Warranty note */}
            <div
              className="reveal"
              style={{
                background: 'rgba(128,24,143,0.1)',
                border: '1px solid rgba(128,24,143,0.3)',
                borderRadius: '8px',
                padding: '1rem 1.25rem',
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontSize: '1.4rem', marginTop: '0.1rem' }}>🛡️</span>
              <div>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                  12-Month Guarantee
                </div>
                <div style={{ color: 'var(--muted)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                  All J-MOUNT™ products are covered against manufacturing defects. Built to last, guaranteed to perform.
                </div>
              </div>
            </div>
          </div>

          {/* Right — Timeline */}
          <div>
            <div
              className="reveal"
              style={{
                background: 'var(--mid)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '2rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--purple)',
                  marginBottom: '1.5rem',
                }}
              >
                Race History
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {milestones.map((m, i) => (
                  <div
                    key={i}
                    className="reveal"
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      paddingBottom: i < milestones.length - 1 ? '1.5rem' : '0',
                      position: 'relative',
                    }}
                  >
                    {/* Line */}
                    {i < milestones.length - 1 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: '5.5rem',
                          top: '1.5rem',
                          bottom: '0',
                          width: '1px',
                          background: 'linear-gradient(to bottom, var(--purple), transparent)',
                        }}
                      />
                    )}

                    {/* Year */}
                    <div
                      style={{
                        minWidth: '5rem',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: 'var(--yellow)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        paddingTop: '0.15rem',
                      }}
                    >
                      {m.year}
                    </div>

                    {/* Dot */}
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: 'var(--purple)',
                        border: '2px solid rgba(128,24,143,0.4)',
                        flexShrink: 0,
                        marginTop: '0.25rem',
                        boxShadow: '0 0 8px rgba(128,24,143,0.6)',
                      }}
                    />

                    {/* Event */}
                    <p
                      style={{
                        color: 'var(--muted)',
                        fontSize: '0.85rem',
                        lineHeight: 1.55,
                        margin: 0,
                      }}
                    >
                      {m.event}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .story-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
