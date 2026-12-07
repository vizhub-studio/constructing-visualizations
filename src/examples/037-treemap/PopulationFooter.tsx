import { credit, observationYear } from './population';

export function PopulationFooter({ missing }: { missing: string[] }) {
  return (
    <footer className="px-2 text-xs">
      <p>{credit}</p>
      {missing.length > 0 && (
        <p className="missing">
          {missing.length} M49 countries or areas have no {observationYear}{' '}
          observation and are not drawn (missing, not zero):{' '}
          {missing.join(', ')}.
        </p>
      )}
    </footer>
  );
}
