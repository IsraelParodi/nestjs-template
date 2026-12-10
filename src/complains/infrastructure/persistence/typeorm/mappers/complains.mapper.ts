import { userReference } from '@shared/domain/user-reference';
import { Complains } from '@complains/domain/entities/complains';
import { ComplainsEntity } from '../entities/complains.entity';

export class ComplainsMapper {
  static toDomain(entity: ComplainsEntity): Complains {
    const complaint = new Complains(entity.id);

    complaint.code = entity.code;
    complaint.status = entity.status;
    complaint.nationalTaxpayerRegistry = entity.nationalTaxpayerRegistry;
    complaint.companyName = entity.companyName;
    complaint.documentType = entity.documentType;
    complaint.documentNumber = entity.documentNumber;
    complaint.complainerName = entity.complainerName;
    complaint.complainerAddress = entity.complainerAddress;
    complaint.complainerDistrict = entity.complainerDistrict;
    complaint.complainerPhone = entity.complainerPhone;
    complaint.complainerPhoneCode = entity.complainerPhoneCode;
    complaint.complainerEmail = entity.complainerEmail;
    complaint.complainerStateId = entity.complainerStateId;
    complaint.complainerCountryId = entity.complainerCountryId;
    complaint.serviceType = entity.serviceType;
    complaint.currency = entity.currency;
    complaint.amountComplained = entity.amountComplained;
    complaint.description = entity.description;
    complaint.type = entity.type;
    complaint.detail = entity.detail;
    complaint.request = entity.request;
    complaint.emailsCopied = entity.emailsCopied;
    complaint.updatedBy = userReference(entity.updatedById);
    complaint.createdAt = entity.createdAt;
    complaint.updatedAt = entity.updatedAt;

    return complaint;
  }

  static toPersistence(complaint: Complains): ComplainsEntity {
    const entity = new ComplainsEntity();

    entity.id = complaint.id;
    entity.code = complaint.code;
    entity.status = complaint.status;
    entity.nationalTaxpayerRegistry = complaint.nationalTaxpayerRegistry;
    entity.companyName = complaint.companyName;
    entity.documentType = complaint.documentType;
    entity.documentNumber = complaint.documentNumber;
    entity.complainerName = complaint.complainerName;
    entity.complainerAddress = complaint.complainerAddress;
    entity.complainerDistrict = complaint.complainerDistrict;
    entity.complainerPhone = complaint.complainerPhone;
    entity.complainerPhoneCode = complaint.complainerPhoneCode;
    entity.complainerEmail = complaint.complainerEmail;
    entity.complainerStateId = complaint.complainerStateId;
    entity.complainerCountryId = complaint.complainerCountryId;
    entity.serviceType = complaint.serviceType;
    entity.currency = complaint.currency;
    entity.amountComplained = complaint.amountComplained;
    entity.description = complaint.description;
    entity.type = complaint.type;
    entity.detail = complaint.detail;
    entity.request = complaint.request;
    entity.emailsCopied = complaint.emailsCopied;
    entity.updatedById = complaint.updatedBy?.id;
    entity.createdAt = complaint.createdAt;
    entity.updatedAt = complaint.updatedAt;

    return entity;
  }
}
