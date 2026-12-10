import { Repository } from 'typeorm';
import { mockOf } from '@test/unit/mock';
import { aUser } from '@test/unit/fixtures/users';
import { UserAlreadyExistsError } from '@users/domain/errors/user-already-exists.error';
import { UserEntity } from '../entities/user.entity';
import { TypeOrmUserRepository } from './typeorm-user.repository';

describe('TypeOrmUserRepository.save', () => {
  const typeorm = mockOf<Repository<UserEntity>>();
  const repository = new TypeOrmUserRepository(typeorm);

  it('translates a unique violation into UserAlreadyExistsError', async () => {
    typeorm.save.mockRejectedValue({ code: '23505' });
    await expect(repository.save(aUser())).rejects.toBeInstanceOf(
      UserAlreadyExistsError,
    );
  });

  it('rethrows any other database error', async () => {
    const failure = new Error('connection lost');
    typeorm.save.mockRejectedValue(failure);
    await expect(repository.save(aUser())).rejects.toBe(failure);
  });
});
