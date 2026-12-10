import { ContactUsView } from '@contact-us/application/read-models/contact-us-view';

export const toContactUsResponse = ({ contactUs, country }: ContactUsView) => ({
  id: contactUs.id,
  name: contactUs.name,
  lastname: contactUs.lastname,
  country: country ?? undefined,
  phoneCode: contactUs.phoneCode,
  phone: contactUs.phone,
  email: contactUs.email,
  message: contactUs.message,
  acceptPrivacyPolicies: contactUs.acceptPrivacyPolicies,
  receiveAdditionalInformation: contactUs.receiveAdditionalInformation,
  createdBy: contactUs.createdBy,
  updatedBy: contactUs.updatedBy,
  createdAt: contactUs.createdAt,
  updatedAt: contactUs.updatedAt,
});
