import { IntegrationEvent } from '@shared/application/events';

export interface ComplaintFiledPayload {
  complaintId: number;
  code: string;
  nationalTaxpayerRegistry: string;
  companyName: string;
  documentNumber: string;
  complainerName: string;
  complainerAddress: string;
  complainerStateName?: string;
  complainerCountryName?: string;
  complainerPhone: string;
  complainerEmail: string;
  serviceType: string;
  amountComplained: number;
  description: string;
  type: string;
  detail: string;
  request: string;
}

export class ComplaintFiledEvent extends IntegrationEvent {
  constructor(readonly complaint: ComplaintFiledPayload) {
    super();
  }
}
