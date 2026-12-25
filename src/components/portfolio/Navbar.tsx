import { profile, sections, type SectionId } from "@/data/portfolio";

type Props = {
  active: SectionId;
  menuOpen: boolean;
  onOpenMenu: () => void;
};

export function Navbar({ active, menuOpen, onOpenMenu }: Props) {
  const links = sections.filter((section) => section.id !== "inicio");

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#inicio">
          {profile.shortName}
        </a>
        <nav className="navbar__nav" aria-label="Secciones">
          <ul className="navbar__links">
            {links.map((section) => (
              <li key={section.id}>
                <a
                  className="navbar__link"
                  href={`#${section.id}`}
                  {...(active === section.id ? { "aria-current": "true" as const } : {})}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="icon-btn navbar__toggle"
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </button>
      </div>
    </header>
  );
}
