/**
 * Creates a test double for any port/abstract class: every method accessed is
 * lazily turned into a `jest.fn()`. Pass overrides for plain properties.
 *
 *   const repo = mockOf<UserRepository>();
 *   repo.findById.mockResolvedValue(null);
 */
export function mockOf<T extends object>(
  overrides: Partial<Record<keyof T, unknown>> = {},
): jest.Mocked<T> {
  const target: Record<PropertyKey, unknown> = { ...overrides };
  return new Proxy(target, {
    get(obj, prop) {
      // Keep the double from looking like a Promise/thenable or a matcher.
      if (
        typeof prop === 'symbol' ||
        prop === 'then' ||
        prop === 'asymmetricMatch'
      ) {
        return obj[prop as string];
      }
      if (!(prop in obj)) obj[prop] = jest.fn();
      return obj[prop];
    },
  }) as unknown as jest.Mocked<T>;
}
