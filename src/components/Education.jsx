import AnimatedSection from './AnimatedSection';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => (
  <section id="education" className="py-24 bg-bg-primary" aria-label="Education section">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">

      {/* Section header */}
      <AnimatedSection className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="section-line" aria-hidden="true" />
          <span className="text-accent font-mono text-xs tracking-widest uppercase">Education</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
          Academic background
        </h2>
      </AnimatedSection>

      {/* Education card */}
      <AnimatedSection delay={0.1}>
        <div className="max-w-2xl p-8 rounded-2xl border border-white/[0.08] bg-bg-card card-glow hover:border-accent/[0.18] transition-all">
          <div className="flex items-start gap-5">

            {/* Icon */}
            <div className="p-3.5 rounded-xl bg-accent/[0.08] border border-accent/[0.18] flex-shrink-0">
              <GraduationCap size={28} className="text-accent" aria-hidden="true" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-text-primary font-heading font-bold text-xl mb-0.5">
                Bachelor of Technology
              </h3>
              <p className="text-accent font-semibold text-[0.9375rem] mb-4">
                Computer Science and Engineering
              </p>

              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-text-secondary text-sm">
                  <MapPin size={13} className="text-accent/70 flex-shrink-0" aria-hidden="true" />
                  <span>Prince G.H. Raisoni University, Saikheda</span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary text-sm">
                  <Calendar size={13} className="text-accent/70 flex-shrink-0" aria-hidden="true" />
                  <span>Graduating 2026</span>
                </div>
              </div>

              {/* Core areas */}
              <div className="pt-4 border-t border-white/[0.07]">
                <p className="text-text-secondary text-xs font-mono mb-3 opacity-60">
                  // core curriculum areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Data Structures',
                    'Algorithms',
                    'Web Development',
                    'Database Management',
                    'Software Engineering',
                    'Operating Systems',
                  ].map(subject => (
                    <span
                      key={subject}
                      className="px-2.5 py-1 rounded-md text-xs font-mono border border-white/[0.08] text-text-secondary bg-bg-secondary"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default Education;
