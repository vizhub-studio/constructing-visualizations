import { useEffect } from 'react';
import { useLocation } from 'react-router';
import diagrams from '../docs/diagram-registry.json';

export function DiagramsGallery() {
  const { hash } = useLocation();
  useEffect(() => {
    const id = hash.slice(1);
    if (diagrams.some((diagram) => diagram.id === id)) {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }
  }, [hash]);

  return (
    <main className="h-full w-full min-w-0 overflow-auto p-4 sm:p-8">
      <div className="mx-auto max-w-4xl space-y-10">
        <h1 className="text-2xl font-semibold">Diagrams</h1>
        {diagrams.map((diagram) => {
          const url = import.meta.env.BASE_URL + 'diagrams/' + diagram.filename;
          return (
            <figure key={diagram.id} id={diagram.id} className="space-y-3">
              <figcaption>
                <h2 className="text-lg font-semibold">{diagram.title}</h2>
                <p className="text-sm text-gray-600">{diagram.description}</p>
              </figcaption>
              <img src={url} alt={diagram.description} className="mx-auto h-auto max-w-full" />
              <a href={url} className="text-sm underline" download>
                Download SVG
              </a>
              {' · '}
              <a href={'?page=diagrams#' + diagram.id} className="text-sm underline">
                Permalink
              </a>
            </figure>
          );
        })}
      </div>
    </main>
  );
}
