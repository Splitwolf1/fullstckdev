// Authentication utility functions
// In Phase 2, these will be connected to real backend APIs

export type UserRole = 'farmer' | 'restaurant' | 'distributor' | 'inspector';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

// Mock authentication - Replace with real API calls in Phase 2
export const auth = {
  // Login function
  async login(email: string, password: string, role: UserRole): Promise<User> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock user data
    const mockUser: User = {
      id: '1',
      email,
      name: getMockName(role),
      role,
    };

    // Store auth token and user data (mock)
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth-token', 'mock-jwt-token');
      localStorage.setItem('user-role', role);
      localStorage.setItem('user-data', JSON.stringify(mockUser));

      // Set cookies for middleware
      document.cookie = `auth-token=mock-jwt-token; path=/; max-age=86400`; // 1 day
      document.cookie = `user-role=${role}; path=/; max-age=86400`;
    }

    return mockUser;
  },

  // Logout function
  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth-token');
      localStorage.removeItem('user-role');
      localStorage.removeItem('user-data');

      // Clear cookies
      document.cookie = 'auth-token=; path=/; max-age=0';
      document.cookie = 'user-role=; path=/; max-age=0';
    }
  },

  // Get current user
  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;

    const userData = localStorage.getItem('user-data');
    if (!userData) return null;

    try {
      return JSON.parse(userData);
    } catch {
      return null;
    }
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('auth-token');
  },
};

// Helper function to get mock names based on role
function getMockName(role: UserRole): string {
  const names = {
    farmer: 'Green Valley Farm',
    restaurant: 'Fresh Bistro',
    distributor: 'FastTrack Logistics',
    inspector: 'Health Inspector Sarah',
  };
  return names[role];
}
