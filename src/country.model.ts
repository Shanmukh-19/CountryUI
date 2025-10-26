export interface Country {
  id: number;
  countryName: string;
  countryPopulation: number;
  region: string;
  capital: string;
  topLevelDomains?: string[];
  currencies?: string[];
  languages?: string[];
  flag: string;
}