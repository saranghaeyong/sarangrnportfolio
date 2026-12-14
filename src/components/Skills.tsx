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
  const className = 'h-4 w-4 text-[#485341]';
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
      className="border-b border-[#D9D6CC] bg-[#EBE8DF]/75 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5A5F57]">
            Technical Expertise
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#20231F] sm:text-4xl"
          >
            Technologies and tools{' '}
            <span className="font-serif italic font-medium text-[#485341]">
              I work with.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <section
              key={category.id}
              aria-labelledby={`skill-cat-${category.id}`}
              className="flex flex-col border border-[#D9D6CC] bg-[#FBFAF7] p-6 transition-colors duration-150 hover:border-[#68745D]/70"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#D9D6CC] pb-4">
                <h3
                  id={`skill-cat-${category.id}`}
                  className="text-base font-bold tracking-tight text-[#20231F]"
                >
                  {category.title}
                </h3>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D9D6CC] bg-[#F4F2EC]">
                  <CategoryIcon name={category.iconName} />
                </span>
              </div>

              <ul className="mt-4 divide-y divide-[#D9D6CC]/60">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-2.5 text-sm font-medium text-[#20231F]/90 first:pt-1 last:pb-0"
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
