type SectionProps = {
  children: React.ReactNode;
  parentClassName?: string;
  sectionClassName?: string;
};

// A consistent full-width background wrapper (parentClassName) around a
// max-width, centered, padded container (sectionClassName) — used by every
// layout section (header, footer bands, etc.) so the 1240px content bound
// stays identical everywhere.
export function Section({
  children,
  parentClassName = "",
  sectionClassName = "",
}: SectionProps) {
  return (
    <div className={parentClassName}>
      <div className={`w-full max-w-[1240px] mx-auto px-4 ${sectionClassName}`}>
        {children}
      </div>
    </div>
  );
}
