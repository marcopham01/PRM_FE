import * as SecureStore from 'expo-secure-store';
import type { AuthCredentials, AuthResponse, RegisterInput } from '../models';

export class AuthService {
  static async login(credentials: AuthCredentials): Promise<AuthResponse> {
    // TODO: Replace with real API call when backend ready
    // const response = await api.post<AuthResponse>('/auth/login', credentials);
    // const data = response.data;
    const storedName = (await SecureStore.getItemAsync('profile-name')) || undefined;
    const storedEmail = (await SecureStore.getItemAsync('profile-email')) || undefined;
    const data: AuthResponse = {
      user: {
        id: '1',
        email: storedEmail || credentials.email,
        role: 'customer',
        name: storedName || 'User',
      },
      token: 'demo-token',
    };

    await SecureStore.setItemAsync('auth-token', data.token);
    return data;
  }

  static async logout(): Promise<void> {
    await SecureStore.deleteItemAsync('auth-token');
  }

  static async register(input: RegisterInput): Promise<AuthResponse> {
    // TODO: Replace with real API call when backend ready
    const emailLike = input.identifier.includes('@') ? input.identifier : `${input.identifier}@phone.local`;
    const data: AuthResponse = {
      user: {
        id: '2',
        email: emailLike,
        role: 'customer',
        name: input.name || 'New User',
      },
      token: 'demo-token-registered',
    };
    await SecureStore.setItemAsync('auth-token', data.token);
    // Lưu thông tin hồ sơ để lần đăng nhập sau hiển thị đúng
    await SecureStore.setItemAsync('profile-name', data.user.name || '');
    await SecureStore.setItemAsync('profile-email', data.user.email || '');
    return data;
  }
}


