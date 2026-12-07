export type LoginRequest = {
  username: string;
  password: string;
};

// The demo accepts values that pass its form validation. There is no auth service.
export async function login(_request: LoginRequest): Promise<true> {
  return true;
}

export type RegisterRequest = LoginRequest & { email: string };

export async function register(_request: RegisterRequest): Promise<true> {
  return true;
}
