'use client';
import { useEffect, useRef } from 'react';

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const proofPoints = [
    '🏁 Red Bull Romaniacs 2018',
    '⛰️ Roof of Africa 2017',
    '🌍 Used Worldwide',
    '🏆 Hard Enduro Proven',
    '💪 Motocross Tested',
    '🔬 Race Lab Engineered',
  ];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="section-pad"
      style={{
        background: 'linear-gradient(180deg, var(--darker) 0%, rgba(80,10,90,0.2) 50%, var(--darker) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(128,24,143,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(254,216,0,0.04) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-max" style={{ position: 'relative' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="eyebrow">◈ Proven in the Field</div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '1rem' }}>
            Seen at the{' '}
            <span style={{ color: 'var(--yellow)' }}>World&apos;s Toughest</span>
            <br />
            Races
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
            J-MOUNT™ isn&apos;t tested in a lab — it&apos;s proven on the world&apos;s most brutal stages,
            trusted by the riders who demand the most from their equipment.
          </p>
        </div>

        {/* Social proof ticker */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            justifyContent: 'center',
            marginBottom: '4rem',
          }}
        >
          {proofPoints.map((point) => (
            <div
              key={point}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '100px',
                padding: '0.5rem 1.1rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'rgba(240,240,240,0.8)',
                letterSpacing: '0.03em',
                backdropFilter: 'blur(8px)',
              }}
            >
              {point}
            </div>
          ))}
        </div>

        {/* Hero quote */}
        <div
          className="reveal"
          style={{
            background: 'var(--mid)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '3rem 2.5rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: 'linear-gradient(90deg, var(--purple), var(--yellow), var(--purple))',
            }}
          />

          <div style={{ fontSize: '4rem', marginBottom: '1.25rem', opacity: 0.3, lineHeight: 1 }}>
            &ldquo;
          </div>

          <p
            style={{
              fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.5,
              maxWidth: '680px',
              margin: '0 auto 1.25rem',
              fontStyle: 'italic',
            }}
          >
            Race proven. Hard Enduro proven. No more lost GPS units.
          </p>

          <div style={{ color: 'var(--yellow)', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            — J-MOUNT™
          </div>

          {/* Instagram CTA */}
          <div style={{ marginTop: '2rem' }}>
            <a
              href="https://www.instagram.com/j_mount_/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.85rem',
                padding: '0.7rem 1.5rem',
                borderRadius: '100px',
                textDecoration: 'none',
                letterSpacing: '0.03em',
                transition: 'transform 0.2s, opacity 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.04)';
                (e.currentTarget as HTMLAnchorElement).style.opacity = '0.9';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)';
                (e.currentTarget as HTMLAnchorElement).style.opacity = '1';
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              Follow @j_mount_ on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
