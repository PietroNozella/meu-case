import { FiMaximize2 } from 'react-icons/fi';
import { interfaces } from '../content/projects';
import { Preview } from './Preview';
import { Arrows, useCarousel } from './Carousel';

export function Showcase() {
  const { index, select, step, gestures } = useCarousel(interfaces.length);
  const [title, file, description] = interfaces[index];
  const src = '/projects/' + file + '.png';
  return (
    <section className="reader" aria-label="Interfaces" aria-roledescription="carrossel" {...gestures}>
      <div className="showcase">
        <div className="selector">
          {interfaces.map(([name], i) => (
            <button key={name} aria-pressed={i === index} onClick={() => select(i)}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              {name}
            </button>
          ))}
        </div>
        <div className="screen">
          <Preview title={title} src={src}>
            <img key={file} src={src} alt={title + ' · ' + description} />
            <span>
              <FiMaximize2 /> Ampliar
            </span>
          </Preview>
          <div className="caption">
            <div>
              <select
                aria-label="Escolher interface"
                value={index}
                onChange={(event) => select(Number(event.target.value))}
              >
                {interfaces.map(([name], i) => (
                  <option key={name} value={i}>
                    {name}
                  </option>
                ))}
              </select>
              <div aria-live="polite" aria-atomic="true">
                <strong>{title}</strong>
                <p>
                  {index + 1} / {interfaces.length} · {description}
                </p>
              </div>
            </div>
            <Arrows previous="Interface anterior" next="Próxima interface" step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}
