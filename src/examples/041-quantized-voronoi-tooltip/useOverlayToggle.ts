import { useEffect, useState } from 'react';

export function useOverlayToggle() {
  const [showOverlay, setShowOverlay] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== 'v' ||
        event.repeat ||
        (event.target instanceof HTMLElement &&
          (event.target.matches('input, select, textarea, button') ||
            event.target.isContentEditable))
      )
        return;
      setShowOverlay((value) => !value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return showOverlay;
}
