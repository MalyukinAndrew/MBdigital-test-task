import axios from 'axios';
import type { LoginFormData, RegisterFormData } from '../types';

export async function loginAPI(loginData: LoginFormData): Promise<> {
  const response = await axios.post<string>('/api/login', loginData);
  return response.data;
}

export async function registerAPI(registerData: RegisterFormData): Promise<> {
  const response = await axios.post<string>('/api/register', registerData);
  return response.data;
}
