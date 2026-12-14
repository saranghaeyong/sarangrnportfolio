import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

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

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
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
    <header className="sticky top-0 z-40 border-b border-[#D9D6CC] bg-[#F4F2EC]/95 backdrop-blur-sm transition-colors duration-200 dark:border-[#2F342C] dark:bg-[#171916]/95">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-6 sm:px-8 lg:gap-8 lg:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#20231F] transition-colors duration-150 hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#485341] dark:text-[#F1F0E9] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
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
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#5A5F57] underline-offset-4 transition-colors duration-150 hover:text-[#20231F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#485341] dark:text-[#A8ACA2] dark:hover:text-[#F1F0E9] dark:focus-visible:outline-[#879477]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action / Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex min-h-[44px] shrink-0 items-center gap-0.5 rounded-sm border border-[#D9D6CC] bg-[#FBFAF7] p-1 text-[#5A5F57] transition-colors duration-200 hover:border-[#68745D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] sm:min-h-[40px] dark:border-[#2F342C] dark:bg-[#21241F] dark:text-[#A8ACA2] dark:hover:border-[#879477] dark:focus-visible:outline-[#879477]"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-[2px] transition-colors duration-200 ${
                theme === 'light'
                  ? 'bg-[#EBE8DF] text-[#20231F]'
                  : 'text-[#A8ACA2]/60'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-[2px] transition-colors duration-200 ${
                theme === 'dark'
                  ? 'bg-[#2E332B] text-[#F1F0E9]'
                  : 'text-[#5A5F57]/60'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <a
            href="#contact"
            className="hidden min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#485341] px-4 py-2 text-sm font-medium text-[#FBFAF7] transition-colors duration-150 hover:bg-[#3A4334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] md:inline-flex dark:bg-[#879477] dark:text-[#171916] dark:hover:bg-[#99A689] dark:focus-visible:outline-[#879477]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#D9D6CC] bg-[#FBFAF7] text-[#20231F] transition-colors duration-150 hover:border-[#68745D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] md:hidden dark:border-[#2F342C] dark:bg-[#21241F] dark:text-[#F1F0E9] dark:hover:border-[#879477] dark:focus-visible:outline-[#879477]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#D9D6CC] bg-[#FBFAF7] px-6 py-4 transition-colors duration-200 md:hidden dark:border-[#2F342C] dark:bg-[#21241F]"
        >
          <ul className="flex flex-col divide-y divide-[#D9D6CC]/70 dark:divide-[#2F342C]">
            {MOBILE_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-[#20231F] transition-colors duration-150 hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:text-[#F1F0E9] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
                >
                  <span>{item.label}</span>
                  <span
                    className="font-mono text-xs text-[#68745D] dark:text-[#879477]"
                    aria-hidden="true"
                  >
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
