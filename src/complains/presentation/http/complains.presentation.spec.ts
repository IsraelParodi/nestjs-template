import { mockOf } from '@test/unit/mock';
import { UpdateComplainUseCase } from '@complains/application/ports/inbound/update-complain.use-case';
import { Complains } from '@complains/domain/entities/complains';
import { ComplainsController } from './complains.controller';
import { toComplaintResponse } from './dto/complaint.response';

describe('Complains presentation', () => {
  it('maps a new country and state to their reference ids on update', async () => {
    const updateUseCase = mockOf<UpdateComplainUseCase>();
    updateUseCase.execute.mockResolvedValue({
      complaint: new Complains(1),
      country: null,
      state: null,
    });
    const controller = new ComplainsController(
      undefined,
      undefined,
      undefined,
      updateUseCase,
      undefined,
    );

    await controller.update(
      1,
      { complainerCountry: 140, complainerState: 10, detail: 'x' },
      3,
    );

    expect(updateUseCase.execute).toHaveBeenCalledWith(1, {
      changes: { detail: 'x', complainerCountryId: 140, complainerStateId: 10 },
      updatedBy: 3,
    });
  });

  it('omits unknown locations from the response', () => {
    const response = toComplaintResponse({
      complaint: new Complains(1),
      country: null,
      state: null,
    });
    expect(response.complainerCountry).toBeUndefined();
    expect(response.complainerState).toBeUndefined();
  });
});
