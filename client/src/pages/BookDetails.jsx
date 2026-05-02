import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Book as BookIcon, User, Tag, Calendar, ArrowLeft, CheckCircle, Star, Heart, Share2, MessageSquare, Edit3, X, Check, Type, AlignLeft, Hash, Link as LinkIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReviewSection from '../components/ReviewSection';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, toggleWishlist } = useContext(AuthContext);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ 
    title: '', 
    author: '', 
    category: '', 
    description: '', 
    imageUrl: '', 
    isbn: '' 
  });

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/${id}`);
        setBook(res.data);
        setFormData({
          title: res.data.title,
          author: res.data.author,
          category: res.data.category,
          description: res.data.description,
          imageUrl: res.data.imageUrl || '',
          isbn: res.data.isbn || ''
        });
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load book details');
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const isWishlisted = user?.wishlist?.some(wid => wid === id || wid._id === id);

  const handleBookmark = async () => {
    if (!user) return navigate('/login');
    try {
      await toggleWishlist(id);
    } catch (err) {
      console.error(err);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: book.title,
      text: `Check out this book: ${book.title} by ${book.author}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setSuccess('Link copied to clipboard!');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleBorrow = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setBorrowing(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/borrow', { bookId: id });
      setSuccess('Book borrowed successfully! Due date is in 14 days.');
      setBook({ ...book, availabilityStatus: false });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to borrow book');
    }
    setBorrowing(false);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:5000/api/books/${id}`, formData);
      setBook(res.data);
      setIsEditing(false);
      setSuccess('Book updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Update error:', err);
      setError(`Failed to update book: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return (
    <div className="animated-bg min-h-screen flex flex-col justify-center items-center">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <p className="mt-6 text-indigo-300 font-bold tracking-widest uppercase text-sm animate-pulse">Loading Details...</p>
    </div>
  );

  if (error && !book) {
    return (
      <div className="animated-bg min-h-screen pt-32 px-6">
        <div className="max-w-2xl mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-10 group">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            Back to Catalog
          </button>
          <div className="glass p-12 rounded-[2.5rem] border border-rose-500/20 text-center">
            <div className="w-20 h-20 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookIcon size={40} className="text-rose-500" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4">Oops! Something went wrong</h2>
            <p className="text-slate-400 mb-8">{error}</p>
            <button onClick={() => navigate('/')} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition">Return Home</button>
          </div>
        </div>
      </div>
    );
  }

  if (!book) return <div className="animated-bg min-h-screen text-center p-32 text-2xl font-black text-white">Book Not Found</div>;

  return (
    <div className="animated-bg min-h-screen pt-24 pb-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-12 group font-bold"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Catalog
        </motion.button>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Side: 3D Book Cover */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, type: 'spring' }}
            className="lg:w-[450px] w-full perspective-1000"
          >
            <div className="relative group preserve-3d animate-float">
              {/* Card Shadow/Glow */}
              <div className="absolute -inset-4 bg-indigo-500/20 rounded-[3rem] blur-3xl opacity-50"></div>

              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/20 preserve-3d">
                <img
                  src={book.imageUrl || '/images/bg-abstract.png'}
                  alt={book.title}
                  className="w-full h-auto aspect-3/4 object-cover"
                />

                {/* Availability Badge */}
                <div className="absolute top-8 right-8">
                  <span className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] backdrop-blur-2xl border shadow-2xl ${book.availabilityStatus ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                    }`}>
                    {book.availabilityStatus ? 'In Shelf' : 'Borrowed'}
                  </span>
                </div>
              </div>

              {/* Action Floating Buttons */}
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                <button
                  onClick={handleBookmark}
                  className={`w-14 h-14 rounded-2xl glass flex items-center justify-center transition-all shadow-2xl ${isWishlisted ? 'bg-rose-600 text-white' : 'text-white hover:bg-white hover:text-slate-900'}`}
                  title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart size={24} className={isWishlisted ? 'fill-white' : ''} />
                </button>
                <button
                  onClick={handleShare}
                  className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition-all shadow-2xl"
                >
                  <Share2 size={24} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Content */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 text-indigo-400 font-black uppercase tracking-[0.3em] text-xs mb-6">
                <Tag size={16} />
                {book.category}
              </div>

              <h1 className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tighter">
                {book.title.split(' ').map((word, i) => (
                  <span key={i} className={i % 2 === 1 ? 'text-gradient' : ''}>{word} </span>
                ))}
              </h1>

              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-white/20">
                  <User size={24} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Author</p>
                  <p className="text-xl font-bold text-slate-200">{book.author}</p>
                </div>
                <div className="ml-12 pl-12 border-l border-white/10">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Released</p>
                  <p className="text-xl font-bold text-slate-200">{new Date(book.createdAt).getFullYear()}</p>
                </div>
              </div>

              <div className="mb-12">
                <h3 className="text-lg font-black text-white mb-4 uppercase tracking-widest flex items-center gap-3">
                  <div className="w-8 h-[2px] bg-indigo-500"></div>
                  Synopsis
                </h3>
                <p className="text-xl text-slate-400 leading-relaxed font-medium">
                  {book.description || "Immerse yourself in this legendary literary masterpiece. A story that transcends time and explores the deepest facets of human nature and society."}
                </p>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="glass border-rose-500/30 text-rose-400 p-6 rounded-3xl mb-8 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 bg-rose-500/20 rounded-xl flex items-center justify-center shrink-0">!</div>
                    <p className="font-bold">{error}</p>
                  </motion.div>
                )}

                {success && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="glass border-emerald-500/30 text-emerald-400 p-8 rounded-[2.5rem] mb-12 flex items-start gap-6 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors"></div>
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center shrink-0 relative">
                      <CheckCircle size={32} />
                    </div>
                    <div className="relative">
                      <p className="text-2xl font-black text-white mb-2">Congratulations!</p>
                      <p className="text-emerald-400/80 font-bold mb-4">{success}</p>
                      <button
                        onClick={() => navigate('/dashboard')}
                        className="bg-emerald-500/20 text-emerald-300 px-6 py-2 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-emerald-500/40 transition-all border border-emerald-500/30"
                      >
                        Visit Dashboard
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!success && (
                <div className="flex items-center gap-6">
                  {book.availabilityStatus ? (
                    user?.role === 'admin' ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="group relative overflow-hidden glass px-10 py-5 rounded-4xl text-xl font-black text-indigo-400 border-indigo-500/30 transition-all hover:bg-indigo-500/10 hover:border-indigo-500/60 active:scale-95 flex items-center gap-3 shadow-2xl"
                      >
                        <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center group-hover:bg-indigo-500/40 transition-colors">
                          <Edit3 size={20} />
                        </div>
                        Edit Details
                      </button>
                    ) : (
                      <button
                        onClick={handleBorrow}
                        disabled={borrowing}
                        className="group relative overflow-hidden bg-white text-slate-900 font-black px-12 py-5 rounded-4xl text-xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                      >
                        <div className="absolute inset-0 bg-linear-to-r from-indigo-500 to-violet-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        <span className="relative flex items-center gap-3">
                          {borrowing ? 'Confirming...' : 'Borrow Now'}
                          <ArrowLeft className="rotate-180" size={24} />
                        </span>
                      </button>
                    )
                  ) : (
                    <div className="glass px-12 py-5 rounded-4xl text-xl font-black text-slate-500 border-white/5">
                      Reserved by Reader
                    </div>
                  )}

                  <div className="flex flex-col">
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Standard Period</p>
                    <p className="text-white font-bold">14 Days Rental</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewSection bookId={id} />
      </div>

      {/* Admin Edit Modal */}
      <AnimatePresence>
        {isEditing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-dark w-full max-w-2xl rounded-[3rem] shadow-[0_0_50px_-12px_rgba(79,70,229,0.3)] overflow-hidden border border-white/10 ring-1 ring-white/5"
            >
              
              {/* Modal Header */}
              <div className="relative p-8 border-b border-white/10 overflow-hidden">
                <div className="absolute top-0 right-0 p-12 bg-indigo-500/10 blur-[60px] rounded-full"></div>
                <div className="relative flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                      <Edit3 size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white tracking-tight">Edit Details</h3>
                      <p className="text-slate-400 text-sm font-medium">Update the details for "{book.title}"</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsEditing(false)} 
                    className="text-slate-400 hover:text-white transition-all p-2.5 hover:bg-white/10 rounded-2xl border border-transparent hover:border-white/10"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleUpdate} className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left Column */}
                  <div className="space-y-6">
                    <div>
                      <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                        <Type size={14} className="text-indigo-400" /> Title
                      </label>
                      <input 
                        required 
                        type="text" 
                        value={formData.title} 
                        onChange={e => setFormData({...formData, title: e.target.value})} 
                        className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium" 
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                        <User size={14} className="text-indigo-400" /> Author
                      </label>
                      <input 
                        required 
                        type="text" 
                        value={formData.author} 
                        onChange={e => setFormData({...formData, author: e.target.value})} 
                        className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                          <Tag size={14} className="text-indigo-400" /> Category
                        </label>
                        <input 
                          required 
                          type="text" 
                          value={formData.category} 
                          onChange={e => setFormData({...formData, category: e.target.value})} 
                          className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium text-sm" 
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                          <Hash size={14} className="text-indigo-400" /> ISBN
                        </label>
                        <input 
                          type="text" 
                          value={formData.isbn} 
                          onChange={e => setFormData({...formData, isbn: e.target.value})} 
                          className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium text-sm placeholder:text-white/10" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    <div>
                      <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                        <AlignLeft size={14} className="text-indigo-400" /> Description
                      </label>
                      <textarea 
                        rows="4" 
                        value={formData.description} 
                        onChange={e => setFormData({...formData, description: e.target.value})} 
                        className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium resize-none text-sm leading-relaxed"
                      ></textarea>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                        <LinkIcon size={14} className="text-indigo-400" /> Cover URL
                      </label>
                      <input 
                        type="text" 
                        value={formData.imageUrl} 
                        onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
                        className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium text-sm placeholder:text-white/10" 
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-10 flex flex-col sm:flex-row justify-end gap-4 border-t border-white/10 mt-8">
                  <button 
                    type="button" 
                    onClick={() => setIsEditing(false)} 
                    className="order-2 sm:order-1 px-8 py-4 text-slate-400 font-bold hover:text-white hover:bg-white/5 rounded-2xl transition-all flex items-center justify-center gap-2"
                  >
                    Discard Changes
                  </button>
                  <button 
                    type="submit" 
                    className="order-1 sm:order-2 px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all hover:-translate-y-1 shadow-xl shadow-indigo-600/20 active:scale-95 flex items-center justify-center gap-3 group"
                  >
                    Apply Changes
                    <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                      <Check size={14} />
                    </div>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookDetails;
