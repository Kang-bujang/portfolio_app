'use client';

import { useEffect, useRef } from 'react';
import SectionWrapper from './SectionWrapper';
import { aboutInfo, personalInfo } from '@/data/portfolio';

interface CounterProps {
  value: number;
  label: string;
}

function StatCounter({ value, label }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = 0;
        const duration = 1400;
        const startTime = performance.now();

        function step(now: number) {
          const elapsed = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          el!.textContent = String(Math.round(start + (value - start) * eased));
          if (elapsed < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="text-center">
      <div
        className="font-display font-bold mb-1"
        style={{ fontSize: '2.5rem', color: 'var(--accent)', lineHeight: 1 }}
      >
        <span ref={ref}>0</span>
        <span>+</span>
      </div>
      <p className="text-sm" style={{ color: 'var(--fg-2)' }}>{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-pad bg-alt">
      <div className="container-wide">
        <SectionWrapper>
          <span className="section-label">About Me</span>
          <h2 className="section-title mb-12">나를 소개합니다</h2>
        </SectionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Avatar + Stats */}
          <SectionWrapper>
            <div className="flex flex-col items-center gap-10">
              {/* Avatar (CSS art — no image needed) */}
              <div
                className="relative w-52 h-52 rounded-2xl flex items-center justify-center select-none"
                style={{
                  background: 'linear-gradient(135deg, var(--accent) 0%, #9c6bc0 100%)',
                  boxShadow: '0 20px 60px rgba(92,107,192,0.35)',
                }}
              >
                <span
                  className="font-display font-bold"
                  style={{ fontSize: '4rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1 }}
                  aria-label="강성윤 이니셜"
                >
                  KS
                </span>
                {/* Decorative ring */}
                <div
                  className="absolute -inset-3 rounded-2xl opacity-25"
                  style={{ border: '2px dashed var(--accent)' }}
                  aria-hidden="true"
                />
              </div>

              {/* Stats */}
              <div
                className="w-full grid grid-cols-2 gap-6 p-8 rounded-2xl"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                {aboutInfo.stats.map((stat) => (
                  <StatCounter key={stat.label} value={stat.value} label={stat.label} />
                ))}
              </div>
            </div>
          </SectionWrapper>

          {/* Right: Bio + Details */}
          <SectionWrapper delay={100}>
            <div className="flex flex-col gap-6">
              {/* Bio paragraphs */}
              <div className="flex flex-col gap-4">
                {aboutInfo.bio.map((paragraph, i) => (
                  <p
                    key={i}
                    className="leading-relaxed"
                    style={{ color: 'var(--fg-2)', fontSize: '1.0625rem', lineHeight: 1.8 }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Details grid */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-6 mt-2"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                {aboutInfo.details.map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--fg-muted)' }}>
                      {label}
                    </span>
                    <span className="text-sm font-medium" style={{ color: 'var(--fg)' }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href={personalInfo.resumeUrl}
                className="btn-primary self-start mt-2"
                download
                aria-label="이력서 PDF 다운로드"
              >
                이력서 다운로드
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </a>
            </div>
          </SectionWrapper>
        </div>
      </div>
    </section>
  );
}
