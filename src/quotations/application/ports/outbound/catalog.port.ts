/** Outbound port (anti-corruption layer) towards the List-of-Values catalog. */
export abstract class Catalog {
  abstract hasValue(catalog: string, name: string): Promise<boolean>;
}
