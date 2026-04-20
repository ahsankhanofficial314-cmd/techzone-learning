import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [accounts, setAccounts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('accounts')) || [];
    } catch (e) {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          const userData = res.data.data;
          setUser(userData);
          
          // Update accounts list with latest user data
          setAccounts(prev => {
            const updated = [...prev];
            const index = updated.findIndex(acc => acc.token === token);
            if (index !== -1) {
              updated[index] = { ...updated[index], user: userData };
            } else {
              updated.push({ token, user: userData });
            }
            localStorage.setItem('accounts', JSON.stringify(updated));
            return updated;
          });
        } catch (err) {
          console.error(err);
          setToken(null);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, [token]);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const newToken = res.data.token;
    const userData = res.data.user;

    setToken(newToken);
    setUser(userData);
    localStorage.setItem('token', newToken);

    setAccounts(prev => {
      const filtered = prev.filter(acc => acc.user.email !== userData.email);
      const updated = [{ token: newToken, user: userData }, ...filtered];
      localStorage.setItem('accounts', JSON.stringify(updated));
      return updated;
    });
  };

  const register = async (name, email, password) => {
    const res = await api.post('/auth/register', { name, email, password });
    const newToken = res.data.token;
    const userData = res.data.user;

    setToken(newToken);
    setUser(userData);
    localStorage.setItem('token', newToken);

    setAccounts(prev => {
      const filtered = prev.filter(acc => acc.user.email !== userData.email);
      const updated = [{ token: newToken, user: userData }, ...filtered];
      localStorage.setItem('accounts', JSON.stringify(updated));
      return updated;
    });
  };

  const switchAccount = (index) => {
    const account = accounts[index];
    if (account) {
      setToken(account.token);
      setUser(account.user);
      localStorage.setItem('token', account.token);
    }
  };

  const removeAccount = (email) => {
    const updated = accounts.filter(acc => acc.user.email !== email);
    setAccounts(updated);
    localStorage.setItem('accounts', JSON.stringify(updated));
    
    // If the active account was removed, logout
    if (user && user.email === email) {
      logout();
    }
  };

  const logout = () => {
    // Only remove the currently active account, keep all other saved accounts
    const remaining = accounts.filter(acc => acc.token !== token);
    setToken(null);
    setUser(null);
    setAccounts(remaining);
    localStorage.removeItem('token');
    localStorage.setItem('accounts', JSON.stringify(remaining));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      accounts, 
      loading, 
      login, 
      register, 
      logout,
      switchAccount,
      removeAccount
    }}>
      {children}
    </AuthContext.Provider>
  );
};

