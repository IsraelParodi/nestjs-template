import { mockOf } from '@test/unit/mock';
import { aUser } from '@test/unit/fixtures/users';
import { CountryCatalog } from '../ports/outbound/country-catalog.port';
import { UserViewAssembler } from './user-view.assembler';

describe('UserViewAssembler', () => {
  const countryCatalog = mockOf<CountryCatalog>();
  const assembler = new UserViewAssembler(countryCatalog);

  it('does not look up a country when the user has none', async () => {
    const user = aUser({ countryId: undefined });
    await expect(assembler.toView(user)).resolves.toEqual({
      user,
      country: null,
    });
    expect(countryCatalog.findById).not.toHaveBeenCalled();
  });

  it('resolves the country of a single user', async () => {
    const country = { id: 170, name: 'Peru' };
    countryCatalog.findById.mockResolvedValue(country);
    const user = aUser();
    await expect(assembler.toView(user)).resolves.toEqual({ user, country });
  });

  it('batches lookups and returns null for unknown countries', async () => {
    countryCatalog.findByIds.mockResolvedValue([{ id: 170, name: 'Peru' }]);
    const peruvian = aUser();
    const unknown = aUser({ id: 2, countryId: 999 });

    const views = await assembler.toViews([peruvian, unknown]);

    expect(countryCatalog.findByIds).toHaveBeenCalledWith([170, 999]);
    expect(views.map((v) => v.country)).toEqual([
      { id: 170, name: 'Peru' },
      null,
    ]);
  });
});
