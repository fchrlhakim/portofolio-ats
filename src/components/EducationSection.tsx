import { GraduationCap } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { Education } from "../data/resume";

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({
  education,
}: EducationSectionProps) {
  return (
    <section id="education" className="py-8 sm:py-12">
      <SectionTitle number="04">Education</SectionTitle>

      <div className="space-y-3 sm:space-y-4">
        {education.map((edu, idx) => (
          <article
            key={idx}
            className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-neutral-200 rounded-lg"
          >
            <div className="p-1.5 sm:p-2 bg-neutral-100 rounded-md shrink-0">
              <GraduationCap size={16} className="text-neutral-600 sm:w-[18px] sm:h-[18px]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-xs sm:text-sm font-semibold text-neutral-900">
                  {edu.degree}
                </h3>
                <span className="text-[11px] sm:text-xs font-mono text-neutral-400 shrink-0">
                  {edu.period}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 truncate">
                {edu.institution}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
