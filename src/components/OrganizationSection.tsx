import { Users } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { Organization } from "../data/resume";

interface OrganizationSectionProps {
  organizations: Organization[];
}

export default function OrganizationSection({
  organizations,
}: OrganizationSectionProps) {
  return (
    <section className="py-8 sm:py-12">
      <SectionTitle number="05">Organization</SectionTitle>

      <div className="space-y-3 sm:space-y-4">
        {organizations.map((org, idx) => (
          <article
            key={idx}
            className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-neutral-200 rounded-lg"
          >
            <div className="p-1.5 sm:p-2 bg-neutral-100 rounded-md shrink-0">
              <Users size={16} className="text-neutral-600 sm:w-[18px] sm:h-[18px]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-xs sm:text-sm font-semibold text-neutral-900">
                  {org.role}
                </h3>
                <span className="text-[11px] sm:text-xs font-mono text-neutral-400 shrink-0">
                  {org.period}
                </span>
              </div>
              <ul className="mt-1.5 sm:mt-2 space-y-1 text-xs sm:text-sm text-neutral-600">
                {org.responsibilities.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-neutral-300 shrink-0">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
