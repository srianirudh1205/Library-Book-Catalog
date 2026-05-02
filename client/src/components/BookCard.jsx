import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Star, Bookmark, Heart } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const { user, toggleWishlist } = useContext(AuthContext);
  
  // Safety check for wishlist
  const isWishlisted = user && Array.isArray(user.wishlist) 
    ? user.wishlist.some(id => (id === book._id) || (id && id._id === book._id))
    : false;

  const handleWishlist = async (e) => {
    e.stopPropagation();
    if (!user) return navigate('/login');
    try {
      await toggleWishlist(book._id);
    } catch (err) {
      console.error('Wishlist error:', err);
    }
  };

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ x: 200, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', damping: 20, stiffness: 100 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 relative group h-[520px] w-full"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full h-full relative transition-all duration-100 ease-out"
      >
        {/* Animated Border Glow */}
        <div className="absolute inset-[-2px] bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2.5rem] blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>

        {/* Main Card */}
        <div className="relative h-full w-full glass rounded-[2.5rem] p-5 flex flex-col border-white/20 shadow-2xl overflow-hidden preserve-3d z-10">

          {/* Image Container */}
          <div className="relative h-[320px] w-full rounded-4xl overflow-hidden mb-6 preserve-3d shadow-lg">
            {book.imageUrl ? (
              <motion.img
                src={book.imageUrl}
                alt={book.title}
                className="w-full h-full object-cover"
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-slate-800 to-indigo-950 flex flex-col items-center justify-center p-8 text-center group-hover:scale-105 transition-transform duration-500">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 border border-white/10 shadow-2xl">
                  <ExternalLink size={32} className="text-indigo-400/50" />
                </div>
                <h4 className="text-white font-black text-lg leading-tight line-clamp-2">{book.title}</h4>
                <p className="text-indigo-400/70 text-[10px] font-black uppercase tracking-widest mt-2">{book.author}</p>
              </div>
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-8">
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  window.scrollTo(0, 0);
                  navigate(`/book/${book._id}`);
                }}
                className="bg-white text-slate-900 px-8 py-3.5 rounded-2xl font-black flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-2xl hover:bg-indigo-50 active:scale-95"
              >
                Explore Book <ExternalLink size={20} />
              </motion.button>
            </div>

            {/* Status Badge */}
            <div className="absolute top-5 right-5">
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] backdrop-blur-xl border shadow-lg ${book.availabilityStatus ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                }`}>
                {book.availabilityStatus ? 'Available' : 'Borrowed'}
              </span>
            </div>
          </div>

          {/* Book Info */}
          <div className="flex-1 px-3 flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <span className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.25em]">{book.category}</span>
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star 
                      key={s} 
                      size={11} 
                      className={`${(book.averageRating || 0) >= s ? 'fill-amber-400 text-amber-400' : 'text-white/20'}`} 
                    />
                  ))}
                </div>
                {book.numReviews > 0 && (
                  <span className="text-[10px] font-bold text-slate-500">({book.numReviews})</span>
                )}
              </div>
            </div>
            <h3 className="text-2xl font-black text-white leading-[1.1] mb-2 group-hover:text-indigo-400 transition-colors line-clamp-1">{book.title}</h3>
            <p className="text-base font-bold text-slate-300 line-clamp-1">by {book.author}</p>

            {/* Footer */}
            <div className="mt-auto pt-5 border-t border-white/10 flex items-center justify-between">
              <div className="flex -space-x-2.5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-[10px] font-black overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i + 30}`} alt="user" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-slate-800 bg-indigo-600 flex items-center justify-center text-[9px] font-black text-white shadow-sm">+8</div>
              </div>
              <button 
                onClick={handleWishlist}
                className={`transition-all hover:scale-125 p-1 ${isWishlisted ? 'text-rose-500' : 'text-slate-400 hover:text-rose-400'}`}
                title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={22} className={isWishlisted ? 'fill-rose-500' : ''} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BookCard;
