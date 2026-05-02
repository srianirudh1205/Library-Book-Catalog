import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 < Date.now()) {
          logout();
        } else {
          // Assume user object in localStorage for simplicity, or fetch from API
          const storedUser = JSON.parse(localStorage.getItem('user'));
          setUser(storedUser || decoded);
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
          // Fetch full profile to get wishlist
          axios.get('http://localhost:5000/api/auth/profile')
            .then(res => {
              setUser(res.data);
              localStorage.setItem('user', JSON.stringify(res.data));
            })
            .catch(() => logout());
        }
      } catch (err) {
        logout();
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setUser(res.data.user);
    return res.data;
  };

  const register = async (name, email, password, role = 'student', adminSecret) => {
    const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password, role, adminSecret });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const toggleWishlist = async (bookId) => {
    if (!user) return;
    try {
      const res = await axios.post(`http://localhost:5000/api/wishlist/toggle/${bookId}`);
      const updatedUser = { ...user, wishlist: res.data.wishlist };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return res.data;
    } catch (err) {
      console.error('Wishlist toggle failed', err);
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout, toggleWishlist }}>
      {children}
    </AuthContext.Provider>
  );
};
