import { FiChevronDown, FiPlus } from 'react-icons/fi';
import { github, interfaces, otherProjects, projects } from '../content/projects';
import { Blueprint } from './Blueprint';
import { External, Preview } from './Preview';

export function Projects() {
  return (
    <section id="projetos">
      <h2><span>01 /</span> Projetos selecionados</h2>
      {projects.map(project => (
        <article className="project" key={project.id}>
          <Blueprint variant={project.id}/>
          <div className="summary">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="badges">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
          </div>
          <div className="action">
            <External href={project.url} label={project.action + ' · ' + project.name}>{project.action}</External>
          </div>
          <details className="story">
            <summary aria-label={'Por dentro do projeto ' + project.name}>Por dentro do projeto <FiChevronDown/></summary>
            <div className="story-body">
              <div>
                <h4>{project.question}</h4>
                <p>{project.answer}</p>
                <External href={github + '/' + project.repo}>Repositório no GitHub</External>
              </div>
              <Preview src={'/projects/' + project.image} title={project.caption}>
                <img src={'/projects/' + project.image} alt={project.caption} loading="lazy"/>
              </Preview>
            </div>
          </details>
        </article>
      ))}
      <details className="more">
        <summary>Outros projetos e interfaces <FiPlus/></summary>
        <div className="extra-projects">
          {otherProjects.map(([name, summary, repo]) => (
            <div key={repo}><External href={github + '/' + repo}>{name}</External><p>{summary}</p></div>
          ))}
        </div>
        <div className="gallery">
          {interfaces.map(([name, image]) => (
            <Preview key={image} title={name} src={'/projects/' + image + '.png'}>
              <img src={'/projects/' + image + '.png'} loading="lazy" alt=""/>
              {name}
            </Preview>
          ))}
        </div>
      </details>
    </section>
  );
}
