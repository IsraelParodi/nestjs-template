import { CreateContactUsCommand } from '@contact-us/application/commands/create-contact-us.command';
import { ContactUsView } from '@contact-us/application/read-models/contact-us-view';

export abstract class CreateContactUsUseCase {
  abstract execute(command: CreateContactUsCommand): Promise<ContactUsView>;
}
