import { userReference } from '@shared/domain/user-reference';
import { ContactUs } from '@contact-us/domain/entities/contact-us';
import { ContactUsEntity } from '../entities/contact-us.entity';

export class ContactUsMapper {
  static toDomain(entity: ContactUsEntity): ContactUs {
    const contactUs = new ContactUs(entity.id);

    contactUs.name = entity.name;
    contactUs.lastname = entity.lastname;
    contactUs.countryId = entity.countryId;
    contactUs.email = entity.email;
    contactUs.phoneCode = entity.phoneCode;
    contactUs.phone = entity.phone;
    contactUs.message = entity.message;
    contactUs.acceptPrivacyPolicies = entity.acceptPrivacyPolicies;
    contactUs.receiveAdditionalInformation =
      entity.receiveAdditionalInformation;
    contactUs.createdBy = userReference(entity.createdById);
    contactUs.updatedBy = userReference(entity.updatedById);
    contactUs.createdAt = entity.createdAt;
    contactUs.updatedAt = entity.updatedAt;

    return contactUs;
  }

  static toPersistence(contactUs: ContactUs): ContactUsEntity {
    const entity = new ContactUsEntity();

    entity.id = contactUs.id;
    entity.name = contactUs.name;
    entity.lastname = contactUs.lastname;
    entity.countryId = contactUs.countryId;
    entity.email = contactUs.email;
    entity.phone = contactUs.phone;
    entity.phoneCode = contactUs.phoneCode;
    entity.message = contactUs.message;
    entity.acceptPrivacyPolicies = contactUs.acceptPrivacyPolicies;
    entity.receiveAdditionalInformation =
      contactUs.receiveAdditionalInformation;
    entity.createdById = contactUs.createdBy?.id;
    entity.updatedById = contactUs.updatedBy?.id;
    entity.createdAt = contactUs.createdAt;
    entity.updatedAt = contactUs.updatedAt;

    return entity;
  }
}
