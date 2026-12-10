export interface QuotationData {
  name: string;
  lastname: string;
  userType: string;
  countryId: number;
  documentType: string;
  documentNumber: string;
  phoneCode: string;
  phone: string;
  email: string;
  transportType: string;
  shippingType?: string;
  cargoVolume?: number;
  containerCode?: string;
  industryType: string;
  origin: string;
  destination: string;
}

export interface CreateQuotationCommand extends QuotationData {
  /** Authenticated user, if any (the endpoint is public). */
  createdBy?: number;
}

export interface UpdateQuotationCommand extends Partial<QuotationData> {
  updatedBy: number;
}

export interface ListQuotationsQuery {
  page: number;
  limit: number;
  name?: string;
  lastname?: string;
}
