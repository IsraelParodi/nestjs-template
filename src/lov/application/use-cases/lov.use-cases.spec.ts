import { mockOf } from '@test/unit/mock';
import { ListOfValues } from '@lov/domain/entities/lov';
import { ListOfValuesDetail } from '@lov/domain/entities/lov-detail';
import {
  LovDetailNotFoundError,
  LovNotFoundError,
} from '@lov/domain/errors/lov.errors';
import { ListOfValuesDetailRepository } from '../ports/outbound/lov-detail.repository';
import { ListOfValuesRepository } from '../ports/outbound/lov.repository';
import { CreateLovDetailService } from './create-lov-detail.service';
import { UpdateLovDetailService } from './update-lov-detail.service';
import { UpdateLovService } from './update-lov.service';

const aLov = () =>
  Object.assign(new ListOfValues(1), {
    key: 'currency',
    description: 'Moneda',
  });
const aDetail = () =>
  Object.assign(new ListOfValuesDetail(7), { name: 'PEN', detail: 'Sol' });

describe('LOV use cases', () => {
  const lovRepository = mockOf<ListOfValuesRepository>();
  const detailRepository = mockOf<ListOfValuesDetailRepository>();

  beforeEach(() => {
    jest.clearAllMocks();
    lovRepository.save.mockImplementation(async (lov) => lov);
    detailRepository.save.mockImplementation(async (detail) => detail);
  });

  describe('UpdateLovService', () => {
    const service = new UpdateLovService(lovRepository);

    it('fails when the LOV does not exist', async () => {
      lovRepository.findById.mockResolvedValue(null);
      const failure = service.execute(9, { updatedBy: 1 });
      await expect(failure).rejects.toBeInstanceOf(LovNotFoundError);
      await expect(failure).rejects.toThrow('LOV with id=9 not found');
    });

    it('only records the editor when nothing else changes', async () => {
      lovRepository.findById.mockResolvedValue(aLov());
      await expect(service.execute(1, { updatedBy: 3 })).resolves.toMatchObject(
        {
          key: 'currency',
          description: 'Moneda',
          updatedBy: { id: 3 },
        },
      );
    });
  });

  describe('CreateLovDetailService', () => {
    it('fails when the parent LOV does not exist', async () => {
      lovRepository.findByKey.mockResolvedValue(null);
      const service = new CreateLovDetailService(
        lovRepository,
        detailRepository,
      );

      await expect(
        service.execute('missing', { name: 'X', detail: 'Y', createdBy: 1 }),
      ).rejects.toThrow('LOV with key=missing not found');
    });
  });

  describe('UpdateLovDetailService', () => {
    const service = new UpdateLovDetailService(detailRepository);

    it('fails when the value does not exist', async () => {
      detailRepository.findById.mockResolvedValue(null);
      await expect(service.execute(9, { updatedBy: 1 })).rejects.toThrow(
        new LovDetailNotFoundError(9).message,
      );
    });

    it('only records the editor when nothing else changes', async () => {
      detailRepository.findById.mockResolvedValue(aDetail());
      await service.execute(7, { updatedBy: 3 });

      expect(detailRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'PEN',
          detail: 'Sol',
          updatedBy: { id: 3 },
        }),
      );
    });
  });
});
