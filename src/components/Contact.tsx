'use client';

import { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { contactInfo, personalInfo } from '@/data/portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name || form.name.trim().length < 2) errors.name = '이름은 2자 이상 입력해주세요.';
  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = '유효한 이메일 주소를 입력해주세요.';
  if (!form.message || form.message.trim().length < 10) errors.message = '메시지는 10자 이상 입력해주세요.';
  return errors;
}

const CONTACT_ITEMS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: '이메일',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.27-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: '전화',
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/[^+\d]/g, '')}`,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: '위치',
    value: contactInfo.location,
    href: undefined,
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus('sending');
    // EmailJS integration point:
    // await emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', formRef.current, 'PUBLIC_KEY');
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  }

  return (
    <section id="contact" className="section-pad bg-alt">
      <div className="container-wide">
        <SectionWrapper>
          <span className="section-label">Contact</span>
          <h2 className="section-title mb-3">연락하기</h2>
          <p className="section-desc mb-14">
            프로젝트 협업이나 채용 문의는 언제든지 환영합니다.
          </p>
        </SectionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Contact info */}
          <SectionWrapper className="lg:col-span-2">
            <div className="flex flex-col gap-6">
              {/* Info cards */}
              {CONTACT_ITEMS.map(({ icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 p-5 rounded-xl"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--fg-muted)' }}>
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-medium transition-colors"
                        style={{ color: 'var(--fg)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fg)')}
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium" style={{ color: 'var(--fg)' }}>{value}</span>
                    )}
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div
                className="flex gap-3 pt-2"
              >
                {[
                  { href: personalInfo.github, label: 'GitHub' },
                  { href: personalInfo.linkedin, label: 'LinkedIn' },
                ].map(({ href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium text-center transition-all"
                    style={{
                      border: '1.5px solid var(--border)',
                      color: 'var(--fg-2)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                      (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                      (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--accent-soft)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                      (e.currentTarget as HTMLElement).style.color = 'var(--fg-2)';
                      (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                    }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </SectionWrapper>

          {/* Right: Form */}
          <SectionWrapper delay={100} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-8 rounded-2xl"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
              }}
            >
              {/* Success message */}
              {status === 'success' && (
                <div
                  className="flex items-center gap-3 p-4 rounded-xl mb-6 text-sm font-medium"
                  style={{ backgroundColor: 'rgba(16,185,129,0.1)', color: '#059669' }}
                  role="alert"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  메시지가 전송되었습니다. 빠른 시일 내에 답변드리겠습니다.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="form-label">이름 *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="홍길동"
                    className="form-input"
                    aria-required="true"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="text-xs mt-1" style={{ color: '#ef4444' }} role="alert">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="form-label">이메일 *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className="form-input"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-xs mt-1" style={{ color: '#ef4444' }} role="alert">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="subject" className="form-label">제목</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="문의 제목을 입력하세요"
                  className="form-input"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="form-label">메시지 *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="문의 내용을 자유롭게 작성해주세요."
                  className="form-input resize-none"
                  aria-required="true"
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="text-xs mt-1" style={{ color: '#ef4444' }} role="alert">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full justify-center"
                style={{
                  opacity: status === 'sending' ? 0.75 : 1,
                  cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'sending' ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="2" x2="12" y2="6"/>
                      <line x1="12" y1="18" x2="12" y2="22"/>
                      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
                      <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                      <line x1="2" y1="12" x2="6" y2="12"/>
                      <line x1="18" y1="12" x2="22" y2="12"/>
                      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
                      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                    </svg>
                    전송 중...
                  </>
                ) : (
                  <>
                    메시지 전송
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </SectionWrapper>
        </div>
      </div>
    </section>
  );
}
