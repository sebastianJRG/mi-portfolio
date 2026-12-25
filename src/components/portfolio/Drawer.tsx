import { useState, type AnimationEvent, type ReactNode } from "react";

import { useModal } from "@/hooks/use-modal";

import { Button } from "./Button";

type Props = {
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: ReactNode;
};

export function Drawer({ open, onClose, titleId, children }: Props) {
  // Sigue montado mientras dura el deslizamiento de salida.
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  const ref = useModal<HTMLDivElement>(open, onClose);
  if (!open && !mounted) return null;

  const closing = !open;
  const onAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (closing && event.target === event.currentTarget) setMounted(false);
  };

  return (
    <div className={closing ? "drawer-layer drawer-layer--closing" : "drawer-layer"} inert={closing}>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onAnimationEnd={onAnimationEnd}
      >
        <Button variant="secondary" className="drawer__back" onClick={onClose}>
          Volver a la pantalla principal
        </Button>
        {children}
      </div>
    </div>
  );
}
