import { LocalitiesApi } from '@localities/public-api';
import { mockOf } from '@test/unit/mock';
import { Catalog } from './application/ports/outbound/catalog.port';
import { CountryCatalog } from './application/ports/outbound/country-catalog.port';
import { QuotationsRepository } from './application/ports/outbound/quotations.repository';
import { QuotationViewAssembler } from './application/read-models/quotation-view.assembler';
import { QuotationReferencesValidator } from './application/services/quotation-references.validator';
import { UpdateQuotationsService } from './application/use-cases/update-quotation.service';
import { MARITIME_TRANSPORT, Quotations } from './domain/entities/quotation';
import {
  QuotationCountryNotFoundError,
  QuotationNotFoundError,
} from './domain/errors/quotations.errors';
import { LocalitiesCountryCatalogAdapter } from './infrastructure/adapters/localities/localities-country-catalog.adapter';
import { toQuotationResponse } from './presentation/http/dto/quotation.response';

describe('Quotations', () => {
  const catalog = mockOf<Catalog>();
  const countryCatalog = mockOf<CountryCatalog>();
  const validator = new QuotationReferencesValidator(catalog, countryCatalog);

  beforeEach(() => {
    jest.clearAllMocks();
    catalog.hasValue.mockResolvedValue(true);
  });

  describe('QuotationReferencesValidator', () => {
    it('skips the country check when no country is given', async () => {
      await expect(
        validator.validate({ userType: 'Persona Natural' }),
      ).resolves.toBeNull();
      expect(countryCatalog.findById).not.toHaveBeenCalled();
    });

    it('rejects an unknown country', async () => {
      countryCatalog.findById.mockResolvedValue(null);
      await expect(validator.validate({ countryId: 999 })).rejects.toThrow(
        new QuotationCountryNotFoundError(999).message,
      );
    });
  });

  describe('UpdateQuotationsService', () => {
    it('fails when the quotation does not exist', async () => {
      const repository = mockOf<QuotationsRepository>();
      repository.findById.mockResolvedValue(null);
      const service = new UpdateQuotationsService(
        repository,
        validator,
        mockOf<QuotationViewAssembler>(),
      );

      await expect(service.execute(9, { updatedBy: 1 })).rejects.toThrow(
        new QuotationNotFoundError(9).message,
      );
    });
  });

  describe('Quotation transport rules', () => {
    it('keeps the shipping type for maritime transport', () => {
      const quotation = Object.assign(new Quotations(1), {
        transportType: MARITIME_TRANSPORT,
        shippingType: 'FCL',
      });
      quotation.enforceTransportRules();
      expect(quotation.shippingType).toBe('FCL');
    });

    it('drops the shipping type for any other transport', () => {
      const quotation = Object.assign(new Quotations(1), {
        transportType: 'Transporte aéreo',
        shippingType: 'FCL',
      });
      quotation.enforceTransportRules();
      expect(quotation.shippingType).toBeNull();
    });
  });

  it('leaves an unknown country empty in views and responses', async () => {
    countryCatalog.findByIds.mockResolvedValue([]);
    const quotation = Object.assign(new Quotations(1), { countryId: 999 });

    const view = await new QuotationViewAssembler(countryCatalog).toView(
      quotation,
    );

    expect(view.country).toBeNull();
    expect(toQuotationResponse(view).country).toBeUndefined();
  });

  it('adapter returns null for an unknown country', async () => {
    const localities = mockOf<LocalitiesApi>();
    localities.findCountryById.mockResolvedValue(null);
    await expect(
      new LocalitiesCountryCatalogAdapter(localities).findById(999),
    ).resolves.toBeNull();
  });
});
