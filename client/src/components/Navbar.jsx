import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, LogOut, User, Menu, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="nav-blur">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform duration-300">
              <BookOpen size={24} />
            </div>
            <span className="font-black text-2xl tracking-tighter text-white group-hover:text-indigo-400 transition-colors">LibrarySys</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-slate-300 hover:text-white font-bold transition-all hover:scale-105">Catalog</Link>
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <Link to="/admin" className="text-slate-300 hover:text-white font-bold transition-all hover:scale-105">Admin Panel</Link>
                ) : (
                  <Link to="/dashboard" className="text-slate-300 hover:text-white font-bold transition-all hover:scale-105">My Dashboard</Link>
                )}
                <div className="flex items-center gap-5 ml-4 pl-8 border-l border-slate-200">
                  <Link to="/profile" className="flex items-center gap-3 text-sm font-black text-white glass px-4 py-2 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <User size={14} />
                    </div>
                    <span>{user.name}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-slate-300 hover:text-white font-bold transition px-4 py-2">Log In</Link>
                <Link to="/register" className="relative group">
                  <div className="absolute -inset-0.5 bg-linear-to-r from-indigo-500 to-violet-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-indigo-600 hover:bg-indigo-700 text-white font-black px-6 py-3 rounded-2xl transition flex items-center gap-2">
                    <Sparkles size={18} /> Sign Up
                  </div>
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button className="text-slate-300 hover:text-white p-2 bg-white/10 rounded-xl border border-white/10">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
