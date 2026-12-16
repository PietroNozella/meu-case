import { useRef, type ReactNode } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';

export function External({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return (
    <a className="external" href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children} <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

type PreviewProps = {
  src: string;
  title: string;
  verify?: string;
  children: ReactNode;
};

export function Preview({ src, title, verify, children }: PreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className="preview"
        aria-label={'Visualizar ' + title}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        className="zoom"
        ref={dialog}
        onKeyDown={(event) => event.stopPropagation()}
        onTouchStart={(event) => event.stopPropagation()}
        onTouchEnd={(event) => event.stopPropagation()}
        onCancel={(event) => event.stopPropagation()}
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="viewer">
          <div className="zoom-title">
            <strong>{title}</strong>
            <button className="icon" aria-label="Fechar ampliação" onClick={() => dialog.current?.close()}>
              <FiX />
            </button>
          </div>
          <img src={src} alt={title} loading="lazy" />
          {verify && <External href={verify}>Verificar na instituição</External>}
        </div>
      </dialog>
    </>
  );
}
