import { Injectable } from '@nestjs/common';
import { LovApi } from '@lov/public-api';
import {
  Catalog,
  CatalogValue,
} from '@complains/application/ports/outbound/catalog.port';

/** Adapts the LOV public API to the Complains module's own port. */
@Injectable()
export class LovCatalogAdapter implements Catalog {
  constructor(private readonly lov: LovApi) {}

  findValueById(
    catalog: string,
    valueId: number,
  ): Promise<CatalogValue | null> {
    return this.lov.findValueById(catalog, valueId);
  }
}
