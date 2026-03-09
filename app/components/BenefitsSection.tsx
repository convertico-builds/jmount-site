'use client';
import { useEffect, useRef } from 'react';

const benefits = [
  {
    icon: '🔇',
    title: 'Vibration Dampening',
    description:
      'Soft silicone compound absorbs shock and vibration, stopping your GPS from shutting down mid-race. No more blank screens on technical sections.',
    color: 'var(--purple)',
  },
  {
    icon: '⚡',
    title: 'No Tools, No Fuss',
    description:
      'Remove your device in seconds with no tools. Easy on, easy off — perfect for changing navigation between stages or sharing between bikes.',
    color: 'var(--yellow)',
  },
  {
    icon: '🔧',
    title: 'Universal Mounting',
    description:
      'Fits 30mm handlebars with included clamp. Flat baseplate accommodates RAM mounts, cable tie setups, and custom surface mounting for any vehicle.',
    color: 'var(--purple)',
  },
  {
    icon: '🏆',
    title: 'Elite Race Proven',
    description:
      'Used by top competitors at Red Bull Romaniacs and the Roof of Africa. If it survives hard enduro, it will survive anything your ride throws at it.',
    color: 'var(--yellow)',
  },
];

export default function BenefitsSection() {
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
      id="benefits"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--dark)' }}
    >
      <div className="container-max">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="eyebrow">◈ Why Riders Choose J-MOUNT™</div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '1rem' }}>
            Engineered for the<br />
            <span style={{ color: 'var(--yellow)' }}>Worst Conditions</span>
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
            Every aspect of J-MOUNT™ is designed around one goal — keep your device secure no matter what the terrain demands.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {benefits.map((b, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                background: 'var(--mid)',
                border: `1px solid var(--border)`,
                borderRadius: '12px',
                padding: '2rem 1.75rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px rgba(128,24,143,0.15)`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              {/* Top accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: b.color === 'var(--yellow)'
                    ? 'linear-gradient(90deg, var(--yellow), transparent)'
                    : 'linear-gradient(90deg, var(--purple), transparent)',
                }}
              />

              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{b.icon}</div>

              <h3
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  color: '#fff',
                  marginBottom: '0.75rem',
                }}
              >
                {b.title}
              </h3>

              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>
                {b.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div
          className="reveal"
          style={{
            marginTop: '3.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'var(--border)',
            borderRadius: '12px',
            overflow: 'hidden',
          }}
        >
          {[
            { stat: '2017', label: 'Founded in' },
            { stat: '7+', label: 'Products in Range' },
            { stat: '∞', label: 'Terrains Conquered' },
          ].map((s) => (
            <div
              key={s.stat}
              style={{
                background: 'var(--mid)',
                textAlign: 'center',
                padding: '1.75rem 1rem',
              }}
            >
              <div
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 900,
                  color: 'var(--yellow)',
                  lineHeight: 1,
                  marginBottom: '0.35rem',
                }}
              >
                {s.stat}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
