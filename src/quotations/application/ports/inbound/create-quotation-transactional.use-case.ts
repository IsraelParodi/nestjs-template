import { CreateQuotationUseCase } from './create-quotation.use-case';

/** Same contract as CreateQuotationUseCase, executed inside a transaction. */
export abstract class CreateQuotationTransactionalUseCase extends CreateQuotationUseCase {}
