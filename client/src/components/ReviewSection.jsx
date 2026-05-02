import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Star, MessageSquare, Send, Trash2, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ReviewSection = ({ bookId }) => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/reviews/book/${bookId}`);
        setReviews(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch reviews:', err);
        setLoading(false);
      }
    };
    fetchReviews();
  }, [bookId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return setError('Please login to post a review');
    if (!comment.trim()) return setError('Please enter a comment');

    setSubmitting(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/reviews', {
        bookId,
        rating,
        comment
      });
      setReviews([res.data, ...reviews]);
      setComment('');
      setRating(5);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post review');
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/reviews/${id}`);
      setReviews(reviews.filter(r => r._id !== id));
    } catch (err) {
      alert('Failed to delete review');
    }
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="mt-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-black text-white flex items-center gap-4">
            <MessageSquare className="text-indigo-500" size={32} />
            Reader Reviews
          </h2>
          <p className="text-slate-400 mt-2 font-medium">Hear what the community has to say about this masterpiece.</p>
        </div>

        {reviews.length > 0 && (
          <div className="glass px-8 py-4 rounded-4xl flex items-center gap-6 border-white/10 shadow-2xl">
            <div className="text-center">
              <p className="text-4xl font-black text-white leading-none">{averageRating}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-1">Average</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="text-center">
              <p className="text-4xl font-black text-indigo-400 leading-none">{reviews.length}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-1">Reviews</p>
            </div>
          </div>
        )}
      </div>

      {/* Write Review Form */}
      {user ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-[2.5rem] border border-white/10 mb-16 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>

          <h3 className="text-xl font-black text-white mb-6 flex items-center gap-3">
            <div className="w-1.5 h-6 bg-indigo-500 rounded-full"></div>
            Write a Review
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="flex items-center gap-4">
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Your Rating:</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    onMouseEnter={() => setHoverRating(s)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-125"
                  >
                    <Star
                      size={24}
                      className={`${(hoverRating || rating) >= s ? 'fill-amber-400 text-amber-400' : 'text-white/20'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What did you think about the characters, the plot, and the writing style?"
                rows="4"
                className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-white/20"
              />
            </div>

            {error && <p className="text-rose-400 text-sm font-bold ml-2">{error}</p>}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black flex items-center gap-3 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 shadow-xl"
              >
                {submitting ? 'Posting...' : 'Post Review'}
                <Send size={20} />
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        <div className="glass p-12 rounded-[2.5rem] border border-white/5 text-center mb-16">
          <p className="text-xl text-slate-400 font-medium mb-6">Want to share your thoughts?</p>
          <button className="bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 px-8 py-3 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-600/20 transition-all">
            Login to Review
          </button>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {reviews.length > 0 ? (
            reviews.map((rev, index) => (
              <motion.div
                key={rev._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-[2.5rem] border border-white/10 shadow-xl group relative"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 shadow-inner">
                      <UserIcon size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-white">{rev.user?.name || 'Anonymous Reader'}</h4>
                      <div className="flex gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            className={`${rev.rating >= s ? 'fill-amber-400 text-amber-400' : 'text-white/10'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{new Date(rev.createdAt).toLocaleDateString()}</p>
                    {((user?._id === rev.user?._id || user?.id === rev.user?._id) || user?.role === 'admin') && (
                      <button
                        onClick={() => handleDelete(rev._id)}
                        className="mt-3 text-slate-500 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100 p-2 hover:bg-rose-500/10 rounded-xl"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-slate-300 text-lg leading-relaxed font-medium pl-2 border-l-2 border-indigo-500/30 ml-1">
                  "{rev.comment}"
                </p>
              </motion.div>
            ))
          ) : !loading && (
            <div className="text-center py-20 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
              <p className="text-slate-500 font-bold text-lg">No reviews yet. Be the first to share your experience!</p>
            </div>
          )}
        </AnimatePresence>

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
