import { EventBus } from '@shared/application/events';
import { UnitOfWork } from '@shared/application/ports';
import { mockOf } from '@test/unit/mock';
import { Complains } from '@complains/domain/entities/complains';
import {
  ComplainerCountryNotFoundError,
  ComplainerStateNotFoundError,
  ComplaintNotFoundError,
} from '@complains/domain/errors/complains.errors';
import { FileComplaintCommand } from './commands/complaint.commands';
import { Catalog } from './ports/outbound/catalog.port';
import { ComplainsRepository } from './ports/outbound/complains.repository';
import { Locations } from './ports/outbound/locations.port';
import { ComplaintViewAssembler } from './read-models/complaint-view.assembler';
import { CreateComplainService } from './use-cases/create-complain.service';
import { UpdateComplainService } from './use-cases/update-complain.service';

const peru = { id: 170, name: 'Peru' };
const lima = { id: 1385, name: 'Lima', countryId: 170, countryCode: 'PE' };

describe('Complains application', () => {
  const repository = mockOf<ComplainsRepository>();
  const locations = mockOf<Locations>();
  const catalog = mockOf<Catalog>();

  beforeEach(() => {
    jest.clearAllMocks();
    locations.findCountry.mockResolvedValue(peru);
    locations.findState.mockResolvedValue(lima);
    catalog.findValueById.mockResolvedValue({
      id: 1,
      name: 'DNI',
      detail: 'DNI',
    });
  });

  describe('CreateComplainService', () => {
    const service = new CreateComplainService(
      repository,
      catalog,
      locations,
      mockOf<ComplaintViewAssembler>(),
      mockOf<UnitOfWork>(),
      mockOf<EventBus>(),
    );
    const command = {
      complainerCountryId: 170,
      complainerStateId: 1385,
      documentNumber: '12345678',
    } as FileComplaintCommand;

    it('fails when the complainer country does not exist', async () => {
      locations.findCountry.mockResolvedValue(null);
      await expect(service.execute(command)).rejects.toThrow(
        new ComplainerCountryNotFoundError(170).message,
      );
    });

    it('fails when the complainer state does not exist', async () => {
      locations.findState.mockResolvedValue(null);
      await expect(service.execute(command)).rejects.toThrow(
        new ComplainerStateNotFoundError(1385).message,
      );
    });
  });

  describe('UpdateComplainService', () => {
    it('fails when the complaint does not exist', async () => {
      repository.findById.mockResolvedValue(null);
      const service = new UpdateComplainService(
        repository,
        mockOf<ComplaintViewAssembler>(),
      );

      await expect(
        service.execute(9, { changes: {}, updatedBy: 1 }),
      ).rejects.toThrow(new ComplaintNotFoundError(9).message);
    });
  });

  describe('ComplaintViewAssembler', () => {
    it('leaves unknown locations empty', async () => {
      locations.findCountries.mockResolvedValue([]);
      locations.findStates.mockResolvedValue([]);
      const complaint = Object.assign(new Complains(1), {
        complainerCountryId: 999,
        complainerStateId: 999,
      });

      await expect(
        new ComplaintViewAssembler(locations).toView(complaint),
      ).resolves.toEqual({ complaint, country: null, state: null });
    });
  });
});
