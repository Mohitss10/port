import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { projects } from '../data/projects';
import { thumbnailMap } from './ProjectThumbnail';

/* Inline GitHub mark — lucide-react in this project has no Github icon */
const GithubIcon = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

/* Technology tag colours — updated to match new indigo palette */
const techColors = {
  'React.js':          'text-sky-400    bg-sky-400/[0.09]    border-sky-400/20',
  'React':             'text-sky-400    bg-sky-400/[0.09]    border-sky-400/20',
  'Node.js':           'text-green-500  bg-green-500/[0.09]  border-green-500/20',
  'Express.js':        'text-slate-400  bg-slate-400/[0.09]  border-slate-400/20',
  'MongoDB':           'text-emerald-400 bg-emerald-400/[0.09] border-emerald-400/20',
  'Next.js':           'text-white/80   bg-white/[0.07]      border-white/[0.14]',
  'JavaScript':        'text-yellow-400 bg-yellow-400/[0.09] border-yellow-400/20',
  'Tailwind CSS':      'text-cyan-400   bg-cyan-400/[0.09]   border-cyan-400/20',
  'Clerk':             'text-violet-400 bg-violet-400/[0.09] border-violet-400/20',
  'Vite':              'text-purple-400 bg-purple-400/[0.09] border-purple-400/20',
  'Unity':             'text-slate-300  bg-slate-300/[0.09]  border-slate-300/20',
  'Augmented Reality': 'text-pink-400   bg-pink-400/[0.09]   border-pink-400/20',
  'C#':                'text-orange-400 bg-orange-400/[0.09] border-orange-400/20',
  'APIs':              'text-indigo-400 bg-indigo-400/[0.09] border-indigo-400/20',
  'AI/ML':             'text-rose-400   bg-rose-400/[0.09]   border-rose-400/20',
};
const DEFAULT_TAG = 'text-text-secondary bg-white/[0.05] border-white/[0.1]';

/* ── Individual project card ── */
const ProjectCard = ({ project, index }) => {
  const Thumbnail = thumbnailMap[project.id];

  return (
    <AnimatedSection delay={index * 0.09} className="h-full">
      <motion.article
        className="relative h-full rounded-2xl border border-white/[0.08] bg-bg-card overflow-hidden group flex flex-col"
        whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      >
        {/* ── Thumbnail / visual header ── */}
        <div
          className="relative h-52 flex-shrink-0 overflow-hidden"
          style={{ background: `linear-gradient(140deg, ${project.accentColor}14 0%, ${project.accentColor}05 60%, transparent 100%)` }}
        >
          {Thumbnail && <Thumbnail accent={project.accentColor} />}

          {/* Hover overlay */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `linear-gradient(140deg, ${project.accentColor}0A 0%, transparent 70%)` }}
            aria-hidden="true"
          />
          {/* Border glow on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ boxShadow: `inset 0 0 0 1px ${project.accentColor}30` }}
            aria-hidden="true"
          />

          {/* Top-right live badge */}
          <div
            className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono backdrop-blur-md"
            style={{
              background: `${project.accentColor}18`,
              border: `1px solid ${project.accentColor}35`,
              color: project.accentColor,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: project.accentColor }}
            />
            Live
          </div>
        </div>

        {/* ── Card body ── */}
        <div className="flex flex-col flex-1 p-6 gap-4">
          {/* Title row */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-text-primary font-heading font-bold text-xl leading-tight mb-1">
                {project.name}
              </h3>
              <span
                className="text-xs font-mono px-2 py-0.5 rounded-md"
                style={{
                  color: project.accentColor,
                  background: `${project.accentColor}12`,
                  border: `1px solid ${project.accentColor}25`,
                }}
              >
                {project.tagline}
              </span>
            </div>
            <motion.div
              className="text-text-secondary/40 group-hover:text-text-secondary transition-colors flex-shrink-0 mt-0.5"
              whileHover={{ rotate: 45, scale: 1.1 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <ArrowUpRight size={18} />
            </motion.div>
          </div>

          {/* Description */}
          <p className="text-text-secondary text-sm leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Tech stack tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map(tech => (
              <span
                key={tech}
                className={`px-2.5 py-1 rounded-md text-xs font-mono border ${techColors[tech] || DEFAULT_TAG}`}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            {/* Primary: Live Demo */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} live demo`}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg font-heading font-semibold text-sm text-white transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] flex-1"
              style={{ background: project.accentColor }}
            >
              <ExternalLink size={13} aria-hidden="true" />
              Live Demo
            </a>

            {/* Secondary: GitHub or extra link */}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} source on GitHub`}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/[0.1] text-text-secondary font-medium text-sm hover:border-white/[0.2] hover:text-text-primary hover:bg-white/[0.04] transition-all duration-200"
              >
                <GithubIcon size={14} aria-hidden="true" />
                Code
              </a>
            ) : project.secondaryUrl ? (
              <a
                href={project.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.secondaryLabel} — ${project.name}`}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/[0.1] text-text-secondary font-medium text-sm hover:border-white/[0.2] hover:text-text-primary hover:bg-white/[0.04] transition-all duration-200"
              >
                <ExternalLink size={13} aria-hidden="true" />
                {project.secondaryLabel || 'View'}
              </a>
            ) : null}
          </div>
        </div>
      </motion.article>
    </AnimatedSection>
  );
};

/* ── Section ── */
const Projects = () => (
  <section id="projects" className="py-24 bg-bg-primary" aria-label="Projects section">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">

      {/* Section header */}
      <AnimatedSection className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="section-line" aria-hidden="true" />
          <span className="text-accent font-mono text-xs tracking-widest uppercase">Projects</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
          Things I've built
        </h2>
        <p className="text-text-secondary mt-3 max-w-xl leading-relaxed">
          A selection of real projects spanning full-stack collaboration tools,
          AI-powered platforms and augmented reality experiences.
        </p>
      </AnimatedSection>

      {/* 2-column grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* GitHub CTA */}
      <AnimatedSection delay={0.4} className="mt-12 text-center">
        <a
          href="https://github.com/Mohitss10"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors text-sm group"
          aria-label="View more projects on GitHub"
        >
          <GithubIcon size={15} aria-hidden="true" />
          See more on GitHub
          <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
        </a>
      </AnimatedSection>
    </div>
  </section>
);

export default Projects;
