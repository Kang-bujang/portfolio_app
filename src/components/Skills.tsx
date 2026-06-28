'use client';

import { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { skills, SkillCategory } from '@/data/portfolio';

const TABS: { key: SkillCategory | 'all'; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'tools', label: 'Tools & DevOps' },
];

const SKILL_ICONS: Record<string, string> = {
  React: '⚛',
  TypeScript: 'TS',
  'Next.js': '▲',
  'Tailwind CSS': '~',
  'Vue.js': '◆',
  Figma: '✦',
  'Node.js': '⬡',
  NestJS: '⬡',
  PostgreSQL: '🐘',
  MongoDB: '◉',
  Redis: '⬟',
  GraphQL: '◈',
  Git: '⑂',
  Docker: '⬡',
  AWS: '☁',
  Vercel: '▲',
  Jest: '✓',
  'GitHub Actions': '∞',
};

const LEVEL_LABELS: Record<string, string> = {
  Expert: '전문가',
  Proficient: '숙련',
  Familiar: '기초',
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<SkillCategory | 'all'>('all');

  const filtered = activeTab === 'all'
    ? skills
    : skills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="section-pad bg-base">
      <div className="container-wide">
        <SectionWrapper>
          <span className="section-label">Skills</span>
          <h2 className="section-title mb-3">기술 스택</h2>
          <p className="section-desc mb-10">
            다양한 프로젝트 경험을 통해 검증된 기술들을 보유하고 있습니다.
          </p>
        </SectionWrapper>

        {/* Tabs */}
        <SectionWrapper>
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl mb-10"
            style={{ backgroundColor: 'var(--bg-alt)' }}
            role="tablist"
            aria-label="기술 카테고리 필터"
          >
            {TABS.map(({ key, label }) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeTab === key}
                onClick={() => setActiveTab(key)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: activeTab === key ? 'var(--bg-card)' : 'transparent',
                  color: activeTab === key ? 'var(--accent)' : 'var(--fg-2)',
                  boxShadow: activeTab === key ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </SectionWrapper>

        {/* Cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 stagger">
          {filtered.map((skill) => (
            <SectionWrapper key={skill.name}>
              <div
                className="card flex flex-col items-center gap-3 p-5 cursor-default"
                style={{ minHeight: '120px', justifyContent: 'center' }}
              >
                {/* Icon */}
                <span
                  className="font-mono font-bold text-xl w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                  aria-hidden="true"
                >
                  {SKILL_ICONS[skill.name] ?? skill.name.charAt(0)}
                </span>

                {/* Name */}
                <span
                  className="text-sm font-semibold text-center leading-tight"
                  style={{ color: 'var(--fg)' }}
                >
                  {skill.name}
                </span>

                {/* Level badge */}
                <span
                  className={`chip text-xs level-${skill.level.toLowerCase()}`}
                >
                  {LEVEL_LABELS[skill.level]}
                </span>
              </div>
            </SectionWrapper>
          ))}
        </div>

        {/* Legend */}
        <SectionWrapper delay={200}>
          <div
            className="flex flex-wrap gap-4 mt-10 pt-6"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <span className="text-xs" style={{ color: 'var(--fg-muted)' }}>숙련도 기준:</span>
            {[
              { level: 'Expert', label: '전문가 — 심화 활용, 프로덕션 경험 다수' },
              { level: 'Proficient', label: '숙련 — 실무 적용 가능, 팀 프로젝트 경험' },
              { level: 'Familiar', label: '기초 — 학습 완료, 사이드 프로젝트 경험' },
            ].map(({ level, label }) => (
              <div key={level} className="flex items-center gap-2">
                <span className={`chip level-${level.toLowerCase()}`}>{LEVEL_LABELS[level]}</span>
                <span className="text-xs" style={{ color: 'var(--fg-muted)' }}>{label}</span>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
