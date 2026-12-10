import { LocalitiesApi } from '@localities/public-api';
import { mockOf } from '@test/unit/mock';
import { LocalitiesCountryCatalogAdapter } from './localities-country-catalog.adapter';

describe('LocalitiesCountryCatalogAdapter (users)', () => {
  const localities = mockOf<LocalitiesApi>();
  const adapter = new LocalitiesCountryCatalogAdapter(localities);

  it('returns null for an unknown country', async () => {
    localities.findCountryById.mockResolvedValue(null);
    await expect(adapter.findById(999)).resolves.toBeNull();
  });

  it('maps a country to the summary the module needs', async () => {
    localities.findCountryById.mockResolvedValue({
      id: 170,
      name: 'Peru',
      iso2: 'PE',
      currency: 'PEN',
      emoji: '🇵🇪',
      phoneCode: '51',
    });
    await expect(adapter.findById(170)).resolves.toEqual({
      id: 170,
      name: 'Peru',
      currency: 'PEN',
      emoji: '🇵🇪',
      phoneCode: '51',
    });
  });
});
