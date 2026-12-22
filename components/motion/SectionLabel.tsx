/**
 * Invisible marker. HomeMotion reads it and names the next section,
 * so the page can keep showing the current category while you scroll through it.
 */
export function SectionLabel({ name }: { name: string }) {
  return <span hidden data-section-label={name} />;
}
