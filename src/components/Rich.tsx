import { Fragment, type ReactNode } from 'react';

/** **negrita**, *cursiva* y «comillas» dentro de una línea. */
export function Inline({ t }: { t: string }) {
  const partes = t.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : /^\*[^*]+\*$/.test(p) ? <em key={i}>{p.slice(1, -1)}</em> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}

/** Párrafos separados por línea en blanco; líneas «- » = viñetas; «1. » = lista numerada. */
export function Rich({ t, className }: { t: string; className?: string }) {
  const bloques = t.replace(/^(?!- )(.+)\n(?=- )/gm, '$1\n\n').replace(/^(- .+)\n(?!- |\n)/gm, '$1\n\n').split(/\n\n+/);
  const out: ReactNode[] = [];
  bloques.forEach((b, i) => {
    const lineas = b.split('\n');
    if (lineas.every((l) => /^- /.test(l))) {
      out.push(
        <ul key={i}>
          {lineas.map((l, j) => (
            <li key={j}>
              <Inline t={l.slice(2)} />
            </li>
          ))}
        </ul>,
      );
    } else if (lineas.every((l) => /^\d+\. /.test(l))) {
      out.push(
        <ol key={i}>
          {lineas.map((l, j) => (
            <li key={j}>
              <Inline t={l.replace(/^\d+\. /, '')} />
            </li>
          ))}
        </ol>,
      );
    } else {
      out.push(
        <p key={i}>
          {lineas.map((l, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              <Inline t={l} />
            </Fragment>
          ))}
        </p>,
      );
    }
  });
  return <div className={className ?? 'rich'}>{out}</div>;
}
