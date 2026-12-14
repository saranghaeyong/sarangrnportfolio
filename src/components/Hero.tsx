import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PORTRAIT_IMAGE_SRC =
  '/assets/aistudio/file_000000006c4c81f5a8525e93a2469a14_a09a610d.png';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#D9D6CC]"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Editorial Introduction */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#5A5F57]">
                {PROFILE.heroKicker}
              </p>

              <h1
                id="hero-heading"
                className="mt-4 text-4xl font-bold tracking-tight text-[#20231F] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-5 max-w-2xl text-2xl font-medium leading-snug tracking-tight text-[#20231F] text-balance sm:text-[1.75rem]">
                {PROFILE.heroHeadlinePrefix}{' '}
                <span className="font-serif italic font-medium text-[#485341]">
                  {PROFILE.heroHeadlineItalic}
                </span>
              </p>

              <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-[#5A5F57] sm:text-[1.0625rem]">
                {PROFILE.heroDescription.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#featured-project"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-[#485341] px-5 py-2.5 text-sm font-medium text-[#FBFAF7] transition-colors duration-150 hover:bg-[#3A4334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-[#20231F]/25 bg-[#FBFAF7] px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors duration-150 hover:border-[#485341] hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get In Touch</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#D9D6CC] bg-transparent px-4 py-2.5 text-sm font-medium text-[#20231F] transition-colors duration-150 hover:border-[#68745D] hover:bg-[#FBFAF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341]"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-4 w-4 text-[#68745D]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Side: Uploaded Profile Portrait */}
          <div className="lg:col-span-5">
            <figure className="flex h-full flex-col rounded-md border border-[#D9D6CC] bg-[#FBFAF7] p-3.5 shadow-[0_1px_2px_rgba(32,35,31,0.04)] sm:p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-[#D9D6CC] bg-white sm:mx-auto sm:max-w-[420px] lg:mx-0 lg:aspect-auto lg:max-w-none lg:flex-1">
                {!imageError ? (
                  <img
                    src={PORTRAIT_IMAGE_SRC}
                    alt="Portrait photograph of Sarang R N, MCA graduate and software developer"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] w-full flex-col items-center justify-center bg-[#EBE8DF]/65 p-6 text-center">
                    <p className="font-serif text-xl italic text-[#20231F]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 font-mono text-xs tracking-[0.08em] uppercase text-[#5A5F57]">
                      {PROFILE.locationShort}
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-xs text-[#5A5F57]">
                <span>{PROFILE.name}</span>
                <span>Kerala, India</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width Introduction Metadata Strip below the split */}
        <div className="mt-10 flex flex-col gap-2 border-t border-[#D9D6CC] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#20231F]">
            {PROFILE.locationShort}
          </p>
          <p className="font-mono text-xs tracking-[0.1em] uppercase text-[#5A5F57]">
            {PROFILE.disciplinesLine}
          </p>
        </div>
      </div>
    </section>
  );
}
