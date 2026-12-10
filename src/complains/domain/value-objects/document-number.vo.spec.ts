import { ValidationError } from '@shared/domain/errors';
import { assertValidDocumentNumber } from './document-number.vo';

describe('assertValidDocumentNumber', () => {
  it('accepts a number matching its document type', () => {
    expect(() => assertValidDocumentNumber('RUC', '20123456789')).not.toThrow();
  });

  it('rejects an unsupported document type', () => {
    expect(() => assertValidDocumentNumber('PASSPORT', '123')).toThrow(
      new ValidationError('Unsupported documentType "PASSPORT".'),
    );
  });
});
