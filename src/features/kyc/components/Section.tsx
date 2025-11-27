import type { PropsWithChildren } from "react";
import Button from "../../../components/ui/Button";

export default function Section({ title, children, readOnly, onAdd }: PropsWithChildren<{ title: string; readOnly: boolean; onAdd: () => void }>) {
  return (
    <section className="bg-white p-4 rounded shadow">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold">{title}</h2>
        {!readOnly && (
          <Button variant="link" onClick={onAdd}>Add</Button>
        )}
      </div>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

