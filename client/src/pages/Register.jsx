import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Lock, UserPlus, ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminKey, setAdminKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await register(name, email, password, role, adminKey);
      navigate(role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-stretch justify-center animated-bg -mt-20">
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-dark w-full max-w-lg p-10 lg:p-12 rounded-[3rem] relative z-10 border-white/10 shadow-2xl"
        >
          {/* Role Selection Toggle */}
          <div className="flex p-1.5 bg-white/5 rounded-2xl mb-10 border border-white/10">
            <button
              onClick={() => setRole('student')}
              className={`flex-1 py-3.5 rounded-xl text-sm font-black transition-all duration-300 ${role === 'student'
                  ? 'bg-white text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
                }`}
            >
              Student
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`flex-1 py-3.5 rounded-xl text-sm font-black transition-all duration-300 ${role === 'admin'
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                  : 'text-slate-400 hover:text-white'
                }`}
            >
              Administrator
            </button>
          </div>

          <div className="mb-10 text-center">
            <motion.div
              key={role}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12, stiffness: 200 }}
              className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl transition-all duration-500 ${role === 'admin' ? 'bg-rose-600 shadow-rose-500/20' : 'bg-indigo-600 shadow-indigo-500/20'
                }`}
            >
              <UserPlus size={36} className="text-white" />
            </motion.div>
            <h2 className="text-4xl font-black text-white mb-2">
              {role === 'admin' ? 'Admin Enrollment' : 'Create Account'}
            </h2>
            <p className="text-slate-200">
              {role === 'admin' ? 'Register a new administrative account.' : 'Join our community of book lovers.'}
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-rose-500/10 text-rose-400 p-4 rounded-2xl text-sm font-bold border border-rose-500/20 mb-8 flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-rose-500"></div>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-black text-white/70 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <User className={`h-5 w-5 text-slate-400 transition-colors ${role === 'admin' ? 'group-focus-within:text-rose-400' : 'group-focus-within:text-indigo-400'
                    }`} />
                </div>
                <input
                  type="text"
                  required
                  className={`block w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 transition-all outline-none text-white placeholder:text-slate-500 ${role === 'admin' ? 'focus:ring-rose-500/50 focus:border-rose-500' : 'focus:ring-indigo-500/50 focus:border-indigo-500'
                    }`}
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-white/70 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Mail className={`h-5 w-5 text-slate-400 transition-colors ${role === 'admin' ? 'group-focus-within:text-rose-400' : 'group-focus-within:text-indigo-400'
                    }`} />
                </div>
                <input
                  type="email"
                  required
                  className={`block w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 transition-all outline-none text-white placeholder:text-slate-500 ${role === 'admin' ? 'focus:ring-rose-500/50 focus:border-rose-500' : 'focus:ring-indigo-500/50 focus:border-indigo-500'
                    }`}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-white/70 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Lock className={`h-5 w-5 text-slate-400 transition-colors ${role === 'admin' ? 'group-focus-within:text-rose-400' : 'group-focus-within:text-indigo-400'
                    }`} />
                </div>
                <input
                  type="password"
                  required
                  minLength="6"
                  className={`block w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 transition-all outline-none text-white placeholder:text-slate-500 ${role === 'admin' ? 'focus:ring-rose-500/50 focus:border-rose-500' : 'focus:ring-indigo-500/50 focus:border-indigo-500'
                    }`}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {role === 'admin' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-1.5"
              >
                <label className="text-xs font-black text-rose-400 uppercase tracking-widest ml-1">Secret Admin Key</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Sparkles className="h-5 w-5 text-rose-400 group-focus-within:text-rose-300 transition-colors" />
                  </div>
                  <input
                    type="password"
                    required
                    className="block w-full pl-14 pr-6 py-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 transition-all outline-none text-white placeholder:text-rose-300/30"
                    placeholder="Enter admin secret"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                  />
                </div>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full font-black py-4 px-6 rounded-2xl shadow-xl transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg mt-4 ${role === 'admin'
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/10'
                  : 'bg-white hover:bg-indigo-50 text-slate-950 shadow-indigo-500/10'
                }`}
            >
              {loading ? 'Processing...' : (
                <>{role === 'admin' ? 'Register Admin' : 'Get Started'} <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-300 font-medium">
              Already a member?{' '}
              <Link to="/login" className="text-indigo-400 font-black hover:text-indigo-300 transition-colors underline underline-offset-8">
                Sign In
              </Link>
            </p>
          </div>
        </motion.div>
      </div>

      <div className="flex-1 hidden lg:flex flex-col justify-center px-12 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-right"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white shadow-xl mb-8">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
              <Sparkles size={16} className="text-indigo-600" />
            </div>
            <span className="text-sm font-black text-slate-800 uppercase tracking-widest">Premium Catalog</span>
          </div>

          <h1 className="text-6xl font-black text-slate-900 mb-6 leading-tight">
            Read Smarter, <br />
            <span className="text-gradient">Not Harder</span>
          </h1>
          <p className="text-xl text-slate-200 max-w-md ml-auto leading-relaxed">
            Join thousands of readers who are already using LibrarySys to expand their horizons.
          </p>

          <div className="mt-12 flex justify-end gap-6">
            <div className="p-6 glass rounded-3xl text-center min-w-[140px]">
              <div className="text-3xl font-black text-indigo-600 mb-1">5K+</div>
              <div className="text-xs font-bold text-slate-300 uppercase tracking-widest">Active Users</div>
            </div>
            <div className="p-6 glass rounded-3xl text-center min-w-[140px]">
              <div className="text-3xl font-black text-indigo-600 mb-1">12K+</div>
              <div className="text-xs font-bold text-slate-300 uppercase tracking-widest">Books Shared</div>
            </div>
          </div>
        </motion.div>

        {/* Background elements for right side */}
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Register;
