import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#D9D6CC] py-16 transition-colors duration-200 sm:py-20 lg:py-24 dark:border-[#2F342C]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
              Academic Background
            </p>
            <h2
              id="education-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#20231F] sm:text-4xl dark:text-[#F1F0E9]"
            >
              Education
            </h2>
          </div>
          <p className="font-mono text-xs tracking-[0.06em] text-[#5A5F57] tabular-nums dark:text-[#A8ACA2]">
            2012 – 2026
          </p>
        </div>

        {/* Vertical Timeline */}
        <ol className="relative mt-12 space-y-6 pl-7 sm:pl-10">
          {/* Hairline vertical spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-[#D9D6CC] sm:left-[9px] dark:bg-[#2F342C]"
          />

          {EDUCATION.map((entry) => (
            <li key={entry.index} className="relative">
              {/* Subtle geometric timeline marker */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-7 flex h-4 w-4 items-center justify-center border border-[#68745D] bg-[#FBFAF7] transition-colors duration-200 sm:-left-10 sm:h-[18px] sm:w-[18px] dark:border-[#879477] dark:bg-[#21241F]"
              >
                <span className="h-1.5 w-1.5 bg-[#485341] dark:bg-[#879477]" />
              </span>

              <article className="border border-[#D9D6CC] bg-[#FBFAF7] p-6 transition-colors duration-200 hover:border-[#68745D]/70 sm:p-7 dark:border-[#2F342C] dark:bg-[#21241F] dark:hover:border-[#879477]/70">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <p className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#68745D] tabular-nums dark:text-[#879477]">
                      Education {entry.index}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#20231F] sm:text-xl dark:text-[#F1F0E9]">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 text-base text-[#5A5F57] dark:text-[#A8ACA2]">
                      {entry.institution}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <p className="font-mono text-sm font-medium text-[#20231F] tabular-nums dark:text-[#F1F0E9]">
                      {entry.period}
                    </p>
                    {(entry.score || entry.standing) && (
                      <p className="mt-1 font-mono text-xs text-[#485341] tabular-nums dark:text-[#879477]">
                        {[entry.score, entry.standing].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
