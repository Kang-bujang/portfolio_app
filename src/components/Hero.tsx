'use client';

import { useState, useEffect } from 'react';
import { personalInfo } from '@/data/portfolio';

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}

export default function Hero() {
  const { greeting, name, titles, email, github, linkedin, resumeUrl } = personalInfo;

  const [displayText, setDisplayText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const current = titles[titleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      const speed = isDeleting ? 45 : 95;
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? current.substring(0, displayText.length - 1)
            : current.substring(0, displayText.length + 1)
        );
      }, speed);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex, titles, mounted]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 hero-grid opacity-40"
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(156,107,192,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="container-wide relative z-10 flex flex-col items-start max-w-3xl">
        {/* Greeting */}
        <p
          className="text-sm font-semibold tracking-widest uppercase mb-4 opacity-0"
          style={{
            color: 'var(--accent)',
            animation: 'fadeInUp 0.6s 0.1s ease both',
          }}
        >
          {greeting}
        </p>

        {/* Name */}
        <h1
          className="font-display font-bold leading-none mb-4 opacity-0"
          style={{
            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            letterSpacing: '-0.03em',
            color: 'var(--fg)',
            animation: 'fadeInUp 0.6s 0.25s ease both',
          }}
        >
          {name}
        </h1>

        {/* Typing title */}
        <div
          className="flex items-center gap-1 mb-6 opacity-0"
          style={{ animation: 'fadeInUp 0.6s 0.4s ease both' }}
        >
          <span
            className="font-display font-medium"
            style={{
              fontSize: 'clamp(1.25rem, 3vw, 1.875rem)',
              color: 'var(--fg-2)',
            }}
          >
            {displayText}
          </span>
          <span
            className="animate-blink"
            style={{
              display: 'inline-block',
              width: '2px',
              height: 'clamp(1.4rem, 3vw, 2rem)',
              backgroundColor: 'var(--accent)',
              borderRadius: '1px',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Headline */}
        <p
          className="text-base leading-relaxed mb-10 max-w-lg opacity-0 whitespace-pre-line"
          style={{
            color: 'var(--fg-2)',
            fontSize: '1.0625rem',
            animation: 'fadeInUp 0.6s 0.55s ease both',
          }}
        >
          {personalInfo.headline}
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-wrap gap-4 mb-12 opacity-0"
          style={{ animation: 'fadeInUp 0.6s 0.7s ease both' }}
        >
          <a href="#projects" className="btn-primary">
            프로젝트 보기
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href={resumeUrl} className="btn-outline" download aria-label="이력서 다운로드">
            이력서 다운로드
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </a>
        </div>

        {/* Social links */}
        <div
          className="flex items-center gap-4 opacity-0"
          style={{ animation: 'fadeInUp 0.6s 0.85s ease both' }}
        >
          {[
            { href: github, icon: <GithubIcon />, label: 'GitHub' },
            { href: linkedin, icon: <LinkedinIcon />, label: 'LinkedIn' },
            { href: `mailto:${email}`, icon: <MailIcon />, label: 'Email' },
          ].map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                border: '1.5px solid var(--border)',
                color: 'var(--fg-muted)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--accent-soft)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLElement).style.color = 'var(--fg-muted)';
                (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
              }}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-y opacity-0"
        style={{ animation: 'fadeIn 1s 1.4s ease both' }}
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--fg-muted)' }}>
          Scroll
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fg-muted)' }}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </section>
  );
}
