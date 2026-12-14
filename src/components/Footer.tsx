import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#EBE8DF]/60 py-12 transition-colors duration-200 dark:bg-[#1D201B]">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#D9D6CC] pb-8 sm:flex-row sm:items-end dark:border-[#2F342C]">
          <div>
            <p className="text-lg font-bold tracking-tight text-[#20231F] dark:text-[#F1F0E9]">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-sm text-[#5A5F57] dark:text-[#A8ACA2]">
              {PROFILE.disciplinesLine}
            </p>
            <p className="mt-1 font-mono text-xs text-[#5A5F57] dark:text-[#A8ACA2]">
              Kerala, India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[#20231F] underline-offset-4 transition-colors duration-150 hover:text-[#485341] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#485341] dark:text-[#F1F0E9] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="whitespace-nowrap text-[#20231F] underline-offset-4 transition-colors duration-150 hover:text-[#485341] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#485341] dark:text-[#F1F0E9] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
            >
              Email
            </a>
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#D9D6CC] bg-[#FBFAF7] px-3.5 py-1.5 text-sm font-medium text-[#20231F] transition-colors duration-150 hover:border-[#68745D] hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:border-[#2F342C] dark:bg-[#21241F] dark:text-[#F1F0E9] dark:hover:border-[#879477] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#5A5F57] sm:flex-row sm:items-center sm:justify-between dark:text-[#A8ACA2]">
          <p className="tabular-nums">
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-[0.06em] uppercase">
            {PROFILE.locationShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
