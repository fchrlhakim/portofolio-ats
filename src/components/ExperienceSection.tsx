import SectionTitle from "./SectionTitle";
import type { Experience } from "../data/resume";

interface ExperienceSectionProps {
  experience: Experience[];
}

export default function ExperienceSection({
  experience,
}: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-8 sm:py-12">
      <SectionTitle number="02">Experience</SectionTitle>

      <div className="space-y-6 sm:space-y-8">
        {experience.map((job, idx) => (
          <article key={idx} className="timeline-item">
            <div className="flex flex-col gap-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-900">
                  {job.title}
                </h3>
                <span className="text-[11px] sm:text-xs font-mono text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded shrink-0 w-fit">
                  {job.period}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500">
                {job.company}
                <span className="mx-1.5 text-neutral-300">|</span>
                <span className="text-neutral-400">{job.type}</span>
              </p>
            </div>

            <ul className="mt-2 sm:mt-3 space-y-1 sm:space-y-1.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {job.responsibilities.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-neutral-300 mt-1 shrink-0">-</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
