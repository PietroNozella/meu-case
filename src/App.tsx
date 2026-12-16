import { useEffect, useRef, useState } from 'react';
import { FiBox, FiLayers, FiMail, FiMoon, FiPause, FiPlay, FiSun, FiUser, FiX } from 'react-icons/fi';
import { PiCertificate } from 'react-icons/pi';
import { Monogram } from './components/Blueprint';
import { Showcase } from './components/Showcase';
import { Projects } from './components/Projects';
import { About, Contact, Credentials } from './components/Profile';
import { mountOrbit } from './orbit';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';

const sections = [
  {
    id: 'sobre',
    title: 'Sobre mim',
    position: 'about',
    hint: 'Aplicações web e automações com TypeScript e Python',
    Icon: FiUser,
    View: About,
  },
  {
    id: 'projetos',
    title: 'Projetos',
    position: 'projects',
    hint: 'Sistemas, decisões técnicas e código no GitHub',
    Icon: FiBox,
    View: Projects,
  },
  {
    id: 'certificados',
    title: 'Certificados',
    position: 'certificates lower',
    hint: 'OpenAI Academy e Claude Academy',
    Icon: PiCertificate,
    View: Credentials,
  },
  {
    id: 'interfaces',
    title: 'Interfaces',
    position: 'gallery lower',
    hint: 'De aplicativos a painéis de gestão',
    Icon: FiLayers,
    View: Showcase,
  },
  {
    id: 'contato',
    title: 'Contato',
    position: 'contact lower',
    hint: 'E-mail e GitHub',
    Icon: FiMail,
    View: Contact,
  },
];

function currentSection() {
  return sections.find((section) => location.hash === '#' + section.id);
}

export default function App() {
  const [active, setActive] = useState(currentSection);
  const [closing, setClosing] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const [paused, setPaused] = useState(false);
  const [hot, setHot] = useState(-1);
  const stage = useRef<HTMLElement>(null);
  const orbit = useRef<ReturnType<typeof mountOrbit> | null>(null);
  const panel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const scene = mountOrbit(stage.current!);
    orbit.current = scene;
    return () => scene.dispose();
  }, []);
  useEffect(() => {
    orbit.current?.update({ dark, paused, hot, covered: Boolean(active) });
  }, [dark, paused, hot, active]);

  useEffect(() => {
    const dialog = panel.current!;
    let timer: number;
    function navigate() {
      clearTimeout(timer);
      const section = currentSection();
      dialog.querySelector<HTMLDialogElement>('dialog[open]')?.close();
      setClosing(false);
      setHot(-1);
      if (section) {
        setActive(section);
        return;
      }
      if (!dialog.open) return;
      function finish() {
        dialog.close();
        setActive(undefined);
        stage.current?.querySelector<HTMLAnchorElement>('[aria-current]')?.focus({ preventScroll: true });
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
      else {
        setClosing(true);
        timer = window.setTimeout(finish, 290);
      }
    }
    window.addEventListener('hashchange', navigate);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', navigate);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const dialog = panel.current!;
    const source = stage.current!.querySelector('[aria-current] .disc')!.getBoundingClientRect();
    if (!dialog.open) dialog.showModal();
    const box = dialog.getBoundingClientRect();
    dialog.style.setProperty(
      '--origin',
      source.left + source.width / 2 - box.left + 'px ' + (source.top + source.height / 2 - box.top) + 'px',
    );
    dialog.querySelector<HTMLButtonElement>('.close')!.focus({ preventScroll: true });
  }, [active]);

  function dismiss() {
    location.replace('#inicio');
  }
  function toggleTheme() {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setDark(!dark);
    try {
      localStorage.setItem('pn-theme', next);
    } catch {
      /* O tema continua disponível sem armazenamento. */
    }
  }
  const themeButton = (
    <button
      className="icon theme"
      onClick={toggleTheme}
      aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      {dark ? <FiSun /> : <FiMoon />}
    </button>
  );
  return (
    <>
      <main
        id="inicio"
        ref={stage}
        className={'stage' + (paused ? ' paused' : '') + (active ? ' covered' : '')}
      >
        <svg className="wires" aria-hidden="true">
          {sections.map(({ id }, i) => (
            <path key={id} className={hot === i ? 'lit' : ''} />
          ))}
        </svg>
        <button
          className="core"
          aria-label="Repetir animação da esfera PN"
          onClick={() => {
            setPaused(false);
            orbit.current?.replay();
          }}
        >
          <canvas aria-hidden="true" />
          <span className="pn">
            <Monogram />
          </span>
          <span className="replay">Rever animação</span>
        </button>
        <header>
          <h1>
            <span>Pietro</span>{' '}<span>Nozella</span>
          </h1>
          <p>Engenheiro de Software</p>
        </header>
        <nav aria-label="Portfólio">
          {sections.map(({ id, position, title, hint }, i) => (
            <a
              key={id}
              href={'#' + id}
              className={'orb ' + position + (hot === i ? ' active' : '')}
              aria-current={active?.id === id ? 'page' : undefined}
              aria-haspopup="dialog"
              aria-label={title}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHot(i);
              }}
              onPointerLeave={() => setHot(-1)}
              onFocus={(e) => {
                if (e.currentTarget.matches(':focus-visible')) setHot(i);
              }}
              onBlur={() => setHot(-1)}
            >
              <span className="disc">
                <canvas aria-hidden="true" />
              </span>
              <span className="label">{title}</span>
              <span className="tip">{hint}</span>
            </a>
          ))}
        </nav>
        {themeButton}
        <button
          className="pause"
          aria-label={paused ? 'Retomar animações' : 'Pausar animações'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <FiPlay /> : <FiPause />}
        </button>
      </main>
      <dialog
        ref={panel}
        className={'sheet ' + (active?.id || '') + (closing ? ' closing' : '')}
        aria-labelledby="panel-title"
        onCancel={(e) => {
          if (e.target === e.currentTarget) {
            e.preventDefault();
            dismiss();
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}
      >
        {active && (
          <div className="panel" key={active.id}>
            <div className="bar">
              <h2 id="panel-title">
                <active.Icon aria-hidden="true" />
                {active.title}
              </h2>
              {themeButton}
              <button className="icon close" aria-label={'Fechar ' + active.title} onClick={dismiss}>
                <FiX />
              </button>
            </div>
            <active.View />
          </div>
        )}
      </dialog>
    </>
  );
}
