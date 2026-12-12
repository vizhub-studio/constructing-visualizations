import { useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { DiagramsGallery } from './DiagramsGallery';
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
const diagramPage = 'diagrams';
const navigation = [...navigationIds, diagramPage];

function App() {
  const selectedButton = useRef<HTMLButtonElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const showDiagrams = searchParams.get('page') === diagramPage;
  const selectedExampleId = searchParams.get('example') || defaultExample;
  const selectedId = showDiagrams ? diagramPage : selectedExampleId;
  const selectedExample = examplesMap.get(selectedExampleId);
  const SelectedComponent = selectedExample?.component;
  const vizhubUrl = registry.find(
    (entry) => Number(entry.id) === Number(selectedExampleId),
  )?.vizhub?.url;
  const hideSidebar = searchParams.has('hideSidebar');

  const handleSelectExample = useCallback(
    (exampleId: string) => {
      setSearchParams(
        exampleId === diagramPage ? { page: diagramPage } : { example: exampleId },
      );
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
  }, [selectedId, hideSidebar]);

  const navigate = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    if (!(event.target instanceof HTMLButtonElement)) return;
    event.preventDefault();
    const index = navigation.indexOf(selectedId);
    const next = Math.max(
      0,
      Math.min(
        navigation.length - 1,
        index + (event.key === 'ArrowDown' ? 1 : -1),
      ),
    );
    const id = navigation[next];
    if (id) {
      handleSelectExample(id);
      event.currentTarget
        .querySelector<HTMLButtonElement>(
          id === diagramPage
            ? '[data-page-id="diagrams"]'
            : '[data-example-id="' + id + '"]',
        )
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
                    const selectionClass = selectedId === example.id ? 'bg-gray-100 text-black' : 'hover:bg-gray-50';
                    return (
                      <button
                        key={example.id}
                        data-example-id={example.id}
                        ref={
                          selectedId === example.id
                            ? selectedButton
                            : undefined
                        }
                        aria-current={
                          selectedId === example.id ? 'page' : undefined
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
            <div className="border-t border-gray-300 mt-4 pt-4">
              <button
                data-page-id={diagramPage}
                ref={showDiagrams ? selectedButton : undefined}
                aria-current={showDiagrams ? 'page' : undefined}
                onClick={() => handleSelectExample(diagramPage)}
                className={`w-full text-left px-3 py-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-800 ${showDiagrams ? 'bg-gray-100 text-black' : 'hover:bg-gray-50'}`}
              >
                Diagrams
              </button>
            </div>
            <div className="h-9 pt-4">
              {!showDiagrams && vizhubUrl && (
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
        {showDiagrams ? (
          <DiagramsGallery />
        ) : SelectedComponent ? (
          <SelectedComponent />
        ) : (
          <div>Example not found</div>
        )}
      </div>
    </div>
  );
}

export default App;
