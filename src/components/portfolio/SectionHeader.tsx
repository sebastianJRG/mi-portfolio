export function SectionHeader({ id, title }: { id: string; title: string }) {
  return (
    <header className="section-header">
      <h2 id={id}>{title}</h2>
    </header>
  );
}
