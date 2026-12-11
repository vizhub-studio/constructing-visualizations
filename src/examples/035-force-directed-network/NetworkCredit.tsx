import { episodeLabel } from './starWarsNetwork';

const doi = 'https://doi.org/10.5281/zenodo.1411479';
const license = 'https://creativecommons.org/licenses/by/3.0/';

export function NetworkCredit() {
  return (
    <footer className="credit px-2 pb-1 text-xs">
      Data: Evelina Gabasova, <em>Star Wars social network</em>{' '}
      (2016), v1.0.1,{' '}
      <a href={doi}>DOI 10.5281/zenodo.1411479</a>,{' '}
      <a href={license}>CC BY 3.0</a>; adapted from JSON to CSV and
      filtered to{' '}
      {episodeLabel} by Constructing Visualizations.
    </footer>
  );
}
