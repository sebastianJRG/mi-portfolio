export function Tag({ children }: { children: string }) {
  return <li className="tag">{children}</li>;
}

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  );
}
