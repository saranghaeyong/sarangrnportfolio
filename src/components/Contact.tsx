import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains active.
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#D9D6CC] py-16 transition-colors duration-200 sm:py-20 lg:py-24 dark:border-[#2F342C]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Call to Action */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-4xl font-bold tracking-tight text-[#20231F] sm:text-5xl dark:text-[#F1F0E9]"
            >
              Let&apos;s Connect.
            </h2>

            <p className="mt-4 max-w-xl text-2xl font-medium leading-snug tracking-tight text-[#20231F] text-balance sm:text-[1.75rem] dark:text-[#F1F0E9]">
              Have an idea?{' '}
              <span className="font-serif italic font-medium text-[#485341] dark:text-[#879477]">
                Let&apos;s build something meaningful.
              </span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5A5F57] sm:text-[1.0625rem] dark:text-[#A8ACA2]">
              I am interested in connecting with developers, technology
              enthusiasts and organizations working in software development,
              Python and emerging technologies.
            </p>

            {/* Primary Contact Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-[#485341] px-5 py-2.5 text-sm font-medium text-[#FBFAF7] transition-colors duration-150 hover:bg-[#3A4334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:bg-[#879477] dark:text-[#171916] dark:hover:bg-[#99A689] dark:focus-visible:outline-[#879477]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-[#20231F]/25 bg-[#FBFAF7] px-5 py-2.5 text-sm font-medium text-[#20231F] transition-colors duration-150 hover:border-[#485341] hover:text-[#485341] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:border-[#3E443B] dark:bg-[#21241F] dark:text-[#F1F0E9] dark:hover:border-[#879477] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Me</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#D9D6CC] bg-transparent px-4 py-2.5 text-sm font-medium text-[#20231F] transition-colors duration-150 hover:border-[#68745D] hover:bg-[#FBFAF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:border-[#2F342C] dark:text-[#F1F0E9] dark:hover:border-[#879477] dark:hover:bg-[#21241F] dark:focus-visible:outline-[#879477]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#68745D] dark:text-[#879477]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Contact Ledger */}
          <div className="lg:col-span-5">
            <div className="border border-[#D9D6CC] bg-[#FBFAF7] p-6 transition-colors duration-200 sm:p-8 dark:border-[#2F342C] dark:bg-[#21241F]">
              <p className="border-b border-[#D9D6CC] pb-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#5A5F57] dark:border-[#2F342C] dark:text-[#A8ACA2]">
                Direct Details
              </p>

              <dl className="divide-y divide-[#D9D6CC] dark:divide-[#2F342C]">
                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                    Email
                  </dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-base font-medium text-[#20231F] underline-offset-4 hover:text-[#485341] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:text-[#F1F0E9] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        copied ? 'Email copied to clipboard' : 'Copy email address'
                      }
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#D9D6CC] bg-[#F4F2EC] px-2.5 py-1 font-mono text-xs text-[#20231F] transition-colors duration-150 hover:border-[#68745D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:border-[#2F342C] dark:bg-[#171916] dark:text-[#F1F0E9] dark:hover:border-[#879477] dark:focus-visible:outline-[#879477]"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#485341] dark:text-[#879477]"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-3.5 w-3.5 text-[#5A5F57] dark:text-[#A8ACA2]"
                            aria-hidden="true"
                          />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                    Phone
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={PROFILE.phoneHref}
                      className="font-mono text-base font-medium text-[#20231F] tabular-nums underline-offset-4 hover:text-[#485341] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:text-[#F1F0E9] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-base font-medium text-[#20231F] dark:text-[#F1F0E9]">
                    {PROFILE.locationFull}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
                    GitHub
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-base font-medium text-[#20231F] underline-offset-4 hover:text-[#485341] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485341] dark:text-[#F1F0E9] dark:hover:text-[#879477] dark:focus-visible:outline-[#879477]"
                    >
                      <span>github.com/saranghaeyong</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#68745D] dark:text-[#879477]"
                        aria-hidden="true"
                      />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
