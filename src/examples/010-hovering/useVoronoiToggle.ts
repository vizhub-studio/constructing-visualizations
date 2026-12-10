import { useEffect, useState } from 'react';

function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || !!target.closest('input, textarea, select'))
  );
}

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
