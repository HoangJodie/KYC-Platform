import type { PropsWithChildren } from "react";
import Button from "../../../components/ui/Button";

export default function Row({ children, readOnly, onRemove }: PropsWithChildren<{ readOnly: boolean; onRemove: () => void }>) {
  return (
    <div className="flex items-center gap-2">
      {children}
      {!readOnly && (
        <Button variant="link" className="text-red-600" onClick={onRemove}>Remove</Button>
      )}
    </div>
  );
}

