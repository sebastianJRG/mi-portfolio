import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/portfolio/Button";
import { Card } from "@/components/portfolio/Card";
import { CopyEmail } from "@/components/portfolio/CopyEmail";
import { Drawer } from "@/components/portfolio/Drawer";
import { Footer } from "@/components/portfolio/Footer";
import { MobileMenu } from "@/components/portfolio/MobileMenu";
import { Navbar } from "@/components/portfolio/Navbar";
import { PROJECT_DETAIL_TITLE_ID, ProjectDetail } from "@/components/portfolio/ProjectDetail";
import { SectionHeader } from "@/components/portfolio/SectionHeader";
import { TagList } from "@/components/portfolio/Tag";
import { formatPeriod } from "@/data/format-period";
import {
  profile,
  projects,
  sections,
  stack,
  summary,
  type SectionId,
} from "@/data/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";

const SECTION_IDS = sections.map((section) => section.id);

export default function App() {
  const active = useActiveSection<SectionId>(SECTION_IDS, "inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  // El proyecto se conserva al cerrar para que el panel salga con su contenido.
  const [projectId, setProjectId] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const openProject = projects.find((project) => project.id === projectId);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeProject = useCallback(() => setDetailOpen(false), []);

  // El menú a pantalla completa solo existe en mobile: se cierra si la ventana se agranda.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 601px)");
    const onChange = () => {
      if (query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const navigateFromMenu = (id: SectionId) => {
    setMenuOpen(false);
    // Espera a que se libere el scroll del fondo antes de moverse a la sección.
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
      window.history.replaceState(null, "", `#${id}`);
    }, 0);
  };

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar active={active} menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} active={active} onClose={closeMenu} onNavigate={navigateFromMenu} />

      <main id="contenido">
        <section id="inicio" className="hero" aria-labelledby="inicio-titulo">
          <div className="container hero__inner">
            <div className="hero__text">
              <h1 id="inicio-titulo">{profile.fullName}</h1>
              <p className="hero__role">{profile.role}</p>
              <p className="hero__tagline">{profile.tagline}</p>
              <div className="hero__actions">
                <Button href="#proyectos">Ver proyectos</Button>
                <Button href={`mailto:${profile.email}`} variant="secondary">
                  Escribime
                </Button>
              </div>
            </div>
            <img
              className="hero__photo"
              src={profile.photoUrl}
              alt={`Retrato de ${profile.shortName}`}
              width={288}
              height={360}
              fetchPriority="high"
            />
          </div>
        </section>

        <section id="resumen" className="section" aria-labelledby="resumen-titulo">
          <div className="container">
            <SectionHeader id="resumen-titulo" title="Resumen" />
            <div className="summary">
              <div className="summary__main">
                <p>{summary.text}</p>
              </div>
              <dl className="facts">
                {summary.facts.map((fact) => (
                  <div key={fact.title} className="facts__item">
                    <dt>{fact.title}</dt>
                    {fact.lines.map((line) => (
                      <dd key={line}>{line}</dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="stack" className="section" aria-labelledby="stack-titulo">
          <div className="container">
            <SectionHeader id="stack-titulo" title="Stack" />
            <div className="stack">
              {stack.map((row) => (
                <div key={row.category} className="stack__row">
                  <h3>{row.category}</h3>
                  <TagList items={row.items} label={row.category} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="proyectos" className="section" aria-labelledby="proyectos-titulo">
          <div className="container">
            <SectionHeader id="proyectos-titulo" title="Proyectos" />
            <div className="projects">
              {projects.map((project) => {
                const titleId = `proyecto-${project.id}`;
                return (
                  <Card key={project.id} labelledBy={titleId}>
                    <h3 id={titleId} className="card__title">
                      {project.title}
                    </h3>
                    <p className="card__meta">{formatPeriod(project.period)}</p>
                    <p className="card__summary">{project.summary}</p>
                    <TagList items={project.tags} label={`Tecnologías de ${project.title}`} />
                    <div className="card__actions">
                      <Button
                        aria-haspopup="dialog"
                        aria-label={`Ver detalle de ${project.title}`}
                        onClick={() => {
                          setProjectId(project.id);
                          setDetailOpen(true);
                        }}
                      >
                        Ver detalle
                      </Button>
                      <ul className="link-row">
                        <li>
                          <a
                            className="link"
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Repositorio de ${project.title}`}
                          >
                            Repositorio
                          </a>
                        </li>
                        {project.demoUrl ? (
                          <li>
                            <a
                              className="link"
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Demo de ${project.title}`}
                            >
                              Demo
                            </a>
                          </li>
                        ) : null}
                      </ul>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contacto" className="section" aria-labelledby="contacto-titulo">
          <div className="container">
            <SectionHeader id="contacto-titulo" title="Contacto" />
            <p className="contact__email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <div className="contact__actions">
              <Button href={profile.cvUrl} download={profile.cvFileName}>
                Resumen
              </Button>
              <CopyEmail email={profile.email} />
              <ul className="link-row" aria-label="Otros medios de contacto">
                <li>
                  <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a className="link" href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Drawer open={detailOpen && Boolean(openProject)} onClose={closeProject} titleId={PROJECT_DETAIL_TITLE_ID}>
        {openProject ? <ProjectDetail project={openProject} /> : null}
      </Drawer>
    </>
  );
}
