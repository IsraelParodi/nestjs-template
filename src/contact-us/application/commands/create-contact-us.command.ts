export interface CreateContactUsCommand {
  name: string;
  lastname: string;
  countryId: number;
  phoneCode: string;
  phone: string;
  email: string;
  message: string;
  acceptPrivacyPolicies: boolean;
  receiveAdditionalInformation?: boolean;
}
