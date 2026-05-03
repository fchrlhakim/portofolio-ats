import { Award } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { Certification } from "../data/resume";

interface CertificationSectionProps {
  certifications: Certification[];
}

export default function CertificationSection({
  certifications,
}: CertificationSectionProps) {
  return (
    <section className="py-8 sm:py-12">
      <SectionTitle number="06">Certifications</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
        {certifications.map((cert, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-white border border-neutral-200 rounded-lg"
          >
            <Award size={14} className="text-neutral-400 shrink-0 sm:w-4 sm:h-4" />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-neutral-900 truncate">
                {cert.name}
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-400 truncate">
                {cert.issuer} &middot; {cert.period}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
