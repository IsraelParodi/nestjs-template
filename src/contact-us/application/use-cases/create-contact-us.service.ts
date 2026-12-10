import { Injectable } from '@nestjs/common';
import { EventBus } from '@shared/application/events';
import { ContactUs } from '@contact-us/domain/entities/contact-us';
import { ContactUsCountryNotFoundError } from '@contact-us/domain/errors/contact-us.errors';
import { ContactRequestSubmittedEvent } from '@contact-us/public-api/events/contact-request-submitted.event';
import { CreateContactUsCommand } from '../commands/create-contact-us.command';
import { CreateContactUsUseCase } from '../ports/inbound/create-contact-us.use-case';
import { ContactUsRepository } from '../ports/outbound/contact-us.repository';
import { CountryCatalog } from '../ports/outbound/country-catalog.port';
import { ContactUsView } from '../read-models/contact-us-view';

@Injectable()
export class CreateContactUsService implements CreateContactUsUseCase {
  constructor(
    private readonly contactUsRepository: ContactUsRepository,
    private readonly countryCatalog: CountryCatalog,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateContactUsCommand): Promise<ContactUsView> {
    const country = await this.countryCatalog.findById(command.countryId);
    if (!country) throw new ContactUsCountryNotFoundError(command.countryId);

    const contactUs = new ContactUs();
    contactUs.name = command.name;
    contactUs.lastname = command.lastname;
    contactUs.countryId = command.countryId;
    contactUs.phoneCode = command.phoneCode;
    contactUs.phone = command.phone;
    contactUs.email = command.email;
    contactUs.message = command.message;
    contactUs.acceptPrivacyPolicies = command.acceptPrivacyPolicies;
    contactUs.receiveAdditionalInformation =
      command.receiveAdditionalInformation;

    const saved = await this.contactUsRepository.save(contactUs);

    await this.eventBus.publish(
      new ContactRequestSubmittedEvent(
        saved.id,
        saved.email,
        saved.name,
        saved.lastname,
        country.name,
        saved.phone,
        saved.message,
      ),
    );

    return { contactUs: saved, country };
  }
}
