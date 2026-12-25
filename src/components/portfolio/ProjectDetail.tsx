import type { Project } from "@/data/portfolio";

import { Callout } from "./Callout";

export const PROJECT_DETAIL_TITLE_ID = "detalle-proyecto-titulo";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <h2 id={PROJECT_DETAIL_TITLE_ID} className="drawer__title">
        {project.title}
      </h2>
      <section className="detail-section">
        <h3>Contexto y problema</h3>
        <p>{project.context}</p>
      </section>
      <section className="detail-section">
        <h3>Rol y aporte principal</h3>
        <p>{project.role}</p>
      </section>
      <section className="detail-section">
        <h3>Decisiones clave de arquitectura y datos</h3>
        <ul className="detail-list">
          {project.decisions.map((decision) => (
            <li key={decision}>{decision}</li>
          ))}
        </ul>
      </section>
      <section className="detail-section">
        <h3>Aprendizajes</h3>
        <Callout>{project.learnings}</Callout>
      </section>
      <section className="detail-section">
        <h3>Links</h3>
        <ul className="link-row">
          <li>
            <a className="link" href={project.repoUrl} target="_blank" rel="noreferrer">
              Repositorio en GitHub
            </a>
          </li>
          {project.demoUrl ? (
            <li>
              <a className="link" href={project.demoUrl} target="_blank" rel="noreferrer">
                Demo en YouTube
              </a>
            </li>
          ) : null}
        </ul>
      </section>
    </>
  );
}
