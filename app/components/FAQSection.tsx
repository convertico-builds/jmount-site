'use client';
import { useEffect, useRef, useState } from 'react';

const faqs = [
  {
    q: 'How does J-MOUNT™ attach to my bike?',
    a: 'J-MOUNT™ features a flat baseplate that mounts on any surface, plus a handlebar clamp for 30mm diameter bars. Optional aluminum clamps are available for 12mm cross bars as an extra purchase.',
  },
  {
    q: 'Will it fit my phone or GPS device?',
    a: 'Each J-MOUNT™ product listing includes the model name and compatible device list. Phone mounts have inner dimensions listed in millimetres — a quick Google search of your device\'s dimensions is all you need to confirm fitment.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes. Order through Amazon.com for worldwide delivery, or contact Curtis Mobile (debtors@curtismobile.co.za) for direct export from South Africa.',
  },
  {
    q: 'What is the guarantee?',
    a: 'All J-MOUNT™ products carry a 12-month guarantee against manufacturing defects. Crash damage is not covered. To claim, contact jay@j-mount.com with your original invoice and we\'ll arrange a replacement.',
  },
  {
    q: 'Can I get a custom product for my company or vehicle?',
    a: 'Yes — J-MOUNT\'s patented vibration dampening can be applied to custom applications. Contact jay@j-mount.com to discuss product development, manufacturing quantities, and lead times.',
  },
  {
    q: 'My device isn\'t listed — what do I do?',
    a: 'Use the "next product" suggestion form on our products page to submit a demand indication. Community requests directly influence our product roadmap. Your feedback shapes what we build next.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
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
      id="faq"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--dark)' }}
    >
      <div className="container-max" style={{ maxWidth: '760px' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="eyebrow">◈ Common Questions</div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#fff', marginBottom: '1rem' }}>
            Got Questions?<br />
            <span style={{ color: 'var(--yellow)' }}>We&apos;ve Got Answers.</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                background: 'var(--mid)',
                border: `1px solid ${openIndex === i ? 'var(--purple)' : 'var(--border)'}`,
                borderRadius: '10px',
                overflow: 'hidden',
                transition: 'border-color 0.25s',
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem 1.5rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  gap: '1rem',
                }}
              >
                <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem', lineHeight: 1.4 }}>
                  {faq.q}
                </span>
                <span
                  style={{
                    color: openIndex === i ? 'var(--yellow)' : 'var(--muted)',
                    fontSize: '1.4rem',
                    lineHeight: 1,
                    flexShrink: 0,
                    transition: 'color 0.2s, transform 0.25s',
                    transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)',
                    display: 'inline-block',
                  }}
                >
                  +
                </span>
              </button>

              {openIndex === i && (
                <div
                  style={{
                    padding: '0 1.5rem 1.25rem',
                    color: 'var(--muted)',
                    fontSize: '0.88rem',
                    lineHeight: 1.75,
                    borderTop: '1px solid var(--border)',
                    paddingTop: '1rem',
                  }}
                >
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact prompt */}
        <div
          className="reveal"
          style={{
            marginTop: '2.5rem',
            textAlign: 'center',
            color: 'var(--muted)',
            fontSize: '0.9rem',
          }}
        >
          Still have questions?{' '}
          <a
            href="mailto:jay@j-mount.com"
            style={{ color: 'var(--yellow)', textDecoration: 'none', fontWeight: 700 }}
          >
            Email Jay directly →
          </a>
        </div>
      </div>
    </section>
  );
}
