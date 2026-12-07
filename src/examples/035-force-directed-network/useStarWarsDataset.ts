import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import {
  parseCharacterRow,
  parseInteractionRow,
  type CharacterRow,
  type InteractionRow,
} from './starWarsNetwork';

// Loads every partition; the example selects one episode.
export function useStarWarsDataset() {
  const [data, setData] = useState<{
    characters: CharacterRow[];
    interactions: InteractionRow[];
  } | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    Promise.all([
      csv(
        import.meta.env.BASE_URL +
          'datasets/starwars-social-network/starwars_nodes.csv',
        init,
        parseCharacterRow,
      ),
      csv(
        import.meta.env.BASE_URL +
          'datasets/starwars-social-network/starwars_edges.csv',
        init,
        parseInteractionRow,
      ),
    ])
      .then(([characters, interactions]) => {
        if (!controller.signal.aborted) setData({ characters, interactions });
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}
