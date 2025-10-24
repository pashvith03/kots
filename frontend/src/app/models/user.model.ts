export interface User {
  id?: number;
  email: string;
  password?: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'user';
  apartment_number?: string;
  phone_number?: string;
  created_at?: string;
  updated_at?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  jwt_token: string;
  role: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'user';
  apartment_number?: string;
  phone_number?: string;
}
