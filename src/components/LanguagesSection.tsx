import { Languages } from "lucide-react";
import SectionTitle from "./SectionTitle";

interface LanguagesSectionProps {
  languages: string[];
}

export default function LanguagesSection({
  languages,
}: LanguagesSectionProps) {
  return (
    <section className="py-8 sm:py-12">
      <SectionTitle number="07">Languages</SectionTitle>

      <div className="flex flex-wrap gap-2 sm:gap-3">
        {languages.map((lang) => (
          <div
            key={lang}
            className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white border border-neutral-200 rounded-lg"
          >
            <Languages size={13} className="text-neutral-400 sm:w-[14px] sm:h-[14px]" />
            <span className="text-xs sm:text-sm font-medium text-neutral-700">{lang}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
