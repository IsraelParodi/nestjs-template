import { userReference } from '@shared/domain/user-reference';
import { Quotations } from '@quotations/domain/entities/quotation';
import { QuotationsEntity } from '../entities/quotations.entity';

export class QuotationsMapper {
  static toDomain(entity: QuotationsEntity): Quotations {
    const quotation = new Quotations(entity.id);

    quotation.name = entity.name;
    quotation.lastname = entity.lastname;
    quotation.userType = entity.userType;
    quotation.email = entity.email;
    quotation.phone = entity.phone;
    quotation.phoneCode = entity.phoneCode;
    quotation.transportType = entity.transportType;
    quotation.documentType = entity.documentType;
    quotation.documentNumber = entity.documentNumber;
    quotation.shippingType = entity.shippingType;
    quotation.cargoVolume = entity.cargoVolume;
    quotation.containerCode = entity.containerCode;
    quotation.origin = entity.origin;
    quotation.destination = entity.destination;
    quotation.countryId = entity.countryId;
    quotation.industryType = entity.industryType;
    quotation.createdBy = userReference(entity.createdById);
    quotation.updatedBy = userReference(entity.updatedById);
    quotation.createdAt = entity.createdAt;
    quotation.updatedAt = entity.updatedAt;

    return quotation;
  }

  static toPersistence(quotation: Quotations): QuotationsEntity {
    const entity = new QuotationsEntity();

    entity.id = quotation.id;
    entity.name = quotation.name;
    entity.lastname = quotation.lastname;
    entity.userType = quotation.userType;
    entity.email = quotation.email;
    entity.phone = quotation.phone;
    entity.phoneCode = quotation.phoneCode;
    entity.transportType = quotation.transportType;
    entity.documentType = quotation.documentType;
    entity.documentNumber = quotation.documentNumber;
    entity.shippingType = quotation.shippingType;
    entity.cargoVolume = quotation.cargoVolume;
    entity.containerCode = quotation.containerCode;
    entity.origin = quotation.origin;
    entity.destination = quotation.destination;
    entity.countryId = quotation.countryId;
    entity.industryType = quotation.industryType;
    entity.createdById = quotation.createdBy?.id;
    entity.updatedById = quotation.updatedBy?.id;
    entity.createdAt = quotation.createdAt;
    entity.updatedAt = quotation.updatedAt;

    return entity;
  }
}
