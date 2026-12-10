import { ValidationError } from '@shared/domain/errors';

const RULES: Record<string, { pattern: RegExp; length: number }> = {
  DNI: { pattern: /^\d{8}$/, length: 8 },
  RUC: { pattern: /^(10|20)\d{9}$/, length: 11 },
  CE: { pattern: /^\d{20}$/, length: 20 },
};

/** Business rule: the document number format depends on its document type. */
export function assertValidDocumentNumber(
  documentType: string,
  documentNumber: string,
): void {
  const rule = RULES[documentType];
  if (!rule) {
    throw new ValidationError(`Unsupported documentType "${documentType}".`);
  }
  if (!rule.pattern.test(documentNumber)) {
    throw new ValidationError(
      `documentNumber must contain only numbers and have ${rule.length} digits for documentType "${documentType}".`,
    );
  }
}
