import { useEffect, useRef } from 'react';
import { FiMaximize2 } from 'react-icons/fi';
import { github, otherProjects, projects } from '../content/projects';
import { External, Preview } from './Preview';
import { Arrows, useCarousel } from './Carousel';
import { Blueprint } from './Blueprint';

const titles = [...projects.map((p) => p.name), 'Outros projetos'];
const padded = (n: number) => String(n).padStart(2, '0');

export function Projects() {
  const { index, select, step, gestures } = useCarousel(titles.length);
  const project = projects[index];
  const reader = useRef<HTMLDivElement>(null);
  useEffect(() => {
    reader.current?.scrollTo(0, 0);
  }, [index]);
  return (
    <section
      className="carousel"
      aria-label="Projetos selecionados"
      aria-roledescription="carrossel"
      {...gestures}
    >
      <div className="reader" ref={reader} tabIndex={0} aria-live="polite" aria-atomic="true">
        {project ? (
          <article className="case" key={project.id}>
            <div className="screen">
              <Preview title={project.caption} src={'/projects/' + project.image}>
                <img src={'/projects/' + project.image} alt={project.caption} />
                <span>
                  <FiMaximize2 /> Ampliar
                </span>
              </Preview>
            </div>
            <div>
              <h3>{project.name}</h3>
              <p className="eyebrow">{project.stack.join(' / ')}</p>
              <p className="lead">{project.description}</p>
              <h4>{project.question}</h4>
              <p className="copy">{project.answer}</p>
              <div className="links">
                <External href={project.url} label={project.action + ' · ' + project.name}>
                  {project.action}
                </External>
                <External
                  href={github + '/' + project.repo}
                  label={'Repositório no GitHub · ' + project.name}
                >
                  GitHub
                </External>
              </div>
            </div>
          </article>
        ) : (
          <div className="extra">
            <h3>Outros projetos</h3>
            {otherProjects.map(([name, summary, repo]) => (
              <External href={github + '/' + repo} key={repo}>
                <span>
                  <b>{name}</b>
                  <small>{summary}</small>
                </span>
              </External>
            ))}
          </div>
        )}
      </div>
      <div className="bar pager">
        <div className="steps" role="group" aria-label="Selecionar projeto">
          {titles.map((title, i) => (
            <button
              key={title}
              title={title}
              aria-label={title}
              aria-current={index === i ? 'true' : undefined}
              onClick={() => select(i)}
            />
          ))}
        </div>
        {project && <Blueprint variant={project.id} />}
        <span className="count">
          {padded(index + 1)} / {padded(titles.length)}
        </span>
        <Arrows previous="Anterior" next="Próximo" step={step} />
      </div>
    </section>
  );
}
