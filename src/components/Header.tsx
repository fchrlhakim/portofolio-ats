import { MapPin, Mail, Globe, ArrowUpRight } from "lucide-react";
import type { ContactInfo } from "../data/resume";

interface HeaderProps {
  name: string;
  title: string;
  avatar?: string;
  contact: ContactInfo;
  summary: string;
}

export default function Header({ name, title, avatar, contact, summary }: HeaderProps) {
  return (
    <header id="about" className="relative py-12 sm:py-16 md:py-24">
      {/* Subtle dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        {/* Left: all text content */}
        <div className="flex-1 order-2 md:order-1">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 text-white text-xs font-medium mb-5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </div>

          {/* Name & Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.1]">
            {name}
          </h1>
          <p className="mt-2 text-lg sm:text-xl md:text-2xl text-neutral-500 font-light">
            {title}
          </p>

          {/* Summary */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl">
            {summary}
          </p>

          {/* Contact row */}
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 text-sm text-neutral-500">
              <MapPin size={14} className="text-neutral-400" />
              {contact.location}
            </span>

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 transition-colors group"
            >
              <Mail size={14} className="text-neutral-400 group-hover:text-neutral-600" />
              {contact.email}
              <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <a
              href={`https://${contact.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 transition-colors group"
            >
              <Globe size={14} className="text-neutral-400 group-hover:text-neutral-600" />
              {contact.website}
              <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Right: Avatar */}
        {avatar && (
          <div className="shrink-0 order-1 md:order-2 self-center md:self-auto">
            <img
              src={avatar}
              alt={name}
              className="w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full object-cover object-top border-2 border-neutral-200 shadow-md"
            />
          </div>
        )}
      </div>
    </header>
  );
}
