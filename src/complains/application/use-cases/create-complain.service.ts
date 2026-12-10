import { Injectable } from '@nestjs/common';
import { EventBus } from '@shared/application/events';
import { UnitOfWork } from '@shared/application/ports';
import { Complains } from '@complains/domain/entities/complains';
import {
  ComplainerCountryNotFoundError,
  ComplainerStateNotFoundError,
  UnknownCatalogValueError,
} from '@complains/domain/errors/complains.errors';
import { assertValidDocumentNumber } from '@complains/domain/value-objects/document-number.vo';
import { ComplaintFiledEvent } from '@complains/public-api/events/complaint-filed.event';
import { FileComplaintCommand } from '../commands/complaint.commands';
import { CreateComplainUseCase } from '../ports/inbound/create-complain.use-case';
import { Catalog, CatalogValue } from '../ports/outbound/catalog.port';
import { ComplainsRepository } from '../ports/outbound/complains.repository';
import { Locations } from '../ports/outbound/locations.port';
import { ComplaintView } from '../read-models/complaint-view';
import { ComplaintViewAssembler } from '../read-models/complaint-view.assembler';

@Injectable()
export class CreateComplainService implements CreateComplainUseCase {
  constructor(
    private readonly complainsRepository: ComplainsRepository,
    private readonly catalog: Catalog,
    private readonly locations: Locations,
    private readonly assembler: ComplaintViewAssembler,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: FileComplaintCommand): Promise<ComplaintView> {
    const [country, state, documentType, serviceType, currency, type] =
      await Promise.all([
        this.locations.findCountry(command.complainerCountryId),
        this.locations.findState(
          command.complainerCountryId,
          command.complainerStateId,
        ),
        this.catalogValue('document_type', command.documentTypeId),
        this.catalogValue('service_type', command.serviceTypeId),
        this.catalogValue('currency', command.currencyId),
        this.catalogValue('complaint_type', command.typeId),
      ]);

    if (!country) {
      throw new ComplainerCountryNotFoundError(command.complainerCountryId);
    }
    if (!state)
      throw new ComplainerStateNotFoundError(command.complainerStateId);

    assertValidDocumentNumber(documentType.name, command.documentNumber);

    const complaint = new Complains();
    complaint.nationalTaxpayerRegistry = command.nationalTaxpayerRegistry;
    complaint.companyName = command.companyName;
    complaint.documentType = documentType.name;
    complaint.documentNumber = command.documentNumber;
    complaint.complainerName = command.complainerName;
    complaint.complainerAddress = command.complainerAddress;
    complaint.complainerDistrict = command.complainerDistrict;
    complaint.complainerPhone = command.complainerPhone;
    complaint.complainerPhoneCode = command.complainerPhoneCode;
    complaint.complainerEmail = command.complainerEmail;
    complaint.complainerCountryId = command.complainerCountryId;
    complaint.complainerStateId = command.complainerStateId;
    complaint.serviceType = serviceType.name;
    complaint.currency = currency.name;
    complaint.amountComplained = command.amountComplained;
    complaint.description = command.description;
    complaint.type = type.detail;
    complaint.detail = command.detail;
    complaint.request = command.request;
    complaint.emailsCopied = command.emailsCopied;

    // The code derives from the generated id: both writes must succeed together.
    const filed = await this.unitOfWork.runInTransaction(async () => {
      const saved = await this.complainsRepository.save(complaint);
      saved.assignCode();
      return this.complainsRepository.save(saved);
    });

    await this.eventBus.publish(
      new ComplaintFiledEvent({
        complaintId: filed.id,
        code: filed.code,
        nationalTaxpayerRegistry: filed.nationalTaxpayerRegistry,
        companyName: filed.companyName,
        documentNumber: filed.documentNumber,
        complainerName: filed.complainerName,
        complainerAddress: filed.complainerAddress,
        complainerStateName: state.name,
        complainerCountryName: country.name,
        complainerPhone: filed.complainerPhone,
        complainerEmail: filed.complainerEmail,
        serviceType: filed.serviceType,
        amountComplained: filed.amountComplained,
        description: filed.description,
        type: filed.type,
        detail: filed.detail,
        request: filed.request,
      }),
    );

    const reloaded = await this.complainsRepository.findById(filed.id);
    return { complaint: reloaded, country, state };
  }

  private async catalogValue(
    catalog: string,
    valueId: number,
  ): Promise<CatalogValue> {
    const value = await this.catalog.findValueById(catalog, valueId);
    if (!value) throw new UnknownCatalogValueError(catalog, valueId);
    return value;
  }
}
