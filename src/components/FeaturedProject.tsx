import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolio';

export function FeaturedProject() {
  return (
    <section
      id="featured-project"
      aria-labelledby="project-heading"
      className="border-b border-[#D9D6CC] py-16 transition-colors duration-200 sm:py-20 lg:py-24 dark:border-[#2F342C]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
              Featured Academic Project
            </p>
            <h2
              id="project-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#20231F] sm:text-4xl dark:text-[#F1F0E9]"
            >
              Research &amp;{' '}
              <span className="font-serif italic font-medium text-[#485341] dark:text-[#879477]">
                Engineering
              </span>
            </h2>
          </div>

          <a
            href={FEATURED_PROJECT.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap border border-[#D9D6CC] bg-[#FBFAF7] px-4 py-2 text-sm font-medium text-[#20231F] transition-colors duration-150 hover:border-[#485341] hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] sm:self-auto dark:border-[#2F342C] dark:bg-[#21241F] dark:text-[#F1F0E9] dark:hover:border-[#879477] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
          >
            <span>View on GitHub</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#68745D] dark:text-[#879477]"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Main Featured Dossier */}
        <article className="mt-10 border border-[#D9D6CC] bg-[#FBFAF7] shadow-[0_1px_2px_rgba(32,35,31,0.04)] transition-colors duration-200 dark:border-[#2F342C] dark:bg-[#21241F] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
          {/* Top Identification Strip */}
          <div className="flex flex-col gap-2 border-b border-[#D9D6CC] bg-[#EBE8DF]/45 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-[#2F342C] dark:bg-[#1D201B]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.1em] uppercase">
              <span className="font-medium text-[#485341] dark:text-[#879477]">
                {FEATURED_PROJECT.number}
              </span>
              <span className="text-[#D9D6CC] dark:text-[#3E443B]" aria-hidden="true">
                /
              </span>
              <span className="text-[#5A5F57] dark:text-[#A8ACA2]">
                {FEATURED_PROJECT.category}
              </span>
            </div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-[#20231F] tabular-nums dark:text-[#F1F0E9]">
              {FEATURED_PROJECT.date}
            </p>
          </div>

          {/* Title & Academic Metadata */}
          <div className="border-b border-[#D9D6CC] px-6 py-8 sm:px-8 sm:py-10 dark:border-[#2F342C]">
            <h3 className="max-w-4xl text-2xl font-bold tracking-tight text-[#20231F] text-balance sm:text-3xl lg:text-[2.125rem] lg:leading-[1.18] dark:text-[#F1F0E9]">
              {FEATURED_PROJECT.title}
            </h3>

            <p className="mt-5 max-w-3xl text-base leading-[1.7] text-[#5A5F57] sm:text-[1.0625rem] dark:text-[#A8ACA2]">
              {FEATURED_PROJECT.overview}
            </p>

            {/* Academic Attributes Row */}
            <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D9D6CC] pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#2F342C]">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                  Institution
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#20231F] dark:text-[#F1F0E9]">
                  {FEATURED_PROJECT.institution}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                  Completion Date
                </dt>
                <dd className="mt-1.5 font-mono text-sm font-medium text-[#20231F] tabular-nums dark:text-[#F1F0E9]">
                  {FEATURED_PROJECT.date}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                  Academic Credits
                </dt>
                <dd className="mt-1.5 font-mono text-sm font-medium text-[#20231F] tabular-nums dark:text-[#F1F0E9]">
                  {FEATURED_PROJECT.credits} Credits
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                  Awarded Grade
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-[#485341] dark:text-[#879477]">
                  {FEATURED_PROJECT.grade}
                </dd>
              </div>
            </dl>
          </div>

          {/* Technical Breakdown: Hybrid Architecture */}
          <div className="grid grid-cols-1 divide-y divide-[#D9D6CC] border-b border-[#D9D6CC] lg:grid-cols-3 lg:divide-x lg:divide-y-0 dark:divide-[#2F342C] dark:border-[#2F342C]">
            {/* Branch 1: Webpage Analysis */}
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs font-medium tracking-[0.1em] uppercase text-[#485341] dark:text-[#879477]">
                01. Webpage Analysis
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5F57] dark:text-[#A8ACA2]">
                Semantic webpage content inspection driven by Large Language Models.
              </p>
              <ul className="mt-5 divide-y divide-[#D9D6CC]/60 border-t border-[#D9D6CC]/60 dark:divide-[#2F342C] dark:border-[#2F342C]">
                {FEATURED_PROJECT.webpageAnalysis.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 text-sm font-medium text-[#20231F] dark:text-[#F1F0E9]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Branch 2: URL Classification */}
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs font-medium tracking-[0.1em] uppercase text-[#485341] dark:text-[#879477]">
                02. URL Classification
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5F57] dark:text-[#A8ACA2]">
                Deep structural pattern extraction across raw URL character sequences.
              </p>
              <ul className="mt-5 divide-y divide-[#D9D6CC]/60 border-t border-[#D9D6CC]/60 dark:divide-[#2F342C] dark:border-[#2F342C]">
                {FEATURED_PROJECT.urlClassification.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 text-sm font-medium text-[#20231F] dark:text-[#F1F0E9]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Branch 3: Model Evaluation */}
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs font-medium tracking-[0.1em] uppercase text-[#485341] dark:text-[#879477]">
                03. Model Evaluation
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5F57] dark:text-[#A8ACA2]">
                Classification performance assessed across standard diagnostic metrics.
              </p>
              <ul className="mt-5 divide-y divide-[#D9D6CC]/60 border-t border-[#D9D6CC]/60 dark:divide-[#2F342C] dark:border-[#2F342C]">
                {FEATURED_PROJECT.evaluationMetrics.map((metric) => (
                  <li
                    key={metric}
                    className="py-2.5 font-mono text-sm font-medium text-[#20231F] dark:text-[#F1F0E9]"
                  >
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies Footer Strip */}
          <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="shrink-0 font-mono text-xs font-medium tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
              Technologies Used
            </span>
            <p className="font-mono text-xs leading-relaxed text-[#20231F] sm:text-right sm:text-[13px] dark:text-[#F1F0E9]">
              {FEATURED_PROJECT.technologies.join(' · ')}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
