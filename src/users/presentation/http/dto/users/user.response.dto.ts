import { UserView } from '@users/application/read-models/user-view';

type RoleResponse = {
  id: number;
  name: string;
};

type CountryResponse = {
  id: number;
  name: string;
  currency?: string;
  emoji?: string;
  phoneCode?: string;
};

export class UserResponseDto {
  id: number;
  email: string;
  role: RoleResponse;
  name: string;
  lastname: string;
  businessTaxId: string;
  legalName: string;
  country?: CountryResponse;
  phone?: string;
  createdAt?: string;
  updatedAt?: string;

  constructor({ user, country }: UserView) {
    this.id = user.id;
    this.email = user.email.getValue();
    this.role = user.role
      ? { id: user.role.id, name: user.role.name }
      : undefined;
    this.name = user.name;
    this.lastname = user.lastname;
    this.businessTaxId = user.businessTaxId;
    this.legalName = user.legalName;
    this.country = country
      ? {
          id: country.id,
          name: country.name,
          currency: country.currency,
          emoji: country.emoji,
          phoneCode: country.phoneCode,
        }
      : undefined;
    this.phone = user.phone ?? undefined;
    this.createdAt = user.createdAt?.toISOString();
    this.updatedAt = user.updatedAt?.toISOString();
  }
}
