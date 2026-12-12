import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import diagrams from '../docs/diagram-registry.json';

const chapters = [...new Set(diagrams.map(({ chapter }) => chapter))].sort(
  (a, b) => a - b,
);
const gallery = '?page=diagrams';

export function DiagramsGallery() {
  const { hash, search } = useLocation();
  const [preview, setPreview] = useState(false);
  const id = new URLSearchParams(search).get('diagram');
  const single = diagrams.find((item) => item.id === id);

  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target?.matches('main figure, main section')) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
  }, [hash, single]);

  return (
    <main className="h-full w-full min-w-0 overflow-auto p-4 sm:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-2xl font-semibold">Diagrams</h1>
        {single ? (
          <a className="underline" href={gallery + '#' + single.id}>
            All diagrams
          </a>
        ) : (
          <nav aria-label="Chapters" className="flex flex-wrap gap-3">
            {chapters.map((chapter) => (
              <a key={chapter} className="underline" href={'#chapter-' + chapter}>
                Chapter {chapter}
              </a>
            ))}
          </nav>
        )}
        <label className="block">
          <input
            type="checkbox"
            checked={preview}
            onChange={(event) => setPreview(event.target.checked)}
          />{' '}
          Preview at publication width (33 picas)
        </label>
        {(single ? [single.chapter] : chapters).map((chapter) => (
          <section
            key={chapter}
            id={'chapter-' + chapter}
            tabIndex={-1}
            className="space-y-8"
          >
            <h2 className="text-xl font-semibold">Chapter {chapter}</h2>
            {(single ? [single] : diagrams.filter((d) => d.chapter === chapter)).map(
              (diagram) => {
                const url = import.meta.env.BASE_URL + 'diagrams/' + diagram.filename;
                return (
                  <figure key={diagram.id} id={diagram.id} tabIndex={-1} className="space-y-3">
                    <figcaption>
                      <h3 className="text-lg font-semibold">{diagram.title}</h3>
                      <p className="text-sm text-gray-600">{diagram.description}</p>
                    </figcaption>
                    <img
                      src={url}
                      alt={diagram.description}
                      width={400}
                      height={126}
                      className="mx-auto h-auto w-full bg-white"
                      style={{ maxWidth: preview ? '33pc' : '100%' }}
                    />
                    <div className="flex flex-wrap gap-4 text-sm">
                      <a href={url} className="underline" download>Download SVG</a>
                      <a href={gallery + '#' + diagram.id} className="underline">Permalink</a>
                      {!single && (
                        <a href={gallery + '&diagram=' + diagram.id} className="underline">
                          View alone
                        </a>
                      )}
                    </div>
                  </figure>
                );
              },
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
