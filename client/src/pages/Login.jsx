import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Mail, Lock, LogIn, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = await login(email, password);
      
      // Verification: If user selected 'admin' but logged in with a 'student' account or vice-versa
      if (role === 'admin' && data.user.role !== 'admin') {
        setError('Access denied. You do not have administrator privileges.');
        setLoading(false);
        return;
      }

      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-stretch justify-center animated-bg -mt-20">
      <div className="flex-1 hidden lg:flex flex-col justify-center px-12 relative overflow-hidden">
        <motion.div
          key={role}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-8 shadow-2xl transition-all duration-500 rotate-12 ${
            role === 'admin' ? 'bg-rose-600 shadow-rose-500/50' : 'bg-indigo-600 shadow-indigo-500/50'
          }`}>
            <ShieldCheck size={40} className="text-white" />
          </div>
          <h1 className="text-6xl font-black text-slate-900 mb-6 leading-tight">
            {role === 'admin' ? 'Admin' : 'Student'} <br />
            <span className={role === 'admin' ? 'text-rose-600' : 'text-gradient'}>Portal</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-md leading-relaxed">
            {role === 'admin' 
              ? 'Manage books, users, and borrowing records with our advanced administrative dashboard.' 
              : 'Access thousands of titles, manage your reading history, and stay updated with the latest in literature.'}
          </p>
          
          <div className="mt-12 space-y-4">
            {(role === 'admin' 
              ? [
                  { icon: Zap, text: 'Real-time Analytics' },
                  { icon: ShieldCheck, text: 'Inventory Control' },
                  { icon: Mail, text: 'User Management' }
                ]
              : [
                  { icon: Zap, text: 'Instant Borrowing' },
                  { icon: ShieldCheck, text: 'Secure Management' },
                  { icon: Mail, text: 'Auto Notifications' }
                ]
            ).map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-3 text-slate-200 font-bold"
              >
                <div className="w-8 h-8 rounded-lg bg-white shadow-md flex items-center justify-center">
                  <item.icon size={16} className={role === 'admin' ? 'text-rose-600' : 'text-indigo-600'} />
                </div>
                {item.text}
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Background elements for left side */}
        <div className={`absolute top-1/4 right-0 w-64 h-64 rounded-full blur-3xl transition-colors duration-1000 ${
          role === 'admin' ? 'bg-rose-400/10' : 'bg-indigo-400/10'
        }`}></div>
        <div className={`absolute bottom-1/4 left-0 w-96 h-96 rounded-full blur-3xl transition-colors duration-1000 ${
          role === 'admin' ? 'bg-orange-400/10' : 'bg-violet-400/10'
        }`}></div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-dark w-full max-w-lg p-10 lg:p-12 rounded-[3rem] relative z-10 border-white/10"
        >
          {/* Role Selection Toggle */}
          <div className="flex p-1.5 bg-white/5 rounded-2xl mb-10 border border-white/10">
            <button 
              onClick={() => setRole('student')}
              className={`flex-1 py-3.5 rounded-xl text-sm font-black transition-all duration-300 ${
                role === 'student' 
                  ? 'bg-white text-slate-950 shadow-lg' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Student
            </button>
            <button 
              onClick={() => setRole('admin')}
              className={`flex-1 py-3.5 rounded-xl text-sm font-black transition-all duration-300 ${
                role === 'admin' 
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Administrator
            </button>
          </div>

          <div className="mb-10">
            <h2 className="text-4xl font-black mb-2">
              {role === 'admin' ? 'Admin Access' : 'Welcome Back'}
            </h2>
            <p className="text-slate-200">
              {role === 'admin' ? 'Authorized personnel only.' : 'Continue your journey through knowledge.'}
            </p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-rose-500/10 text-rose-400 p-4 rounded-2xl text-sm font-bold border border-rose-500/20 mb-8 flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-white/90 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Mail className={`h-5 w-5 transition-colors ${
                    role === 'admin' ? 'group-focus-within:text-rose-400' : 'group-focus-within:text-indigo-400'
                  } text-slate-400`} />
                </div>
                <input
                  type="email"
                  required
                  className={`block w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 transition-all outline-none text-white placeholder:text-slate-400 ${
                    role === 'admin' ? 'focus:ring-rose-500/50 focus:border-rose-500' : 'focus:ring-indigo-500/50 focus:border-indigo-500'
                  }`}
                  placeholder={role === 'admin' ? 'admin@library.com' : 'student@university.edu'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-white/90 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Lock className={`h-5 w-5 transition-colors ${
                    role === 'admin' ? 'group-focus-within:text-rose-400' : 'group-focus-within:text-indigo-400'
                  } text-slate-400`} />
                </div>
                <input
                  type="password"
                  required
                  className={`block w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 transition-all outline-none text-white placeholder:text-slate-400 ${
                    role === 'admin' ? 'focus:ring-rose-500/50 focus:border-rose-500' : 'focus:ring-indigo-500/50 focus:border-indigo-500'
                  }`}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full font-black py-4 px-6 rounded-2xl shadow-xl transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg ${
                role === 'admin' 
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/10' 
                  : 'bg-white hover:bg-indigo-50 text-slate-950 shadow-indigo-500/10'
              }`}
            >
              {loading ? 'Authenticating...' : (
                <>{role === 'admin' ? 'Admin Login' : 'Sign In'} <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          {role === 'student' && (
            <div className="mt-10 pt-8 border-t border-white/5 text-center">
              <p className="text-slate-200 font-medium">
                New to LibrarySys?{' '}
                <Link to="/register" className="text-indigo-400 font-black hover:text-indigo-300 transition-colors underline underline-offset-8">
                  Create Account
                </Link>
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
