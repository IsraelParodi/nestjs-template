import { ContactUsView } from '@contact-us/application/read-models/contact-us-view';

export abstract class GetContactUsUseCase {
  abstract execute(id: number): Promise<ContactUsView>;
}
