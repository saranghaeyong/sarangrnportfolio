import { ABOUT, PERSONAL_DETAILS } from '../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#D9D6CC] bg-[#EBE8DF]/75 py-16 transition-colors duration-200 sm:py-20 lg:py-24 dark:border-[#2F342C] dark:bg-[#1D201B]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Heading + Index */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
              {ABOUT.label}
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#20231F] text-balance sm:text-4xl dark:text-[#F1F0E9]"
            >
              {ABOUT.heading}{' '}
              <span className="font-serif italic font-medium text-[#485341] dark:text-[#879477]">
                {ABOUT.headingItalic}
              </span>
            </h2>

            <dl className="mt-8 divide-y divide-[#D9D6CC] border-y border-[#D9D6CC] dark:divide-[#2F342C] dark:border-[#2F342C]">
              {ABOUT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-xs tracking-[0.06em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#20231F] sm:text-right dark:text-[#F1F0E9]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Narrative Prose */}
          <div className="space-y-5 text-base leading-[1.75] text-[#20231F]/90 lg:col-span-7 lg:pt-8 sm:text-[1.0625rem] dark:text-[#F1F0E9]/90">
            {ABOUT.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        {/* Dedicated Personal Information Subsection */}
        <div
          data-nosnippet
          className="mt-14 border-t border-[#D9D6CC] pt-10 sm:mt-16 sm:pt-12 dark:border-[#2F342C]"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-bold tracking-tight text-[#20231F] sm:text-2xl dark:text-[#F1F0E9]">
              Personal Information
            </h3>
            <p className="font-mono text-xs tracking-[0.08em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
              Biographical Record
            </p>
          </div>

          <div className="mt-6 border border-[#D9D6CC] bg-[#FBFAF7] px-6 py-2 transition-colors duration-200 sm:px-8 sm:py-3 dark:border-[#2F342C] dark:bg-[#21241F]">
            <dl className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {PERSONAL_DETAILS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`flex flex-col gap-1 border-b border-[#D9D6CC]/75 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 dark:border-[#2F342C] ${
                    idx === PERSONAL_DETAILS.length - 1 ? 'border-b-0' : ''
                  } ${idx === PERSONAL_DETAILS.length - 2 ? 'md:border-b-0' : ''}`}
                >
                  <dt className="font-mono text-xs font-medium tracking-[0.06em] uppercase text-[#686D65] dark:text-[#A8ACA2]">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-bold text-[#20231F] sm:text-right sm:text-[0.9375rem] dark:text-[#F1F0E9]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
