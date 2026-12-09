import { useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { examplesMap, defaultExample } from './examples';
import registry from '../docs/example-registry.json';
import curriculum from '../docs/course-curriculum.json';

const chapters = [...curriculum.chapters].sort((a, b) => a.id - b.id);
const ordered = [...registry].sort(
  (a, b) => a.chapter - b.chapter || a.teachingOrder - b.teachingOrder,
);

const navigationIds = ordered
  .map((entry) => String(Number(entry.id)))
  .filter((id) => examplesMap.has(id));

function App() {
  const selectedButton = useRef<HTMLButtonElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedExampleId = searchParams.get('example') || defaultExample;
  const selectedExample = examplesMap.get(selectedExampleId);
  const SelectedComponent = selectedExample?.component;
  const vizhubUrl = registry.find(
    (entry) => Number(entry.id) === Number(selectedExampleId),
  )?.vizhub?.url;
  const hideSidebar = searchParams.has('hideSidebar');

  const handleSelectExample = useCallback(
    (exampleId: string) => {
      setSearchParams({ example: exampleId });
    },
    [setSearchParams],
  );

  const toggleSidebar = useCallback(() => {
    const newParams = new URLSearchParams(searchParams);
    if (newParams.has('hideSidebar')) {
      newParams.delete('hideSidebar');
    } else {
      newParams.set('hideSidebar', 'true');
    }
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggleSidebar();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar]);

  useEffect(() => {
    selectedButton.current?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  }, [selectedExampleId, hideSidebar]);

  const navigate = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    if (!(event.target instanceof HTMLButtonElement)) return;
    event.preventDefault();
    const index = navigationIds.indexOf(selectedExampleId);
    const next = Math.max(
      0,
      Math.min(
        navigationIds.length - 1,
        index + (event.key === 'ArrowDown' ? 1 : -1),
      ),
    );
    const id = navigationIds[next];
    if (id) {
      handleSelectExample(id);
      event.currentTarget
        .querySelector<HTMLButtonElement>('[data-example-id="' + id + '"]')
        ?.focus({ preventScroll: true });
    }
  };

  return (
    <div className="w-screen h-screen flex bg-white">
      {/* Left Sidebar - Navigation */}
      {!hideSidebar && (
        <div className="w-[250px] shrink-0 border-r border-gray-300 p-4 overflow-y-scroll">
          <h2 className="text-lg font-semibold mb-4">Examples</h2>
          <nav className="space-y-2" aria-label="Examples" onKeyDown={navigate}>
            {chapters.map(({ id, title }) => {
              const entries = ordered.filter((entry) => entry.chapter === id);
              if (!entries.length) return null;
              return (
                <section key={id}>
                  <h3 className="mt-4 mb-1 text-xs font-semibold text-gray-600">
                    {id}. {title}
                  </h3>
                  {entries.map((entry) => {
                    const example = examplesMap.get(String(Number(entry.id)));
                    if (!example) return null;
                    // prettier-ignore
                    const selectionClass = selectedExampleId === example.id ? 'bg-gray-100 text-black' : 'hover:bg-gray-50';
                    return (
                      <button
                        key={example.id}
                        data-example-id={example.id}
                        ref={
                          selectedExampleId === example.id
                            ? selectedButton
                            : undefined
                        }
                        aria-current={
                          selectedExampleId === example.id ? 'page' : undefined
                        }
                        onClick={() => handleSelectExample(example.id)}
                        className={`w-full text-left px-3 py-2 rounded transition-colors font-normal focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-800 ${selectionClass}`}
                      >
                        {example.name}
                      </button>
                    );
                  })}
                </section>
              );
            })}
            <div className="h-9 pt-4">
              {vizhubUrl && (
                <a
                  className="block text-sm underline"
                  href={vizhubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in VizHub
                </a>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Right Content - Visualization */}
      <div className="flex-1 flex items-center justify-center overflow-auto">
        {SelectedComponent ? (
          <SelectedComponent />
        ) : (
          <div>Example not found</div>
        )}
      </div>
    </div>
  );
}

export default App;
