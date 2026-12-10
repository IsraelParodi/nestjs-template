import { aUser } from '@test/unit/fixtures/users';
import { UserResponseDto } from './user.response.dto';

describe('UserResponseDto', () => {
  it('omits role and country when they are missing', () => {
    const dto = new UserResponseDto({
      user: aUser({ role: undefined }),
      country: null,
    });

    expect(dto.role).toBeUndefined();
    expect(dto.country).toBeUndefined();
  });
});
