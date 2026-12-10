import { Injectable } from '@nestjs/common';
import { State } from '@localities/domain/entities/state';
import { StateNotFoundError } from '@localities/domain/errors/state-not-found.error';
import { GetStateUseCase } from '../ports/inbound/get-state.use-case';
import { StateRepository } from '../ports/outbound/state.repository';

@Injectable()
export class GetStateService implements GetStateUseCase {
  constructor(private readonly stateRepository: StateRepository) {}

  async execute(countryId: number, stateId: number): Promise<State> {
    const state = await this.stateRepository.findByCountryAndStateId(
      countryId,
      stateId,
    );

    if (!state) throw new StateNotFoundError(stateId);

    return state;
  }
}
