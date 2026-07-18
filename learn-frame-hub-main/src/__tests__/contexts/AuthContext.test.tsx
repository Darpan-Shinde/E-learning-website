import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { authAPI } from '@/services/api';

// Mock the API
vi.mock('@/services/api', () => ({
  authAPI: {
    login: vi.fn(),
    register: vi.fn(),
  },
}));

// Test component to access auth context
const TestComponent = () => {
  const { user, login, logout, isAuthenticated, isAdmin } = useAuth();
  
  return (
    <div>
      <div data-testid="authenticated">{isAuthenticated.toString()}</div>
      <div data-testid="admin">{isAdmin.toString()}</div>
      <div data-testid="user">{user?.name || 'No user'}</div>
      <button onClick={() => login('test@test.com', 'password')}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('should provide initial unauthenticated state', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
    expect(screen.getByTestId('admin')).toHaveTextContent('false');
    expect(screen.getByTestId('user')).toHaveTextContent('No user');
  });

  it('should handle successful login', async () => {
    const mockResponse = {
      data: {
        userId: '123',
        user: { name: 'Test User', email: 'test@test.com' }
      }
    };
    
    vi.mocked(authAPI.login).mockResolvedValue(mockResponse);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const loginButton = screen.getByText('Login');
    loginButton.click();

    await waitFor(() => {
      expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
      expect(screen.getByTestId('user')).toHaveTextContent('Test User');
    });
  });

  it('should handle logout', async () => {
    // Set initial authenticated state
    localStorage.setItem('user', JSON.stringify({
      id: '123',
      name: 'Test User',
      email: 'test@test.com',
      role: 'user'
    }));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const logoutButton = screen.getByText('Logout');
    logoutButton.click();

    expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
    expect(screen.getByTestId('user')).toHaveTextContent('No user');
  });

  it('should identify admin users correctly', () => {
    localStorage.setItem('user', JSON.stringify({
      id: '123',
      name: 'Admin User',
      email: 'admin@admin.com',
      role: 'admin'
    }));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('admin')).toHaveTextContent('true');
  });
});