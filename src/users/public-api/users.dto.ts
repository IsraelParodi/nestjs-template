/** Identity of a user as exposed to other modules (never includes secrets). */
export interface UserAccountDto {
  id: number;
  email: string;
  role: {
    id: number;
    name: string;
    description?: string;
    permissions?: { id: number; name: string }[];
  };
}

export interface RegisterUserDto {
  email: string;
  password: string;
  roleId: number;
  name: string;
  lastname: string;
  businessTaxId: string;
  legalName: string;
  countryId?: number;
}
