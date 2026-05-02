import { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { Search, Sparkles, TrendingUp, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/books');
        setBooks(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const safeBooks = Array.isArray(books) ? books : [];

  const filteredBooks = safeBooks.filter(book =>
    (book.title?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (book.author?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (book.category?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="animated-bg min-h-screen">
      {/* Hero Section */}
      <div className="relative pt-20 pb-32 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 text-center relative z-10"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-indigo text-indigo-400 text-sm font-bold mb-6 border border-white/10 shadow-sm"
          >
            <Sparkles size={16} />
            <span className="text-white">Welcome to the Future of Libraries</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 text-white leading-tight">
            Elevate Your <span className="text-gradient">Reading</span> <br />
            Experience
          </h1>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Immerse yourself in a curated collection of literary masterpieces.
            Smart management, seamless borrowing, and a world of knowledge at your fingertips.
          </p>

          <div className="relative max-w-2xl mx-auto group">
            <div className="absolute -inset-1 bg-linear-to-r from-indigo-500 to-violet-600 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-14 pr-6 py-5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full focus:ring-4 focus:ring-indigo-500/20 focus:outline-none transition-all text-lg text-white placeholder:text-slate-400 shadow-2xl"
                placeholder="Search by title, author, or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-indigo-300/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-violet-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="pb-24">
        {loading ? (
          <div className="container mx-auto px-6 flex flex-col justify-center items-center h-64">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <p className="mt-4 text-slate-500 font-medium animate-pulse">Curating your library...</p>
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="container mx-auto px-6 mb-10 flex flex-col md:flex-row justify-between items-center gap-4"
            >
              <div>
                <h2 className="text-3xl font-extrabold text-white flex items-center gap-3">
                  <TrendingUp className="text-indigo-400" />
                  Featured Catalog
                </h2>
                <p className="text-slate-200 mt-1">Discover what's trending in our community</p>
              </div>
              <div className="px-4 py-2 glass-indigo rounded-2xl flex items-center gap-2 border border-white/20">
                <Bookmark size={18} className="text-indigo-400" />
                <span className="text-white font-bold">{filteredBooks.length} Books Available</span>
              </div>
            </motion.div>

            <AnimatePresence mode="popLayout">
              {filteredBooks.length > 0 ? (
                <div className="space-y-16">
                  {[...new Set(filteredBooks.map(b => b.category))].map(category => (
                    <div key={category} className="w-full">
                      <div className="container mx-auto px-6">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-1.5 h-8 bg-indigo-600 rounded-full"></div>
                          <h3 className="text-2xl font-black text-white tracking-tight">{category}</h3>
                        </div>
                      </div>
                      <div className="shelf-container scrollbar-hide px-6 md:px-[calc((100vw-1280px)/2+1.5rem)]">
                        {filteredBooks
                          .filter(book => book.category === category)
                          .map((book) => (
                            <div key={book._id} className="shelf-book">
                              <BookCard book={book} />
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="container mx-auto px-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass p-20 text-center rounded-3xl border border-white/10"
                  >
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Search size={40} className="text-slate-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">No matches found</h3>
                    <p className="text-slate-300 max-w-sm mx-auto">We couldn't find any books matching your search. Try different keywords or browse our categories.</p>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
