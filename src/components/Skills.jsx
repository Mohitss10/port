import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { Monitor, Server, Database, Wrench, Zap } from 'lucide-react';
import { skillCategories } from '../data/skills';

const iconMap = { Monitor, Server, Database, Wrench, Zap };

/* Accent colour per skill tag — used for subtle hover variation */
const skillAccent = {
  'HTML5':               'hover:text-orange-400 hover:border-orange-400/30 hover:bg-orange-400/[0.05]',
  'CSS3':                'hover:text-blue-400   hover:border-blue-400/30   hover:bg-blue-400/[0.05]',
  'JavaScript':          'hover:text-yellow-400 hover:border-yellow-400/30 hover:bg-yellow-400/[0.05]',
  'React.js':            'hover:text-sky-400    hover:border-sky-400/30    hover:bg-sky-400/[0.05]',
  'Next.js':             'hover:text-text-primary hover:border-white/20     hover:bg-white/[0.04]',
  'Tailwind CSS':        'hover:text-cyan-400   hover:border-cyan-400/30   hover:bg-cyan-400/[0.05]',
  'Node.js':             'hover:text-green-400  hover:border-green-400/30  hover:bg-green-400/[0.05]',
  'Express.js':          'hover:text-text-primary hover:border-white/20     hover:bg-white/[0.04]',
  'REST APIs':           'hover:text-indigo-400 hover:border-indigo-400/30 hover:bg-indigo-400/[0.05]',
  'MongoDB':             'hover:text-emerald-400 hover:border-emerald-400/30 hover:bg-emerald-400/[0.05]',
  'Git':                 'hover:text-orange-400 hover:border-orange-400/30 hover:bg-orange-400/[0.05]',
  'GitHub':              'hover:text-text-primary hover:border-white/20     hover:bg-white/[0.04]',
  'VS Code':             'hover:text-blue-400   hover:border-blue-400/30   hover:bg-blue-400/[0.05]',
  'Postman':             'hover:text-orange-400 hover:border-orange-400/30 hover:bg-orange-400/[0.05]',
  'Vercel':              'hover:text-text-primary hover:border-white/20     hover:bg-white/[0.04]',
};

const Skills = () => (
  <section id="skills" className="py-24 bg-bg-secondary" aria-label="Skills section">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">

      {/* Section header */}
      <AnimatedSection className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="section-line" aria-hidden="true" />
          <span className="text-accent font-mono text-xs tracking-widest uppercase">Skills</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
          Technologies I work with
        </h2>
        <p className="text-text-secondary mt-3 max-w-xl leading-relaxed">
          A curated set of technologies and tools I use to build modern, full-stack
          web applications — from UI to APIs to databases.
        </p>
      </AnimatedSection>

      {/* Category grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillCategories.map((category, catIdx) => {
          const Icon = iconMap[category.icon];
          return (
            <AnimatedSection key={category.id} delay={catIdx * 0.09}>
              <div className="h-full p-6 rounded-2xl border border-white/[0.08] bg-bg-card card-glow group hover:border-accent/[0.18]">

                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-lg bg-accent/[0.08] border border-accent/[0.15] group-hover:bg-accent/[0.14] transition-colors">
                    {Icon && <Icon size={17} className="text-accent" aria-hidden="true" />}
                  </div>
                  <h3 className="text-text-primary font-heading font-semibold text-[0.9375rem]">
                    {category.label}
                  </h3>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIdx * 0.09 + skillIdx * 0.045, duration: 0.3 }}
                      className={`px-3 py-1.5 rounded-lg bg-bg-secondary border border-white/[0.08] text-text-secondary text-sm font-mono transition-all duration-200 cursor-default ${
                        skillAccent[skill.name] || 'hover:text-accent hover:border-accent/30 hover:bg-accent/[0.05]'
                      }`}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>

      {/* Bottom note */}
      <AnimatedSection delay={0.5} className="mt-12 text-center">
        <p className="text-text-secondary text-sm font-mono opacity-60">
          // Always learning — currently exploring TypeScript, Docker and more.
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default Skills;
