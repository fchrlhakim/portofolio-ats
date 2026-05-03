interface SectionTitleProps {
  children: React.ReactNode;
  number?: string;
}

export default function SectionTitle({ children, number }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {number && (
        <span className="text-xs font-mono text-neutral-400">{number}</span>
      )}
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-900">
        {children}
      </h2>
      <div className="flex-1 h-px bg-neutral-200" />
    </div>
  );
}
