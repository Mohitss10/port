import AnimatedSection from './AnimatedSection';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Web Development Intern',
    company: 'Uptoskills',
    duration: 'February 2026 – May 2026',
    type: 'Internship',
    highlights: [
      'Developed and improved responsive user interface components for web applications.',
      'Worked with React.js and Tailwind CSS to build modern, accessible frontend experiences.',
      'Integrated and consumed REST APIs to connect frontend interfaces with backend services.',
      'Worked with Node.js and MongoDB in full-stack application development tasks.',
      'Collaborated on debugging, UI improvements and streamlining development workflows.',
      'Used Git and GitHub for version control and collaborative development practices.',
    ],
  },
];

const Experience = () => (
  <section id="experience" className="py-24 bg-bg-secondary" aria-label="Experience section">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">

      {/* Section header */}
      <AnimatedSection className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="section-line" aria-hidden="true" />
          <span className="text-accent font-mono text-xs tracking-widest uppercase">Experience</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
          Professional journey
        </h2>
      </AnimatedSection>

      {/* Timeline */}
      <div className="max-w-3xl">
        {experiences.map((exp, idx) => (
          <AnimatedSection key={exp.id} delay={idx * 0.1}>
            <div className="relative pl-7 pb-10 last:pb-0">

              {/* Vertical timeline line */}
              <div
                className="absolute left-0 top-3 bottom-0 w-px timeline-gradient"
                aria-hidden="true"
              />

              {/* Timeline dot */}
              <div
                className="absolute left-0 top-3 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-accent ring-[3px] ring-bg-secondary"
                aria-hidden="true"
              />

              {/* Content card */}
              <div className="ml-6 p-6 rounded-2xl border border-white/[0.08] bg-bg-card card-glow hover:border-accent/[0.18]">

                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-text-primary font-heading font-bold text-xl mb-1.5">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Briefcase size={13} className="text-accent" aria-hidden="true" />
                      <span className="text-accent font-semibold text-sm">{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono border border-accent/20 text-accent bg-accent/[0.07]">
                      {exp.type}
                    </span>
                    <div className="flex items-center gap-1.5 text-text-secondary text-xs font-mono">
                      <Calendar size={11} aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Bullet highlights */}
                <ul className="space-y-2.5" role="list">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed">
                      <ChevronRight
                        size={13}
                        className="text-accent mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
