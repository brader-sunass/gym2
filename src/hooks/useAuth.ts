import { useState, useEffect } from 'react';

const DEMO_USERS = [
  { username: 'admin', password: 'admin123' },
  { username: 'sunass', password: 'sunass2024' },
];

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  useEffect(() => {
    // Verificar si hay una sesión activa
    const savedUser = localStorage.getItem('sunass_user');
    if (savedUser) {
      setCurrentUser(savedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    const user = DEMO_USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem('sunass_user', username);
      setCurrentUser(username);
      setIsAuthenticated(true);
      return true;
    }

    return false;
  };

  const logout = () => {
    localStorage.removeItem('sunass_user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  return {
    isAuthenticated,
    currentUser,
    login,
    logout,
  };
}
