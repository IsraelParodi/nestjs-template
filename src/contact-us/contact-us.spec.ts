import { EventBus } from '@shared/application/events';
import { LocalitiesApi } from '@localities/public-api';
import { mockOf } from '@test/unit/mock';
import { CreateContactUsCommand } from './application/commands/create-contact-us.command';
import { ContactUsRepository } from './application/ports/outbound/contact-us.repository';
import { CountryCatalog } from './application/ports/outbound/country-catalog.port';
import { ContactUsViewAssembler } from './application/read-models/contact-us-view.assembler';
import { CreateContactUsService } from './application/use-cases/create-contact-us.service';
import { ContactUs } from './domain/entities/contact-us';
import { ContactUsCountryNotFoundError } from './domain/errors/contact-us.errors';
import { LocalitiesCountryCatalogAdapter } from './infrastructure/adapters/localities/localities-country-catalog.adapter';
import { toContactUsResponse } from './presentation/http/dto/contact-us.response';

describe('Contact-us', () => {
  const countryCatalog = mockOf<CountryCatalog>();

  it('rejects a request for an unknown country', async () => {
    countryCatalog.findById.mockResolvedValue(null);
    const service = new CreateContactUsService(
      mockOf<ContactUsRepository>(),
      countryCatalog,
      mockOf<EventBus>(),
    );

    await expect(
      service.execute({ countryId: 999 } as CreateContactUsCommand),
    ).rejects.toThrow(new ContactUsCountryNotFoundError(999).message);
  });

  it('leaves an unknown country empty in views and responses', async () => {
    countryCatalog.findByIds.mockResolvedValue([]);
    const contactUs = Object.assign(new ContactUs(1), { countryId: 999 });

    const view = await new ContactUsViewAssembler(countryCatalog).toView(
      contactUs,
    );

    expect(view.country).toBeNull();
    expect(toContactUsResponse(view).country).toBeUndefined();
  });

  it('adapter returns null for an unknown country', async () => {
    const localities = mockOf<LocalitiesApi>();
    localities.findCountryById.mockResolvedValue(null);
    await expect(
      new LocalitiesCountryCatalogAdapter(localities).findById(999),
    ).resolves.toBeNull();
  });
});
