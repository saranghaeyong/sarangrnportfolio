import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Project', href: '#featured-project' },
  { label: 'Certifications', href: '#certifications' },
] as const;

const MOBILE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Featured Project', href: '#featured-project' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9D6CC] bg-[#F4F2EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 sm:px-8 lg:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#20231F] transition-colors duration-150 hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#485341]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Concise single-line desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#5A5F57] underline-offset-4 transition-colors duration-150 hover:text-[#20231F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#485341]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="hidden min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#485341] px-4 py-2 text-sm font-medium text-[#FBFAF7] transition-colors duration-150 hover:bg-[#3A4334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#D9D6CC] bg-[#FBFAF7] text-[#20231F] transition-colors duration-150 hover:border-[#68745D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#D9D6CC] bg-[#FBFAF7] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#D9D6CC]/70">
            {MOBILE_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-[#20231F] transition-colors duration-150 hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#68745D]" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
