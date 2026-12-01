import { useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { examples, examplesMap, defaultExample } from './examples';
import registry from '../docs/example-registry.json';

const chapterNames = ["Introduction","Loading and Transforming Data","Scatter Plots","Interaction and Tooltips","Aggregation and Coordinated Views","Histograms and Crossfiltering","Composition and Time","Geographic Visualization","Networks, Flows and Hierarchies","Color, Shape and Perception","Scalable Computation","Exploratory Systems","Embeddings","Focus and Context","Integration"];
const ordered = [...registry].sort((a,b) => a.chapter-b.chapter || a.teachingOrder-b.teachingOrder);

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedExampleId = searchParams.get('example') || defaultExample;
  const selectedExample = examplesMap.get(selectedExampleId);
  const SelectedComponent = selectedExample?.component;
  const vizhubUrl = registry.find(entry => Number(entry.id) === Number(selectedExampleId))?.vizhub?.url;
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

  return (
    <div className="w-screen h-screen flex bg-white">
      {/* Left Sidebar - Navigation */}
      {!hideSidebar && (
        <div className="w-[250px] border-r border-gray-300 p-4 overflow-y-auto">
          <h2 className="text-lg font-semibold mb-4">Examples</h2>
          <nav className="space-y-2">
            {chapterNames.map((name, i) => {
              const entries = ordered.filter((entry) => entry.chapter === i + 1);
              if (!entries.length) return null;
              return <section key={name}><h3 className="mt-4 mb-1 text-xs font-semibold text-gray-600">{i + 1}. {name}</h3>
              {entries.map((entry) => {
                const example = examplesMap.get(String(Number(entry.id)));
                if (!example) return null;
                return (
              <button
                key={example.id}
                onClick={() => handleSelectExample(example.id)}
                className={`w-full text-left px-3 py-2 rounded transition-colors ${
                  selectedExampleId === example.id ? 'font-bold bg-gray-100' : 'hover:bg-gray-50'
                }`}
              >
                {example.name}
              </button>
                );
              })}</section>;
            })}
            {examples.filter(example => !registry.some(entry => Number(entry.id) === Number(example.id))).map(example => <button key={example.id} onClick={() => handleSelectExample(example.id)} className="w-full text-left px-3 py-2">{example.name}</button>)}
            {vizhubUrl && <a className="block text-sm underline mt-4" href={vizhubUrl} target="_blank" rel="noreferrer">Open in VizHub</a>}
          </nav>
        </div>
      )}

      {/* Right Content - Visualization */}
      <div className="flex-1 flex items-center justify-center overflow-auto">
        {SelectedComponent ? <SelectedComponent /> : <div>Example not found</div>}
      </div>
    </div>
  );
}

export default App;
