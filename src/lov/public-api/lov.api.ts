export interface LovValueDto {
  id: number;
  name: string;
  detail: string;
}

/**
 * Public contract of the List-of-Values module. Other modules depend on this
 * abstraction (injected by its class token), never on lov internals.
 */
export abstract class LovApi {
  abstract findValueById(
    key: string,
    valueId: number,
  ): Promise<LovValueDto | null>;
  abstract findValueByName(
    key: string,
    name: string,
  ): Promise<LovValueDto | null>;
}
