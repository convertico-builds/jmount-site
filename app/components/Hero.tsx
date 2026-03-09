'use client';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Overlay gradient — dark bottom, slight purple tint */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(13,14,16,0.55) 0%, rgba(13,14,16,0.3) 40%, rgba(80,10,90,0.25) 70%, rgba(13,14,16,0.92) 100%)',
        }}
      />

      {/* Purple accent bar at top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, var(--purple), var(--yellow), var(--purple))',
        }}
      />

      {/* Content */}
      <div
        className="container-max"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '2rem 1.5rem',
          paddingTop: '8rem',
        }}
      >
        {/* Eyebrow */}
        <div
          className="eyebrow animate-fade-up"
          style={{ animationDelay: '0.1s' }}
        >
          ◈ Race Proven · Hard Enduro Proven
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
            fontWeight: 900,
            color: '#ffffff',
            textTransform: 'uppercase',
            marginBottom: '1.25rem',
            textShadow: '0 4px 30px rgba(0,0,0,0.7)',
            letterSpacing: '-0.02em',
            lineHeight: 1.0,
          }}
        >
          The World&apos;s Most<br />
          <span style={{ color: 'var(--yellow)' }}>Rugged</span> GPS Mount
        </h1>

        {/* Sub */}
        <p
          className="animate-fade-up"
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            color: 'rgba(240,240,240,0.85)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.6,
            animationDelay: '0.3s',
          }}
        >
          No more lost GPS units. Engineered for motocross,
          hard enduro, and off-road — built to survive everything the trail throws at it.
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-up"
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            animationDelay: '0.5s',
          }}
        >
          <a
            href="https://j-mount.shop/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: '1.05rem', padding: '1rem 2.25rem' }}
          >
            Shop Now →
          </a>
          <a href="#products" className="btn-secondary">
            View Products
          </a>
        </div>

        {/* Trust badges */}
        <div
          className="animate-fade-up"
          style={{
            marginTop: '3rem',
            display: 'flex',
            gap: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            animationDelay: '0.7s',
          }}
        >
          {[
            { icon: '🏆', label: 'Red Bull Romaniacs' },
            { icon: '⛰️', label: 'Roof of Africa' },
            { icon: '🌍', label: 'Worldwide Shipping' },
          ].map((badge) => (
            <div
              key={badge.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '100px',
                padding: '0.4rem 1rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.85)',
                letterSpacing: '0.04em',
              }}
            >
              <span>{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to top, var(--darker), transparent)',
        }}
      />

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '0.7rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="6" r="2" fill="var(--yellow)">
            <animate attributeName="cy" values="6;14;6" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </section>
  );
}
