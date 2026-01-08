// Authentication Types
export type UserType = 'user' | 'mentor' | 'admin';

export interface User {
  id: string;
  username: string;
  email: string;
  userType: UserType;
  firstName?: string;
  lastName?: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
  userType: UserType;
}

export interface AuthContextType {
  user: User | null;
  login: (credentials: LoginCredentials, userType: UserType) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}
