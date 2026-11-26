import { Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer
      className="bg-bg-primary border-t border-white/[0.07] py-8 sm:py-10"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Branding */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-accent/[0.08] border border-accent/25 flex items-center justify-center">
                <span className="text-accent font-heading font-bold text-xs">
                  MG
                </span>
              </div>

              <span className="text-text-primary font-heading font-semibold text-sm">
                Mohit Gawande
              </span>
            </div>

            <p className="text-text-secondary text-xs font-mono">
              Full-Stack Web Developer
            </p>
          </div>

          {/* Social Links */}
          <nav aria-label="Social links">
            <ul className="flex items-center gap-3" role="list">
              {/* GitHub */}
              <li>
                <a
                  href="https://github.com/Mohitss10"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/[0.07] text-text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent/[0.05] transition-all duration-200"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.725-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.304-5.466-1.333-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.002 0c2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.803 5.624-5.475 5.921.43.372.823 1.102.823 2.222 0 1.604-.014 2.896-.014 3.286 0 .319.216.694.825.576C20.565 21.795 24 17.297 24 12c0-6.63-5.37-12-12-12Z" />
                  </svg>
                </a>
              </li>

              {/* LinkedIn */}
              <li>
                <a
                  href="https://linkedin.com/in/mohit-gawande-774402253/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/[0.07] text-text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent/[0.05] transition-all duration-200"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM3.56 20.452h3.554V9H3.56v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                  </svg>
                </a>
              </li>

              {/* Email */}
              <li>
                <button
                  onClick={() => scrollTo("contact")}
                  aria-label="Go to contact section"
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/[0.07] text-text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent/[0.05] transition-all duration-200"
                >
                  <Mail size={17} aria-hidden="true" />
                </button>
              </li>
            </ul>
          </nav>

          {/* Copyright + Back to Top */}
          <div className="flex items-center gap-4">
            <p className="text-text-secondary text-xs font-mono text-center">
              © {new Date().getFullYear()} Mohit Gawande
            </p>

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/[0.07] text-text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent/[0.05] transition-all duration-200"
            >
              <ArrowUp size={15} aria-hidden="true" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;