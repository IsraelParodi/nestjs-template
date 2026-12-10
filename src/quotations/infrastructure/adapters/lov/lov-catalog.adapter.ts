import { Injectable } from '@nestjs/common';
import { LovApi } from '@lov/public-api';
import { Catalog } from '@quotations/application/ports/outbound/catalog.port';

/** Adapts the LOV public API to the Quotations module's own port. */
@Injectable()
export class LovCatalogAdapter implements Catalog {
  constructor(private readonly lov: LovApi) {}

  async hasValue(catalog: string, name: string): Promise<boolean> {
    return (await this.lov.findValueByName(catalog, name)) !== null;
  }
}
