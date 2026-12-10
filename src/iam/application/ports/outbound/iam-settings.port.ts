export abstract class IamSettings {
  /** Front-end page that receives the reset token as a query parameter. */
  abstract readonly passwordResetUrl: string;
  /** Return the reset token in the API response (non-production only). */
  abstract readonly exposeResetToken: boolean;
  /** Role assigned to self-registered users. */
  abstract readonly signUpRoleId: number;
}
