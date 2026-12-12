export interface CensusSelection {
  country: string;
  year: number;
}

export const census: CensusSelection = {
  country: 'Åland Islands',
  year: 2020,
};
export const totalLanguage = 'Total';
export const residualLanguage = 'Other';
export const totalArea = 'Total';
export const bothSexes = 'Both Sexes';

export const languageLabel = (name: string) =>
  name === residualLanguage ? 'Other (residual category)' : name;
