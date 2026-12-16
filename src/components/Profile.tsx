import { FiArrowUpRight, FiGithub, FiMail, FiMaximize2 } from 'react-icons/fi';
import { credentials } from '../content/credentials';
import { github } from '../content/projects';
import { External, Preview } from './Preview';

const dateFormat = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
const stack = [
  'TypeScript',
  'JavaScript',
  'Python',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Django',
  'PostgreSQL',
  'Supabase',
  'Docker',
  'Vercel',
];

export function Credentials() {
  return (
    <section className="reader" tabIndex={0} aria-label="Credenciais">
      <div className="credentials">
        {credentials.map((item) => (
          <article className="credential" key={item.verify}>
            <Preview title={item.name} src={item.image} verify={item.verify}>
              <img src={item.image} alt={item.name} />
              <FiMaximize2 aria-hidden="true" />
            </Preview>
            <div>
              <p className="eyebrow">{item.issuer}</p>
              <h3>{item.name}</h3>
              <p className="dates">
                Emissão <time dateTime={item.issued}>{dateFormat.format(new Date(item.issued))}</time>
                {item.expires && (
                  <>
                    {' '}
                    · Validade até{' '}
                    <time dateTime={item.expires}>
                      {new Date(item.expires).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
                    </time>
                  </>
                )}
              </p>
            </div>
            <External href={item.verify} label={'Verificar ' + item.name}>
              Verificar
            </External>
          </article>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="reader" tabIndex={0} aria-label="Perfil profissional">
      <div className="bio">
        <img className="portrait" src="/about/profile.png" width="400" height="400" alt="Pietro Nozella" />
        <div>
          <h3>Pietro Nozella</h3>
          <p className="eyebrow">Engenheiro de Software</p>
          <p>
            Desenvolvo aplicações web e automações com TypeScript e Python. Trabalho na interface, nas APIs e
            no banco de dados das aplicações que desenvolvo.
          </p>
          <p>
            Gosto de investigar o que acontece quando duas pessoas alteram o mesmo registro ou uma API entrega
            só parte dos dados. É aí que decido o que o sistema precisa testar e o que a interface precisa
            explicar.
          </p>
          <h4>Tecnologias</h4>
          <div className="badges">
            {stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <div className="links">
            <a href="#projetos">
              Ver projetos <FiArrowUpRight />
            </a>
            <External href={github}>GitHub</External>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="reader" tabIndex={0} aria-label="Canais de contato">
      <div className="channels">
        <h3>Pietro Nozella</h3>
        <p className="eyebrow">Engenheiro de Software</p>
        <a href="mailto:nozellasoneto@gmail.com">
          <FiMail />
          nozellasoneto@gmail.com
          <FiArrowUpRight />
        </a>
        <External href={github}>
          <FiGithub />
          GitHub
        </External>
      </div>
    </section>
  );
}
