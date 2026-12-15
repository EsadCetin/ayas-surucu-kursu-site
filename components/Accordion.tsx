"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

type Item = { q: string; a: string };
type Group = { title: string; rows: Item[] };

function Answer({ row, active, toggle }: {
  row: Item;
  active: boolean;
  toggle: () => void;
}) {
  const id = useId();
  return (
    <div className="faq-item">
      <button type="button" aria-expanded={active} aria-controls={id} onClick={toggle}>
        {row.q}
        <Plus size={20} aria-hidden="true" />
      </button>
      <div id={id} className="faq-panel" aria-hidden={!active}>
        <div><p>{row.a}</p></div>
      </div>
    </div>
  );
}

export default function Accordion({ groups }: { groups: Group[] }) {
  const [current, select] = useState<string | null>(null);
  return (
    <div className="faq-list">
      {groups.map(({ title, rows }) => rows.length > 0 && (
        <div className={title ? "qgroup" : undefined} key={title}>
          {title && <h2>{title}</h2>}
          {rows.map(row => (
            <Answer
              key={row.q}
              row={row}
              active={current === row.q}
              toggle={() => select(old => old === row.q ? null : row.q)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
