'use client';
import { useEffect, useRef } from 'react';

const channels = [
  {
    name: 'J-MOUNT™ Shop',
    region: 'Worldwide · Primary Store',
    icon: '🛒',
    cta: 'Shop Now',
    url: 'https://j-mount.shop/collections/all',
    primary: true,
    description: 'Full product range, direct from J-MOUNT™. Fastest option for most riders.',
  },
  {
    name: 'Takealot',
    region: 'South Africa',
    icon: '🇿🇦',
    cta: 'Shop on Takealot',
    url: 'https://www.takealot.com',
    primary: false,
    description: 'South Africa\'s #1 online retailer. Fast local delivery across SA.',
  },
  {
    name: 'Amazon',
    region: 'International',
    icon: '🌍',
    cta: 'Shop on Amazon',
    url: 'https://www.amazon.com',
    primary: false,
    description: 'International shipping to most countries. Prime delivery available.',
  },
  {
    name: 'Curtis Mobile',
    region: 'Dealer & Export Orders',
    icon: '📦',
    cta: 'Contact Dealer',
    url: 'mailto:debtors@curtismobile.co.za',
    primary: false,
    description: 'Official worldwide distributor. Bulk orders, dealer enquiries, and direct export.',
  },
];

export default function WhereToBuySection() {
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
      id="buy"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--darker)' }}
    >
      <div className="container-max">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="eyebrow">◈ Distribution</div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '1rem' }}>
            Get Yours <span style={{ color: 'var(--yellow)' }}>Today</span>
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
            Available worldwide through multiple channels. Choose the option that works best for your location.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {channels.map((ch) => (
            <div
              key={ch.name}
              className="reveal"
              style={{
                background: ch.primary ? 'var(--purple)' : 'var(--mid)',
                border: `1px solid ${ch.primary ? 'var(--purple)' : 'var(--border)'}`,
                borderRadius: '12px',
                padding: '2rem 1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = ch.primary
                  ? '0 16px 50px rgba(128,24,143,0.4)'
                  : '0 12px 40px rgba(254,216,0,0.1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              {ch.primary && (
                <div
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'var(--yellow)',
                    color: 'var(--dark)',
                    fontSize: '0.6rem',
                    fontWeight: 900,
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  BEST PRICE
                </div>
              )}

              <div style={{ fontSize: '2.2rem' }}>{ch.icon}</div>

              <div>
                <div style={{ fontWeight: 800, color: '#fff', fontSize: '1rem', marginBottom: '0.2rem' }}>
                  {ch.name}
                </div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: ch.primary ? 'rgba(255,255,255,0.65)' : 'var(--purple)',
                  }}
                >
                  {ch.region}
                </div>
              </div>

              <p style={{ color: ch.primary ? 'rgba(255,255,255,0.75)' : 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.65, margin: 0, flexGrow: 1 }}>
                {ch.description}
              </p>

              <a
                href={ch.url}
                target={ch.url.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: ch.primary ? 'var(--yellow)' : 'transparent',
                  color: ch.primary ? 'var(--dark)' : 'var(--yellow)',
                  border: ch.primary ? 'none' : '1px solid var(--yellow)',
                  borderRadius: '4px',
                  padding: '0.6rem 1.1rem',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  textDecoration: 'none',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  transition: 'all 0.2s',
                  marginTop: '0.25rem',
                }}
              >
                {ch.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
