export interface CatalogValue {
  id: number;
  name: string;
  detail: string;
}

/** Outbound port (anti-corruption layer) towards the List-of-Values catalog. */
export abstract class Catalog {
  abstract findValueById(
    catalog: string,
    valueId: number,
  ): Promise<CatalogValue | null>;
}
