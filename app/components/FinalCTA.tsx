'use client';
import { useEffect, useRef } from 'react';

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);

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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="final-cta"
      style={{
        position: 'relative',
        padding: '8rem 1.5rem',
        overflow: 'hidden',
        background: 'var(--darker)',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(128,24,143,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--purple), var(--yellow), var(--purple), transparent)',
        }}
      />

      <div
        className="container-max"
        style={{ position: 'relative', textAlign: 'center', maxWidth: '720px' }}
      >
        <div className="eyebrow reveal">◈ Stop Losing Your GPS</div>

        <h2
          className="reveal"
          style={{
            fontSize: 'clamp(2.4rem, 7vw, 5rem)',
            fontWeight: 900,
            color: '#fff',
            marginBottom: '1.25rem',
            lineHeight: 1.05,
            textTransform: 'uppercase',
          }}
        >
          Ready to Ride<br />
          <span style={{ color: 'var(--yellow)' }}>Without Limits?</span>
        </h2>

        <p
          className="reveal"
          style={{
            color: 'var(--muted)',
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            lineHeight: 1.75,
            maxWidth: '520px',
            margin: '0 auto 2.5rem',
          }}
        >
          Join riders from around the world who trust J-MOUNT™ to keep their GPS
          and devices secured through every rock garden, river crossing, and race stage.
        </p>

        <div
          className="reveal"
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <a
            href="https://j-mount.shop/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: '1.1rem', padding: '1.1rem 2.5rem' }}
          >
            Shop Now →
          </a>
          <a href="mailto:jay@j-mount.com" className="btn-secondary">
            Ask a Question
          </a>
        </div>

        {/* Bottom trust line */}
        <p
          className="reveal"
          style={{
            marginTop: '2.5rem',
            color: 'rgba(155,163,175,0.6)',
            fontSize: '0.78rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          Race Proven · Hard Enduro Proven · 12-Month Guarantee
        </p>
      </div>
    </section>
  );
}
