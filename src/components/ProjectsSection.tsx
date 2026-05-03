import { ArrowUpRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { Project } from "../data/resume";

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-8 sm:py-12">
      <SectionTitle number="03">Projects</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 print-flat">
        {projects.map((project, idx) => {
          const Wrapper = project.url ? "a" : "div";
          const wrapperProps = project.url
            ? {
                href: project.url,
                target: "_blank" as const,
                rel: "noopener noreferrer",
              }
            : {};

          return (
            <Wrapper
              key={idx}
              {...wrapperProps}
              className={`group relative flex flex-col bg-white border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-400 hover:shadow-sm transition-all ${
                project.url ? "cursor-pointer" : ""
              }`}
            >
              {/* Image preview — only shown if image exists */}
              {project.image && (
                <div className="w-full h-32 sm:h-40 bg-neutral-100 overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              )}

              {/* Content */}
              <div className="flex-1 p-4 sm:p-5">
                {/* Year badge */}
                <span className="absolute top-3 right-3 sm:top-4 sm:right-4 text-[11px] sm:text-xs font-mono text-neutral-400 bg-white/80 px-1.5 py-0.5 rounded">
                  {project.year}
                </span>

                <div className="flex items-start gap-2">
                  <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-neutral-700">
                    {project.name}
                  </h3>
                  {project.url && (
                    <ArrowUpRight
                      size={12}
                      className="mt-0.5 text-neutral-300 group-hover:text-neutral-600 transition-colors shrink-0"
                    />
                  )}
                </div>

                <p className="text-[11px] sm:text-xs text-neutral-400 font-medium mt-0.5">
                  {project.tagline}
                </p>

                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="mt-2 sm:mt-3 flex flex-wrap gap-1 sm:gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-neutral-500 bg-neutral-100 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
}
