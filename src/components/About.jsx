import AnimatedSection from './AnimatedSection';
import { Code2, Layers, Zap } from 'lucide-react';

const highlights = [
  {
    Icon: Code2,
    title: 'Modern Stack',
    description:
      'Working across the full stack with React, Next.js, Node.js and modern JavaScript — from pixel-perfect UI to robust APIs.',
  },
  {
    Icon: Layers,
    title: 'Full-Stack Focus',
    description:
      'Building complete web applications — responsive interfaces, RESTful APIs, and MongoDB-backed databases.',
  },
  {
    Icon: Zap,
    title: 'Continuous Learning',
    description:
      'Constantly exploring new tools and improving skills through real projects, internship experience and self-driven development.',
  },
];

const techHighlights = [
  'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS',
];

const codeSnippet = [
  { comment: true,  text: '// Currently' },
  { kw: 'const', name: 'status', value: '"B.Tech CSE — Graduating 2026"' },
  { kw: 'const', name: 'focus',  value: '"Full-Stack Development"' },
  { kw: 'const', name: 'goal',   value: '"Impactful Web Applications"' },
];

const About = () => (
  <section id="about" className="py-24 bg-bg-primary" aria-label="About section">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">

      {/* Section header */}
      <AnimatedSection className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="section-line" aria-hidden="true" />
          <span className="text-accent font-mono text-xs tracking-widest uppercase">About Me</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
          Passionate about building{' '}
          <span className="gradient-text">great web experiences</span>
        </h2>
      </AnimatedSection>

      <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-start">

        {/* ── Left: Text ── */}
        <div className="space-y-6">
          <AnimatedSection delay={0.08}>
            <p className="text-text-secondary text-[1.0625rem] leading-relaxed">
              I'm a{' '}
              <span className="text-text-primary font-medium">2026 Computer Science graduate</span>{' '}
              and Full-Stack Web Developer with a genuine passion for creating web
              applications that are both functional and visually refined.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.14}>
            <p className="text-text-secondary leading-relaxed">
              My development journey has been shaped by curiosity and a love for solving
              practical problems through code. I enjoy building{' '}
              <span className="text-text-primary">responsive user interfaces</span>, working
              with{' '}
              <span className="text-text-primary">modern JavaScript technologies</span>, and
              creating full-stack applications that deliver real value to users.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-text-secondary leading-relaxed">
              From integrating REST APIs to designing database schemas with MongoDB, I
              approach every project with attention to detail and a focus on clean,
              maintainable code. I'm always looking for new technologies to explore
              and meaningful challenges to take on.
            </p>
          </AnimatedSection>

          {/* Tech highlights */}
          <AnimatedSection delay={0.26}>
            <div className="pt-3">
              <p className="text-text-secondary text-xs font-mono mb-3 opacity-60">
                // primary technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {techHighlights.map(tech => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-bg-card text-text-secondary text-sm font-mono hover:border-accent/30 hover:text-accent hover:bg-accent/[0.05] transition-all duration-200 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* ── Right: Highlight cards + code snippet ── */}
        <div className="space-y-4">
          {highlights.map(({ Icon, title, description }, i) => (
            <AnimatedSection key={title} delay={0.15 + i * 0.1} direction="left">
              <div className="p-5 rounded-xl border border-white/[0.08] bg-bg-card card-glow group hover:border-accent/[0.18]">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-accent/[0.08] border border-accent/[0.15] group-hover:bg-accent/[0.13] transition-colors flex-shrink-0">
                    <Icon size={19} className="text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-text-primary font-heading font-semibold mb-1 text-[0.95rem]">
                      {title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}

          {/* Decorative code snippet */}
          <AnimatedSection delay={0.45} direction="left">
            <div
              className="p-5 rounded-xl border border-dashed border-accent/[0.18] bg-accent/[0.02]"
              aria-label="Code snippet representing current status"
            >
              <div className="font-mono text-[12.5px] leading-6 space-y-0.5">
                {codeSnippet.map((line, i) =>
                  line.comment ? (
                    <div key={i} className="text-text-secondary/40">{line.text}</div>
                  ) : (
                    <div key={i}>
                      <span className="text-purple-400">{line.kw} </span>
                      <span className="text-sky-400">{line.name}</span>
                      <span className="text-text-secondary/60"> = </span>
                      <span className="text-accent">"{line.value}"</span>
                      <span className="text-text-secondary/40">;</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  </section>
);

export default About;
