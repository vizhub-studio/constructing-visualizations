import { useEffect, useState } from 'react';

// Typing "v" into a form field should not toggle the cells.
function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || !!target.closest('input, textarea, select'))
  );
}

// Easter egg: pressing "V" toggles the Voronoi cell borders on and off.
export function useVoronoiToggle() {
  const [showVoronoi, setShowVoronoi] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { altKey, ctrlKey, metaKey, repeat, isComposing } = event;
      if (altKey || ctrlKey || metaKey || repeat || isComposing) return;
      if (isEditable(event.target)) return;
      if (event.key.toLowerCase() === 'v') setShowVoronoi((shown) => !shown);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return showVoronoi;
}
