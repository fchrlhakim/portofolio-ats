import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { Project } from "../data/resume";

interface ProjectsSectionProps {
  projects: Project[];
}

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="group relative flex flex-col bg-white border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-400 hover:shadow-sm transition-all">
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
      <div className="flex-1 flex flex-col p-4 sm:p-5">
        {/* Year badge */}
        <span className="absolute top-3 right-3 sm:top-4 sm:right-4 text-[11px] sm:text-xs font-mono text-neutral-400 bg-white/80 px-1.5 py-0.5 rounded">
          {project.year}
        </span>

        <div className="flex items-start gap-2 pr-10">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-1 text-xs sm:text-sm font-semibold text-neutral-900 hover:text-neutral-600 transition-colors"
            >
              {project.name}
              <ArrowUpRight
                size={12}
                className="mt-0.5 text-neutral-300 group-hover:text-neutral-600 transition-colors shrink-0"
              />
            </a>
          ) : (
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-900">
              {project.name}
            </h3>
          )}
        </div>

        <p className="text-[11px] sm:text-xs text-neutral-400 font-medium mt-0.5">
          {project.tagline}
        </p>

        <p
          className={`mt-2 sm:mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed print:line-clamp-none ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        {/* Role — revealed on expand, always printed */}
        <div className={`print:block ${expanded ? "block" : "hidden"}`}>
          <p className="mt-3 text-[11px] sm:text-xs font-medium uppercase tracking-wider text-neutral-400">
            My Role
          </p>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
            {project.responsibilities}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-2 self-start inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
        >
          {expanded ? "Show less" : "Read more"}
          <ChevronDown
            size={12}
            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        {/* Tech tags */}
        <div className="mt-3 flex flex-wrap gap-1 sm:gap-1.5">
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
    </div>
  );
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-8 sm:py-12">
      <SectionTitle number="03">Projects</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-start print-flat">
        {projects.map((project, idx) => (
          <ProjectCard key={idx} project={project} />
        ))}
      </div>
    </section>
  );
}
