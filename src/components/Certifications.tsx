import { CERTIFICATIONS } from '../data/portfolio';

function CertificateSeal() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9 shrink-0 text-[#68745D] dark:text-[#879477]"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <circle
        cx="20"
        cy="17"
        r="7"
        className="text-[#485341] dark:text-[#879477]"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M16 23.5V33L20 30.5L24 33V23.5"
        className="text-[#485341] dark:text-[#879477]"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="17" r="2.2" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[#D9D6CC] bg-[#EBE8DF]/75 py-16 transition-colors duration-200 sm:py-20 lg:py-24 dark:border-[#2F342C] dark:bg-[#1D201B]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
            Credentials
          </p>
          <h2
            id="certifications-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#20231F] sm:text-4xl dark:text-[#F1F0E9]"
          >
            Certifications &amp;{' '}
            <span className="font-serif italic font-medium text-[#485341] dark:text-[#879477]">
              Additional Learning
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.index}
              className="flex flex-col justify-between border border-[#D9D6CC] bg-[#FBFAF7] p-6 transition-colors duration-200 hover:border-[#68745D]/70 sm:p-7 dark:border-[#2F342C] dark:bg-[#21241F] dark:hover:border-[#879477]/70"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#D9D6CC] pb-4 dark:border-[#2F342C]">
                  <div className="font-mono text-xs tracking-[0.1em] uppercase text-[#5A5F57] tabular-nums dark:text-[#A8ACA2]">
                    Certification {cert.index}
                  </div>
                  <CertificateSeal />
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#20231F] dark:text-[#F1F0E9]">
                  {cert.title}
                </h3>
              </div>

              <dl className="mt-6 flex items-baseline justify-between gap-4 border-t border-[#D9D6CC]/70 pt-4 dark:border-[#2F342C]">
                <div>
                  <dt className="sr-only">Institution</dt>
                  <dd className="text-sm font-medium text-[#5A5F57] dark:text-[#A8ACA2]">
                    {cert.institution}
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Year</dt>
                  <dd className="font-mono text-sm font-medium text-[#20231F] tabular-nums dark:text-[#F1F0E9]">
                    {cert.year}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
