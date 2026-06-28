'use client';

import { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { projects } from '@/data/portfolio';

type Category = 'all' | 'web' | 'app' | 'design';

const FILTER_TABS: { key: Category; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'web', label: '웹' },
  { key: 'app', label: '앱' },
  { key: 'design', label: '디자인' },
];

interface ModalProps {
  project: typeof projects[number];
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ModalProps) {
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
    >
      <div
        className="modal-box overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header gradient bar */}
        <div
          className={`h-2 bg-gradient-to-r ${project.gradient}`}
          aria-hidden="true"
        />

        <div className="p-8">
          {/* Close */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3
                id={`modal-title-${project.id}`}
                className="font-display font-bold text-2xl mb-1"
                style={{ color: 'var(--fg)' }}
              >
                {project.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
                {project.description}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="모달 닫기"
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors ml-4 flex-shrink-0"
              style={{
                backgroundColor: 'var(--bg-alt)',
                color: 'var(--fg-2)',
              }}
            >
              ✕
            </button>
          </div>

          {/* Description */}
          <p
            className="text-sm leading-relaxed mb-6"
            style={{ color: 'var(--fg-2)', lineHeight: 1.8 }}
          >
            {project.detail}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex-1 justify-center"
              aria-label={`${project.title} GitHub 보기`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 justify-center"
              aria-label={`${project.title} 라이브 데모 보기`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null);

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-pad bg-base">
      <div className="container-wide">
        <SectionWrapper>
          <span className="section-label">Projects</span>
          <h2 className="section-title mb-3">포트폴리오</h2>
          <p className="section-desc mb-10">
            직접 기획하고 개발한 프로젝트들입니다. 카드를 클릭하면 상세 내용을 확인할 수 있습니다.
          </p>
        </SectionWrapper>

        {/* Filter */}
        <SectionWrapper>
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl mb-10"
            style={{ backgroundColor: 'var(--bg-alt)' }}
            role="tablist"
            aria-label="프로젝트 카테고리 필터"
          >
            {FILTER_TABS.map(({ key, label }) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeFilter === key}
                onClick={() => setActiveFilter(key)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: activeFilter === key ? 'var(--bg-card)' : 'transparent',
                  color: activeFilter === key ? 'var(--accent)' : 'var(--fg-2)',
                  boxShadow: activeFilter === key ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </SectionWrapper>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <SectionWrapper key={project.id} delay={i * 80}>
              <button
                className="project-card card w-full text-left p-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2"
                style={{ '--ring-color': 'var(--accent)' } as React.CSSProperties}
                onClick={() => setSelectedProject(project)}
                aria-label={`${project.title} 상세 보기`}
              >
                {/* Gradient banner */}
                <div
                  className={`relative h-40 bg-gradient-to-br ${project.gradient} overflow-hidden`}
                >
                  {/* Pattern overlay */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                      backgroundSize: '24px 24px',
                    }}
                    aria-hidden="true"
                  />
                  {/* Project title large in background */}
                  <div
                    className="absolute -bottom-3 -right-2 font-display font-black opacity-10 select-none"
                    style={{ fontSize: '4.5rem', color: '#fff', lineHeight: 1 }}
                    aria-hidden="true"
                  >
                    {project.title.split(' ')[0]}
                  </div>
                  {/* Overlay on hover */}
                  <div className="project-overlay">
                    <div className="flex gap-2">
                      <span className="text-xs text-white/80 bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        GitHub
                      </span>
                      <span className="text-xs text-white/80 bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        Live Demo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3
                    className="font-display font-bold text-xl mb-2"
                    style={{ color: 'var(--fg)' }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm mb-4 leading-relaxed"
                    style={{ color: 'var(--fg-2)' }}
                  >
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip text-xs">{tag}</span>
                    ))}
                  </div>
                </div>
              </button>
            </SectionWrapper>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
