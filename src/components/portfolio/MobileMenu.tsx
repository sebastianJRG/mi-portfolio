import { useState, type AnimationEvent } from "react";

import { profile, sections, type SectionId } from "@/data/portfolio";
import { useModal } from "@/hooks/use-modal";

type Props = {
  open: boolean;
  active: SectionId;
  onClose: () => void;
  onNavigate: (id: SectionId) => void;
};

export function MobileMenu({ open, active, onClose, onNavigate }: Props) {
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
    <div
      ref={ref}
      className={closing ? "mobile-menu mobile-menu--closing" : "mobile-menu"}
      inert={closing}
      onAnimationEnd={onAnimationEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      tabIndex={-1}
    >
      <div className="mobile-menu__header">
        <span className="navbar__brand">{profile.shortName}</span>
        <button type="button" className="icon-btn" aria-label="Cerrar menú" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </button>
      </div>
      <nav aria-label="Secciones">
        <ul className="mobile-menu__links">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                className="mobile-menu__link"
                href={`#${section.id}`}
                {...(active === section.id ? { "aria-current": "true" as const } : {})}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(section.id);
                }}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
