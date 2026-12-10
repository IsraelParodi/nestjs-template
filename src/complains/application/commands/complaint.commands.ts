export interface FileComplaintCommand {
  nationalTaxpayerRegistry: string;
  companyName: string;
  documentTypeId: number;
  documentNumber: string;
  complainerName: string;
  complainerAddress: string;
  complainerDistrict: string;
  complainerPhone: string;
  complainerPhoneCode: string;
  complainerEmail: string;
  complainerStateId: number;
  complainerCountryId: number;
  serviceTypeId: number;
  currencyId: number;
  amountComplained: number;
  description: string;
  typeId: number;
  detail: string;
  request: string;
  emailsCopied: string[];
}

/**
 * Raw partial changes. NOTE: kept as a plain patch (catalog ids are stored
 * as-is, without resolving them) to preserve the existing API behaviour.
 */
export interface UpdateComplaintCommand {
  changes: Record<string, unknown>;
  updatedBy: number;
}
