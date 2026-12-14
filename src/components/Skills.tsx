import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  const className = 'h-4 w-4 text-[#485341] dark:text-[#879477]';
  switch (name) {
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#D9D6CC] bg-[#EBE8DF]/75 py-16 transition-colors duration-200 sm:py-20 lg:py-24 dark:border-[#2F342C] dark:bg-[#1D201B]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5A5F57] dark:text-[#A8ACA2]">
            Technical Expertise
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#20231F] sm:text-4xl dark:text-[#F1F0E9]"
          >
            Technologies and tools{' '}
            <span className="font-serif italic font-medium text-[#485341] dark:text-[#879477]">
              I work with.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <section
              key={category.id}
              aria-labelledby={`skill-cat-${category.id}`}
              className="flex flex-col border border-[#D9D6CC] bg-[#FBFAF7] p-6 transition-colors duration-200 hover:border-[#68745D]/70 dark:border-[#2F342C] dark:bg-[#21241F] dark:hover:border-[#879477]/70"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#D9D6CC] pb-4 dark:border-[#2F342C]">
                <h3
                  id={`skill-cat-${category.id}`}
                  className="text-base font-bold tracking-tight text-[#20231F] dark:text-[#F1F0E9]"
                >
                  {category.title}
                </h3>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D9D6CC] bg-[#F4F2EC] transition-colors duration-200 dark:border-[#2F342C] dark:bg-[#171916]">
                  <CategoryIcon name={category.iconName} />
                </span>
              </div>

              <ul className="mt-4 divide-y divide-[#D9D6CC]/60 dark:divide-[#2F342C]/80">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-2.5 text-sm font-medium text-[#20231F]/90 first:pt-1 last:pb-0 dark:text-[#F1F0E9]/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
