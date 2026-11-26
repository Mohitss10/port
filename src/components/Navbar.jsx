import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

const Navbar = () => {
  const [isScrolled,   setIsScrolled]   = useState(false);
  const [isMenuOpen,   setIsMenuOpen]   = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  /* ── Scroll detection ── */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Active section detection via IntersectionObserver ── */
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.slice(1));
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.25, rootMargin: '-72px 0px -40% 0px' },
    );

    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* ── Lock body scroll when mobile menu open ── */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const scrollTo = (href) => {
    setIsMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ════ Main navbar ════ */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-bg-primary/90 backdrop-blur-2xl border-b border-white/[0.07]'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('#home')}
            aria-label="Go to home"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center group-hover:bg-accent/18 group-hover:border-accent/40 transition-all duration-300">
              <span className="text-accent font-heading font-bold text-sm tracking-tight">MG</span>
            </div>
            <span className="hidden sm:block text-text-primary font-heading font-semibold text-sm">
              Mohit Gawande
            </span>
          </button>

          {/* Desktop navigation */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_LINKS.map(link => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-accent'
                        : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.05]'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-lg bg-accent/10 border border-accent/20"
                        transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="/resume.pdf"
              download="Mohit_Gawande_Resume.pdf"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border border-accent/30 text-accent text-sm font-medium hover:bg-accent/10 hover:border-accent/50 transition-all duration-200 group"
              aria-label="Download resume"
            >
              <Download size={13} className="group-hover:translate-y-0.5 transition-transform duration-200" />
              Resume
            </a>

            {/* ── Theme toggle ── */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="theme-toggle"
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <span className={`theme-toggle-knob ${theme === 'light' ? 'light' : ''}`}>
                {theme === 'dark' ? (
                  <Moon className="theme-toggle-icon" strokeWidth={2.2} />
                ) : (
                  <Sun className="theme-toggle-icon" strokeWidth={2.2} />
                )}
              </span>
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setIsMenuOpen(prev => !prev)}
              className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/[0.06] transition-all"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ════ Mobile full-screen menu ════ */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden bg-bg-primary/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-5"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.055, duration: 0.3 }}
                onClick={() => scrollTo(link.href)}
                className={`text-2xl font-heading font-semibold transition-colors duration-200 ${
                  activeSection === link.href.slice(1)
                    ? 'text-accent'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.label}
              </motion.button>
            ))}

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.055 + 0.05 }}
              href="/resume.pdf"
              download="Mohit_Gawande_Resume.pdf"
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 flex items-center gap-2 px-6 py-3 rounded-xl border border-accent/30 text-accent font-medium hover:bg-accent/10 transition-all"
            >
              <Download size={16} />
              Download Resume
            </motion.a>

            {/* Theme toggle in mobile menu */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.055 + 0.1 }}
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="mt-2 flex items-center gap-2.5 px-6 py-3 rounded-xl border border-white/[0.08] text-text-secondary hover:text-text-primary hover:border-white/[0.15] transition-all font-medium"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
