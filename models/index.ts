export type Role = 'admin' | 'staff' | 'customer';

export type User = {
  id: string;
  email: string;
  name?: string;
  role: Role;
};

export type AuthCredentials = {
  email: string;
  password: string;
};

export type AuthToken = string;

export type AuthResponse = {
  user: User;
  token: AuthToken;
};

export type RegisterInput = {
  identifier: string; // email hoặc số điện thoại
  password: string;
  name?: string;
};


