/** Outbound port (anti-corruption layer) towards the Users module. */
export abstract class UserDirectory {
  abstract exists(userId: number): Promise<boolean>;
}
