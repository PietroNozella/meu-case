import { useState } from 'react';
import { FiArrowDown, FiArrowUp, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { PiCertificate } from 'react-icons/pi';
import { Monogram } from './components/Blueprint';
import { Lightfield, Showcase } from './components/Showcase';
import { External, Preview } from './components/Preview';
import { Projects } from './components/Projects';
import { credentials } from './content/credentials';
import { github } from './content/projects';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');

  function toggleTheme() {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setDark(!dark);
    try {
      localStorage.setItem('pn-theme', next);
    } catch {
      // A troca continua disponível quando o navegador bloqueia o armazenamento.
    }
  }

  return (
    <header id="inicio" onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false);
    }}>
      <a href="#inicio" aria-label="Pietro Nozella · Início" onClick={() => setOpen(false)}><Monogram/></a>
      <button className="icon theme" onClick={toggleTheme} aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}>
        {dark ? <FiSun/> : <FiMoon/>}
      </button>
      <button className="icon menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open}
        aria-controls="nav" onClick={() => setOpen(!open)}>{open ? <FiX/> : <FiMenu/>}</button>
      <nav id="nav" aria-label="Principal" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <a href="#projetos">Projetos</a>
        <a href="#interfaces">Interfaces</a>
        <a href="#certificados">Certificados</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato <FiArrowDown aria-hidden="true"/></a>
      </nav>
    </header>
  );
}

const dateFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

function Credentials() {
  return (
    <section id="certificados">
      <h2><span>03 /</span> Certificados</h2>
      {credentials.map(item => (
        <article className="credential" key={item.verify}>
          <Preview title={item.name} src={item.image} verify={item.verify}>
            <PiCertificate aria-hidden="true"/><strong>{item.name}</strong>
          </Preview>
          <p>{item.issuer}</p>
            <div className="credential-dates">
              <time dateTime={item.issued}>{dateFormat.format(new Date(item.issued))}</time>
              {item.expires && (
                <small>Validade até <time dateTime={item.expires}>{new Date(item.expires).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</time></small>
              )}
            </div>
          <External href={item.verify} label={'Verificar ' + item.name}>Verificar</External>
        </article>
      ))}
    </section>
  );
}

const stack = ['TypeScript', 'JavaScript', 'Python', 'React', 'Next.js', 'Tailwind CSS', 'Django', 'PostgreSQL', 'Supabase', 'Docker', 'Vercel'];

function About() {
  return (
    <section id="sobre">
      <h2><span>04 /</span> Sobre mim</h2>
      <div className="about">
        <img className="portrait" src="/about/profile.png" width="400" height="400" loading="lazy" alt="Pietro Nozella"/>
        <div>
          <p>Sou Pietro, engenheiro de software full-stack. Trabalho na interface, nas APIs e no banco de dados das aplicações que desenvolvo.</p>
          <p>Gosto de investigar o que acontece quando duas pessoas alteram o mesmo registro ou uma API entrega só parte dos dados. É aí que decido o que o sistema precisa testar e o que a interface precisa explicar.</p>
          <h3>Tecnologias</h3>
          <div className="badges">{stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header/>
      <main>
        <div className="hero">
          <div>
            <h1>Pietro Nozella</h1>
            <p className="role">Engenheiro de software full-stack</p>
            <p>Desenvolvo aplicações web e automações com TypeScript e Python.</p>
            <div className="hero-links">
              <a className="primary" href="#projetos">Ver projetos <FiArrowDown aria-hidden="true"/></a>
              <External href={github}>GitHub</External>
            </div>
          </div>
          <Lightfield/>
        </div>
        <Projects/>
        <Showcase/>
        <Credentials/>
        <About/>
      </main>
      <footer id="contato">
        <h2><span>05 /</span> Contato</h2>
        <div className="contact">
          <a href="mailto:nozellasoneto@gmail.com">nozellasoneto@gmail.com</a>
          <External href={github}>GitHub</External>
          <a href="#inicio" className="back">Voltar ao topo <FiArrowUp aria-hidden="true"/></a>
        </div>
      </footer>
    </>
  );
}
