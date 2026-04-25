export type UserRole = 'citizen' | 'authority' | 'admin';

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  role: UserRole;
  joinedAt: string;
  civicScore: number;
  totalReports: number;
  resolvedReports: number;
}

export interface AuthUser {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// What gets persisted in the store
export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}