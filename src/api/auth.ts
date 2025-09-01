import axios from 'axios';
import type { LoginFormData, RegisterFormData, User } from '../types';

interface AuthResponse {
  message: string;
  user: User;
}

export async function loginAPI(loginData: LoginFormData): Promise<AuthResponse> {
  const response = await axios.post<AuthResponse>('/api/login', loginData);
  return response.data;
}

export async function registerAPI(registerData: RegisterFormData): Promise<AuthResponse> {
  const response = await axios.post<AuthResponse>('/api/register', registerData);
  return response.data;
}
