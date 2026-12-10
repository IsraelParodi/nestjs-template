/** Claims of the access token, attached to the request by the auth guard. */
export interface AuthenticatedUser {
  sub: number;
  email: string;
  role: {
    id: number;
    name: string;
    permissions?: { id: number; name: string }[];
  };
}

export const REQUEST_USER_KEY = 'user';
