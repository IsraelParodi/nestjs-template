/** The subset of country data the Contact-us module needs. */
export interface CountrySummary {
  id: number;
  name: string;
  currency?: string;
  phoneCode?: string;
  emoji?: string;
}

/** Outbound port (anti-corruption layer) towards the country catalog. */
export abstract class CountryCatalog {
  abstract findById(id: number): Promise<CountrySummary | null>;
  abstract findByIds(ids: number[]): Promise<CountrySummary[]>;
}
