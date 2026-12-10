export interface Account {
  id: number;
  email: string;
  role: {
    id: number;
    name: string;
    description?: string;
    permissions?: { id: number; name: string }[];
  };
}

export interface RegisterAccount {
  email: string;
  password: string;
  roleId: number;
  name: string;
  lastname: string;
  businessTaxId: string;
  legalName: string;
  countryId?: number;
}

/**
 * Outbound port (anti-corruption layer) towards the user directory.
 * Implemented in infrastructure on top of the Users public API.
 */
export abstract class UserAccounts {
  abstract findById(id: number): Promise<Account | null>;
  abstract findByEmail(email: string): Promise<Account | null>;
  abstract verifyCredentials(
    email: string,
    password: string,
  ): Promise<Account | null>;
  abstract register(account: RegisterAccount): Promise<{ id: number }>;
  abstract changePassword(
    accountId: number,
    newPassword: string,
  ): Promise<void>;
}
