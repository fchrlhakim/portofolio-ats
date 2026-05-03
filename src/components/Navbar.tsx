import { useState } from "react";
import { Download, Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="no-print sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-12">
        {/* Logo */}
        <span className="text-sm font-semibold tracking-tight text-neutral-900">
          FH<span className="text-neutral-400">.</span>
        </span>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-xs font-medium text-neutral-500 hover:text-neutral-900 uppercase tracking-wider"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right side: download + mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="/data/resume.pdf"
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 border border-neutral-300 rounded-md hover:bg-neutral-100 hover:border-neutral-400 transition-all"
          >
            <Download size={12} />
            <span className="hidden xs:inline">Resume</span>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="sm:hidden p-1.5 text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-neutral-100 bg-white/95 backdrop-blur-md">
          <div className="px-4 py-3 flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
