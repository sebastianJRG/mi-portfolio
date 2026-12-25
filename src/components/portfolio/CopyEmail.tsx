import { useState } from "react";

import { Button } from "./Button";

type Status = "idle" | "ok" | "error";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <Button variant="secondary" onClick={copy}>
        Copiar email
      </Button>
      <p className="copy-status" role="status" aria-live="polite">
        {status === "ok" ? "Email copiado." : null}
        {status === "error" ? "No se pudo copiar. Seleccioná el email y copialo a mano." : null}
      </p>
    </>
  );
}
