type SectionTagProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionTag({ children, className = "" }: SectionTagProps) {
  return (
    <span
      className={`inline-block bg-primary px-2.5 py-1 text-base uppercase tracking-wide text-off-white ${className}`}
    >
      {children}
    </span>
  );
}
