/**
 * Reference to a user owned by the Users module. Other modules keep only the
 * identity (for audit fields such as createdBy/updatedBy), never the aggregate.
 */
export interface UserReference {
  id: number;
}

export const userReference = (
  id: number | null | undefined,
): UserReference | undefined => (id ? { id } : undefined);
