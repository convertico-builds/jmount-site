'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

const products = [
  {
    id: 1,
    name: 'Garmin Etrex Single Super Light V2',
    shortName: 'Etrex Single V2',
    price: 'R999',
    tag: 'GPS Mount',
    tagline: 'The world\'s most rugged single GPS mount',
    image: '/products/etrex-single.png',
    badge: null,
    url: 'https://j-mount.shop/products/j-mount-etrex-single-v2',
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(128,24,143,0.18) 0%, transparent 65%)',
  },
  {
    id: 2,
    name: 'Garmin Etrex Double Super Light V2',
    shortName: 'Etrex Double V2',
    price: 'R1,499',
    tag: 'GPS Mount',
    tagline: 'Dual GPS for navigator + backup — race standard',
    image: '/products/etrex-double.png',
    badge: 'MOST POPULAR',
    url: 'https://j-mount.shop/products/j-mount-etrex-double-v2',
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(128,24,143,0.22) 0%, transparent 65%)',
  },
  {
    id: 3,
    name: '\'24 Baseplate',
    shortName: '\'24 Baseplate',
    price: 'R649',
    tag: 'Accessory',
    tagline: 'Fits 2024 KTM, Husqvarna & GasGas models',
    image: '/products/baseplate-24.png',
    badge: 'NEW',
    url: 'https://j-mount.shop/products/24-baseplate',
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(254,216,0,0.1) 0%, transparent 65%)',
  },
  {
    id: 4,
    name: 'Phone Mount',
    shortName: 'Phone Mount',
    price: 'R799',
    tag: 'Phone Mount',
    tagline: 'Silicone dampening — no tools, no vibration shutdowns',
    image: '/products/phone-mount.png',
    badge: null,
    url: 'https://j-mount.shop/products/j-mount-phone-mount',
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(128,24,143,0.15) 0%, transparent 65%)',
  },
  {
    id: 5,
    name: 'Tablet Mount',
    shortName: 'Tablet Mount',
    price: 'R1,299',
    tag: 'Tablet Mount',
    tagline: 'Heavy-duty rubber mount for rally and enduro navigation',
    image: '/products/tablet-mount.png',
    badge: null,
    url: 'https://j-mount.shop/products/j-mount-tablet-mount',
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(128,24,143,0.15) 0%, transparent 65%)',
  },
  {
    id: 6,
    name: 'Offroad North Combo',
    shortName: 'Offroad North Combo',
    price: 'R699',
    tag: 'Combo Kit',
    tagline: 'Complete kit — everything you need to get mounted and riding',
    image: '/products/etrex-single.png',
    badge: 'BEST VALUE',
    url: 'https://j-mount.shop/products/j-mount-offroad-north-combo',
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(254,216,0,0.08) 0%, transparent 65%)',
  },
  {
    id: 7,
    name: 'Original Etrex Double Barpad',
    shortName: 'Etrex Double Barpad',
    price: 'R1,499',
    tag: 'GPS Mount',
    tagline: 'The original — beloved classic in the hard enduro community',
    image: '/products/barpad-original.png',
    badge: 'CLASSIC',
    url: 'https://j-mount.shop/products/original-etrex-double-barpad',
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(128,24,143,0.12) 0%, transparent 65%)',
  },
];

export default function ProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 70);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--darker)' }}
    >
      <div className="container-max">

        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="eyebrow">◈ Full Product Range</div>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#fff',
            marginBottom: '1rem',
          }}>
            Built for Every Ride
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
            From Garmin GPS to phones and tablets — a rugged J-MOUNT™ solution for every device, every terrain.
          </p>
        </div>

        {/* Products grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {products.map((p) => (
            <article
              key={p.id}
              className="reveal"
              style={{
                background: 'var(--mid)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, border-color 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(-6px)';
                el.style.boxShadow = '0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(254,216,0,0.25)';
                el.style.borderColor = 'rgba(254,216,0,0.35)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
                el.style.borderColor = 'var(--border)';
              }}
            >
              {/* Badge */}
              {p.badge && (
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  zIndex: 3,
                  background: p.badge === 'NEW'
                    ? 'var(--yellow)'
                    : p.badge === 'MOST POPULAR'
                    ? 'var(--purple)'
                    : p.badge === 'BEST VALUE'
                    ? '#16a34a'
                    : '#374151',
                  color: p.badge === 'NEW' || p.badge === 'BEST VALUE' ? 'var(--dark)' : '#fff',
                  fontSize: '0.62rem',
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '0.28rem 0.65rem',
                  borderRadius: '100px',
                }}>
                  {p.badge}
                </div>
              )}

              {/* Image area */}
              <div style={{
                position: 'relative',
                height: '240px',
                background: p.bg + ', #1a1c20',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                flexShrink: 0,
              }}>
                {/* Subtle grid texture */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
                  `,
                  backgroundSize: '32px 32px',
                }} />

                <div style={{
                  position: 'relative',
                  width: '200px',
                  height: '200px',
                  transition: 'transform 0.4s ease',
                }}>
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="200px"
                    style={{
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.5))',
                    }}
                  />
                </div>

                {/* Bottom fade into card body */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '48px',
                  background: 'linear-gradient(to top, var(--mid), transparent)',
                }} />
              </div>

              {/* Card body */}
              <div style={{
                padding: '1.25rem 1.5rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                flexGrow: 1,
              }}>
                {/* Tag */}
                <span style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--purple)',
                }}>
                  {p.tag}
                </span>

                {/* Name */}
                <h3 style={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  color: '#fff',
                  margin: 0,
                  lineHeight: 1.3,
                }}>
                  {p.name}
                </h3>

                {/* Tagline */}
                <p style={{
                  color: 'var(--muted)',
                  fontSize: '0.82rem',
                  lineHeight: 1.6,
                  margin: 0,
                  flexGrow: 1,
                }}>
                  {p.tagline}
                </p>

                {/* Price + CTA */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '0.75rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border)',
                }}>
                  <div>
                    <div style={{
                      fontSize: '1.5rem',
                      fontWeight: 900,
                      color: 'var(--yellow)',
                      letterSpacing: '-0.03em',
                      lineHeight: 1,
                    }}>
                      {p.price}
                    </div>
                    <div style={{
                      fontSize: '0.68rem',
                      color: 'rgba(155,163,175,0.5)',
                      marginTop: '0.2rem',
                      letterSpacing: '0.05em',
                    }}>
                      ZAR · incl. VAT
                    </div>
                  </div>

                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ fontSize: '0.78rem', padding: '0.6rem 1.2rem', borderRadius: '8px' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Buy Now →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Browse all CTA */}
        <div className="reveal" style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <a
            href="https://j-mount.shop/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: '1rem', padding: '0.9rem 2.25rem' }}
          >
            Browse Full Shop →
          </a>
          <p style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: '0.75rem' }}>
            Also available on{' '}
            <a href="https://www.takealot.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--yellow)', textDecoration: 'none' }}>Takealot</a>
            {' '}and{' '}
            <a href="https://www.amazon.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--yellow)', textDecoration: 'none' }}>Amazon</a>
          </p>
        </div>
      </div>
    </section>
  );
}
