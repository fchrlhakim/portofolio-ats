import { resumeData } from "./data/resume";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Skills from "./components/Skills";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import OrganizationSection from "./components/OrganizationSection";
import CertificationSection from "./components/CertificationSection";
import LanguagesSection from "./components/LanguagesSection";

export default function App() {
  const {
    name,
    title,
    avatar,
    contact,
    summary,
    skills,
    experience,
    education,
    organizations,
    certifications,
    projects,
    languages,
  } = resumeData;

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
        <Header
          name={name}
          title={title}
          avatar={avatar}
          contact={contact}
          summary={summary}
        />

        <main>
          <Skills skills={skills} />
          <ExperienceSection experience={experience} />
          <ProjectsSection projects={projects} />
          <EducationSection education={education} />
          <OrganizationSection organizations={organizations} />
          <CertificationSection certifications={certifications} />
          <LanguagesSection languages={languages} />
        </main>

        {/* Footer */}
        <footer className="no-print py-10 border-t border-neutral-200 mt-12 text-center">
          <p className="text-xs text-neutral-400">
            Built with React + Tailwind CSS.
            <span className="mx-1.5">&middot;</span>
            &copy; {new Date().getFullYear()} {name}
          </p>
        </footer>
      </div>
    </>
  );
}
