import SectionWrapper from './SectionWrapper';
import { experiences } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-alt">
      <div className="container-wide">
        <SectionWrapper>
          <span className="section-label">Experience</span>
          <h2 className="section-title mb-3">경력 사항</h2>
          <p className="section-desc mb-14">
            다양한 환경에서 쌓아온 실무 경험들입니다.
          </p>
        </SectionWrapper>

        <div className="max-w-2xl">
          <div className="timeline">
            {experiences.map((exp, i) => (
              <SectionWrapper key={i} delay={i * 120}>
                <article className="timeline-item">
                  <div className="timeline-dot" aria-hidden="true" />

                  <div
                    className="card p-6 ml-1 group"
                    style={{ cursor: 'default' }}
                  >
                    {/* Period */}
                    <time
                      className="text-xs font-semibold tracking-wider uppercase mb-3 block"
                      style={{ color: 'var(--accent)' }}
                    >
                      {exp.period}
                    </time>

                    {/* Company & Role */}
                    <h3
                      className="font-display font-bold text-xl mb-0.5"
                      style={{ color: 'var(--fg)' }}
                    >
                      {exp.company}
                    </h3>
                    <p
                      className="text-sm font-medium mb-4"
                      style={{ color: 'var(--fg-2)' }}
                    >
                      {exp.role}
                    </p>

                    {/* Tasks */}
                    <ul className="flex flex-col gap-2 mb-5">
                      {exp.tasks.map((task, j) => (
                        <li
                          key={j}
                          className="flex gap-2 text-sm leading-relaxed"
                          style={{ color: 'var(--fg-2)' }}
                        >
                          <span
                            className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                            style={{ backgroundColor: 'var(--accent)' }}
                            aria-hidden="true"
                          />
                          {task}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="chip">{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
