import SectionTitle from "./SectionTitle";
import type { SkillCategory } from "../data/resume";

interface SkillsProps {
  skills: SkillCategory[];
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="py-8 sm:py-12">
      <SectionTitle number="01">Technical Skills</SectionTitle>

      <div className="space-y-4 sm:space-y-5">
        {skills.map((group) => (
          <div key={group.category}>
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-neutral-400 mb-2">
              {group.category}
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium text-neutral-700 bg-white border border-neutral-200 rounded-md hover:border-neutral-400 hover:text-neutral-900 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
