/** The subset of country data the Users module needs. */
export interface CountrySummary {
  id: number;
  name: string;
  currency?: string;
  emoji?: string;
  phoneCode?: string;
}

/**
 * Outbound port (anti-corruption layer) towards the country catalog.
 * Implemented in infrastructure on top of the Localities public API.
 */
export abstract class CountryCatalog {
  abstract findById(id: number): Promise<CountrySummary | null>;
  abstract findByIds(ids: number[]): Promise<CountrySummary[]>;
}
