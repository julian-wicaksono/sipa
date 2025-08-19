export interface User {
  id: number;
  username: string;
  password: string;
  last_login: string;
  role_id?: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  username?: string;
  role?: string;
}