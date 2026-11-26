import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, ChevronRight } from 'lucide-react';


/* ── Animation variants ── */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.25 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

/* ── Synthetic code snippet for the terminal visual ── */
const codeLines = [
  { type: 'comment',  text: '// Full-Stack Developer' },
  { type: 'keyword',  kw: 'const', rest: ' developer = {' },
  { type: 'prop',     key: '  name:',    value: '"Mohit Gawande",' },
  { type: 'prop',     key: '  role:',    value: '"Full-Stack Dev",' },
  { type: 'prop',     key: '  stack:',   value: '["React", "Node.js"],' },
  { type: 'prop',     key: '  focus:',   value: '"Web Applications",' },
  { type: 'prop',     key: '  status:',  value: '"Available ✓",' },
  { type: 'bracket',  text: '};' },
  { type: 'empty' },
  { type: 'export',   text: 'export default developer;' },
];

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-bg-primary"
      aria-label="Hero section"
    >
      {/* Dot-grid background */}
      <div className="absolute inset-0 dot-grid" aria-hidden="true" />

      {/* Soft radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(79,255,176,0.045) 0%, transparent 70%)',
        }}
      />

      {/* Top/bottom fades */}
      {/* <div aria-hidden="true" className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-bg-primary to-transparent" />
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-bg-primary to-transparent" /> */}

      {/* ════ Content ════ */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

          {/* ── Left: text ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="space-y-7"
          >
            {/* Label */}
            <motion.div variants={item} className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              <span className="text-accent font-mono text-xs font-medium tracking-widest uppercase">
                Hello, I'm Mohit Gawande
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-heading font-bold leading-[1.08] tracking-tight text-text-primary"
            >
              Building digital{' '}
              <span className="gradient-text">experiences</span>{' '}
              that are{' '}
              <span className="text-accent">useful</span>
              {', '}modern{' '}
              and{' '}
              <span className="relative inline-block">
                scalable
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full"
                  style={{ background: 'rgba(79,255,176,0.35)' }}
                />
              </span>
              .
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={item}
              className="text-text-secondary text-lg leading-relaxed max-w-[500px]"
            >
              Full-Stack Web Developer focused on React, Next.js and modern web
              technologies. 2026 CS graduate passionate about crafting responsive,
              practical applications.
            </motion.p>

            {/* Availability badge */}
            <motion.div variants={item}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/[0.07]">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                <span className="text-accent text-xs font-medium tracking-wide">
                  Open to opportunities
                </span>
              </div>
            </motion.div>

            {/* CTA buttons */}
            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('projects')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-bg-primary font-heading font-semibold text-sm hover:bg-accent-dim transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
                aria-label="View Projects"
              >
                View Projects
                <ChevronRight size={16} aria-hidden="true" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.1] text-text-primary font-medium text-sm hover:border-white/[0.2] hover:bg-white/[0.04] transition-all duration-200"
                aria-label="Contact Me"
              >
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </button>

              <a
                href="/resume.pdf"
                download="Mohit_Gawande_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.08] text-text-secondary font-medium text-sm hover:border-white/[0.15] hover:text-text-primary hover:bg-white/[0.04] transition-all duration-200"
                aria-label="Download Resume"
              >
                <Download size={16} aria-hidden="true" />
                Resume
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={item} className="flex items-center gap-5 pt-1">
              <a
                href="https://github.com/Mohitss10"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm group"
                aria-label="GitHub profile of Mohit Gawande"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="currentColor"
                  className="group-hover:scale-110 transition-transform"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.25 3.6 1.6.1-.73.4-1.22.72-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"
                  />
                </svg>
                <span>GitHub</span>
              </a>
              <div className="w-px h-4 bg-white/[0.1]" aria-hidden="true" />
              <a
                href="https://linkedin.com/in/mohit-gawande-774402253/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm group"
                aria-label="LinkedIn profile of Mohit Gawande"
              >
    <svg
  xmlns="http://www.w3.org/2000/svg"
  width="17"
  height="17"
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
>
  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
</svg>
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right: Terminal visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden lg:flex justify-center items-center"
            aria-hidden="true"
          >
            <div className="relative">
              {/* Glow behind terminal */}
              <div
                className="absolute -inset-6 rounded-3xl opacity-40"
                style={{ background: 'radial-gradient(ellipse at center, rgba(79,255,176,0.08) 0%, transparent 70%)' }}
              />

              {/* Terminal window */}
              <div className="relative w-[460px] rounded-2xl border border-white/[0.1] bg-bg-card overflow-hidden shadow-2xl">
                {/* Title bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.07] bg-bg-secondary">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  <span className="ml-auto text-text-secondary text-xs font-mono opacity-60">developer.js</span>
                </div>

                {/* Code lines */}
                <div className="p-6 font-mono text-[13px] leading-[1.75] space-y-0.5">
                  {codeLines.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + i * 0.07, duration: 0.3 }}
                    >
                      {line.type === 'comment' && (
                        <span className="text-text-secondary/40">{line.text}</span>
                      )}
                      {line.type === 'keyword' && (
                        <span>
                          <span className="text-purple-400">{line.kw}</span>
                          <span className="text-text-primary">{line.rest}</span>
                        </span>
                      )}
                      {line.type === 'prop' && (
                        <span>
                          <span className="text-sky-400">{line.key}</span>
                          <span className="text-accent"> {line.value}</span>
                        </span>
                      )}
                      {line.type === 'bracket' && (
                        <span className="text-text-primary">{line.text}</span>
                      )}
                      {line.type === 'empty' && <span>&nbsp;</span>}
                      {line.type === 'export' && (
                        <span>
                          <span className="text-purple-400">export default </span>
                          <span className="text-text-primary">developer</span>
                          <span className="text-text-secondary/60">;</span>
                        </span>
                      )}
                    </motion.div>
                  ))}

                  {/* Blinking cursor */}
                  <motion.span
                    className="inline-block w-[7px] h-[16px] rounded-sm bg-accent"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
              </div>

              {/* Floating badge — stack */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="absolute -bottom-5 -left-8 px-3.5 py-2 rounded-xl border border-white/[0.1] bg-bg-card flex items-center gap-2 shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-xs text-text-secondary font-mono">React · Node · MongoDB</span>
              </motion.div>

              {/* Floating badge — status */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 }}
                className="absolute -top-5 -right-6 px-3.5 py-2 rounded-xl border border-accent/20 bg-bg-card flex items-center gap-2 shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-accent font-mono">Available for hire</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="text-text-secondary text-xs font-mono opacity-60">scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={15} className="text-text-secondary opacity-50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
