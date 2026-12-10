import { mockOf } from '@test/unit/mock';
import { LocalitiesFacade } from './localities.facade';
import { CountryRepository } from './ports/outbound/country.repository';
import { StateRepository } from './ports/outbound/state.repository';

describe('LocalitiesFacade', () => {
  const countryRepository = mockOf<CountryRepository>();
  const stateRepository = mockOf<StateRepository>();
  const facade = new LocalitiesFacade(countryRepository, stateRepository);

  beforeEach(() => jest.clearAllMocks());

  it('returns null for unknown countries and states', async () => {
    countryRepository.findById.mockResolvedValue(null);
    stateRepository.findByCountryAndStateId.mockResolvedValue(null);

    await expect(facade.findCountryById(999)).resolves.toBeNull();
    await expect(facade.findStateById(170, 999)).resolves.toBeNull();
  });

  it('does not query the database for an empty id list', async () => {
    await expect(facade.findCountriesByIds([])).resolves.toEqual([]);
    await expect(facade.findStatesByIds([])).resolves.toEqual([]);
    expect(countryRepository.findByIds).not.toHaveBeenCalled();
    expect(stateRepository.findByIds).not.toHaveBeenCalled();
  });
});
