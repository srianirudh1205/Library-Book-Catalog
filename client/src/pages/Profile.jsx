import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Shield, BookOpen, Heart, Save, Edit3, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', bio: '', avatar: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/auth/profile');
        setProfile(res.data);
        setFormData({
          name: res.data.name,
          bio: res.data.bio || '',
          avatar: res.data.avatar || ''
        });
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch profile', err);
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put('http://localhost:5000/api/auth/profile', formData);
      setProfile({ ...profile, ...res.data });
      setUser({ ...user, name: res.data.name }); // Update global context
      setIsEditing(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Update failed', err);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="animated-bg min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl"
        >
          {/* Header Banner */}
          <div className="h-48 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 relative">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="absolute -bottom-16 left-12">
              <div className="relative group">
                <div className="w-32 h-32 rounded-3xl bg-slate-900 border-4 border-slate-900 overflow-hidden shadow-2xl flex items-center justify-center">
                  {profile.avatar ? (
                    <img
                      src={profile.avatar}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                      <User size={48} />
                    </div>
                  )}
                </div>
                {isEditing && (
                  <div className="absolute -right-2 -bottom-2 bg-white text-slate-900 p-2 rounded-xl shadow-xl border border-white/20">
                    <Camera size={16} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-20 px-12 pb-12">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h1 className="text-4xl font-black text-white mb-2">{profile.name}</h1>
                <p className="text-indigo-400 font-bold flex items-center gap-2">
                  <Mail size={16} />
                  {profile.email}
                </p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="glass-indigo px-6 py-3 rounded-2xl text-white font-bold flex items-center gap-2 hover:bg-white/10 transition-all border border-white/10"
              >
                {isEditing ? 'Cancel' : <><Edit3 size={18} /> Edit Profile</>}
              </button>
            </div>

            {message && (
              <div className="bg-emerald-500/20 text-emerald-400 p-4 rounded-2xl mb-8 font-bold border border-emerald-500/20">
                {message}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Left Column: Info */}
              <div className="md:col-span-2 space-y-8">
                {isEditing ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Display Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Bio</label>
                      <textarea
                        rows="4"
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Avatar URL</label>
                      <input
                        type="text"
                        value={formData.avatar}
                        onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        placeholder="https://example.com/avatar.jpg"
                      />
                    </div>
                    <button type="submit" className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl">
                      <Save size={20} /> Save Changes
                    </button>
                  </form>
                ) : (
                  <>
                    <div>
                      <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">About Me</h3>
                      <p className="text-xl text-slate-300 leading-relaxed font-medium">
                        {profile.bio || "No bio added yet. Tell us a bit about yourself!"}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass-dark p-6 rounded-3xl border border-white/5">
                        <Shield className="text-indigo-400 mb-2" size={24} />
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Account Type</p>
                        <p className="text-lg font-bold text-white capitalize">{profile.role}</p>
                      </div>
                      <div className="glass-dark p-6 rounded-3xl border border-white/5">
                        <BookOpen className="text-emerald-400 mb-2" size={24} />
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Joined</p>
                        <p className="text-lg font-bold text-white">{new Date(profile.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Right Column: Quick Stats */}
              <div className="space-y-6">
                <div className="glass-indigo p-8 rounded-4xl border border-white/10 text-center relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-white/10 transition-colors"></div>
                  <Heart className="text-rose-400 mx-auto mb-4" size={40} />
                  <p className="text-4xl font-black text-white">{profile.wishlist?.length || 0}</p>
                  <p className="text-xs font-black text-indigo-200 uppercase tracking-widest mt-2">Saved Books</p>
                </div>

                <div className="glass-dark p-8 rounded-4xl border border-white/5 text-center">
                  <BookOpen className="text-indigo-400 mx-auto mb-4" size={40} />
                  <p className="text-xs text-slate-400 font-medium">View your reading history in the dashboard.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
