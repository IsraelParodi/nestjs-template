import { aUser } from '@test/unit/fixtures/users';

describe('User', () => {
  it('exposes when it was deleted', () => {
    const deletedAt = new Date('2026-03-01T00:00:00Z');
    expect(aUser({ deletedAt }).deletedAt).toBe(deletedAt);
  });

  it('keeps every field but the password when changing it', () => {
    const user = aUser();
    const changed = user.changePassword('other-hash');

    expect(changed.passwordHash).toBe('other-hash');
    expect(changed.email).toBe(user.email);
    expect(changed.updatedAt.getTime()).toBeGreaterThanOrEqual(
      user.updatedAt.getTime(),
    );
  });
});
