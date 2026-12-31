interface CheckListProps {
  items: { id: string; name: string; detail: string }[];
  done: string[];
  onChange: (done: string[]) => void;
}

export function CheckList({ items, done, onChange }: CheckListProps) {
  return (
    <ul className="cp-checks">
      {items.map(({ id, name, detail }) => (
        <li key={id}><label><input type="checkbox" checked={done.includes(id)} onChange={() => onChange(done.includes(id) ? done.filter((other) => other !== id) : [...done, id])} /><span><strong>{name}</strong><small>{detail}</small></span></label></li>
      ))}
    </ul>
  );
}
