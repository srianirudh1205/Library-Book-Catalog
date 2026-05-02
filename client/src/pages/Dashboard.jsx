import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Book, Calendar, Clock, CheckCircle, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [borrowHistory, setBorrowHistory] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active'); // 'active', 'history', 'wishlist'

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [historyRes, wishlistRes] = await Promise.all([
          axios.get('http://localhost:5000/api/borrow/history'),
          axios.get('http://localhost:5000/api/wishlist')
        ]);
        setBorrowHistory(historyRes.data);
        setWishlist(wishlistRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleReturn = async (recordId) => {
    try {
      await axios.put(`http://localhost:5000/api/borrow/return/${recordId}`);
      // Update local state
      setBorrowHistory(borrowHistory.map(record =>
        record._id === recordId
          ? { ...record, status: 'returned', returnDate: new Date().toISOString() }
          : record
      ));
    } catch (err) {
      console.error(err);
      alert('Failed to return book');
    }
  };

  const getStatusBadge = (record) => {
    if (record.status === 'returned') {
      return <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold border border-slate-200 flex items-center gap-1 w-max"><CheckCircle size={12} /> Returned</span>;
    }

    const dueDate = new Date(record.dueDate);
    const isOverdue = dueDate < new Date();

    if (isOverdue) {
      return <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-xs font-bold border border-rose-200 flex items-center gap-1 w-max"><Clock size={12} /> Overdue</span>;
    }

    return <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold border border-indigo-200 flex items-center gap-1 w-max"><Clock size={12} /> Borrowed</span>;
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  const activeBorrows = borrowHistory.filter(r => r.status === 'borrowed' || r.status === 'overdue');
  const pastBorrows = borrowHistory.filter(r => r.status === 'returned');

  return (
    <div className="animate-in fade-in duration-500 max-w-6xl mx-auto px-6 pt-20 pb-24">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">My Dashboard</h1>
          <p className="text-slate-300 text-lg">Welcome back, {user.name}. Here's your reading activity.</p>
        </div>
        <div className="glass px-6 py-4 rounded-2xl flex gap-6 border-indigo-100 shadow-indigo-100/50">
          <div className="text-center">
            <p className="text-2xl font-bold text-indigo-400">{activeBorrows.length}</p>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active</p>
          </div>
          <div className="w-px bg-white/10"></div>
          <div className="text-center">
            <p className="text-2xl font-bold text-rose-400">{wishlist.length}</p>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Saved</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-10 border-b border-white/5 pb-px">
        {[
          { id: 'active', label: 'Active Books', icon: Book },
          { id: 'wishlist', label: 'Wishlist', icon: Heart },
          { id: 'history', label: 'History', icon: Clock }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-4 font-bold text-sm transition-all relative ${activeTab === tab.id ? 'text-indigo-400' : 'text-slate-400 hover:text-white'
              }`}
          >
            <tab.icon size={18} />
            {tab.label}
            {activeTab === tab.id && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-full" />
            )}
          </button>
        ))}
      </div>

      <div className="mb-12">
        {activeTab === 'active' && (
          <>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Book className="text-indigo-400" />
              Books you are reading
            </h2>

            {activeBorrows.length === 0 ? (
              <div className="glass p-12 text-center rounded-[2.5rem] border-dashed border-2 border-white/10">
                <p className="text-slate-400 mb-6 font-medium text-lg">You don't have any active borrowed books.</p>
                <Link to="/" onClick={() => window.scrollTo(0, 0)} className="inline-flex items-center gap-2 bg-indigo-600/10 text-indigo-400 px-8 py-3 rounded-2xl font-bold hover:bg-indigo-600/20 transition-all">
                  Browse Catalog <ArrowRight size={18} />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeBorrows.map(record => (
                  <div key={record._id} className="glass rounded-4xl p-8 border border-white/10 flex flex-col h-full hover:border-indigo-500/30 transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="font-black text-xl text-white line-clamp-1 flex-1 pr-2 group-hover:text-indigo-400 transition-colors" title={record.bookId?.title}>
                        {record.bookId?.title || 'Unknown Book'}
                      </h3>
                      {getStatusBadge(record)}
                    </div>

                    <p className="text-sm font-bold text-slate-500 mb-8 flex-1">by {record.bookId?.author}</p>

                    <div className="bg-white/5 rounded-2xl p-5 mb-8 space-y-3 border border-white/5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500 font-black uppercase tracking-widest flex items-center gap-1.5"><Calendar size={12} /> Borrowed</span>
                        <span className="font-bold text-slate-300">{new Date(record.borrowDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500 font-black uppercase tracking-widest flex items-center gap-1.5"><Clock size={12} /> Due Date</span>
                        <span className={`font-bold ${new Date(record.dueDate) < new Date() ? 'text-rose-400' : 'text-slate-300'}`}>
                          {new Date(record.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleReturn(record._id)}
                      className="w-full py-4 bg-white text-slate-900 font-black rounded-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-xl"
                    >
                      Return Book
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'wishlist' && (
          <>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Heart className="text-rose-400" />
              Your Wishlist
            </h2>
            {wishlist.length === 0 ? (
              <div className="glass p-12 text-center rounded-[2.5rem] border-dashed border-2 border-white/10">
                <p className="text-slate-400 mb-6 font-medium text-lg">Your wishlist is empty.</p>
                <Link to="/" onClick={() => window.scrollTo(0, 0)} className="inline-flex items-center gap-2 bg-rose-500/10 text-rose-400 px-8 py-3 rounded-2xl font-bold hover:bg-rose-500/20 transition-all">
                  Explore Books <ArrowRight size={18} />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {wishlist.map(book => (
                  <BookCard key={book._id} book={book} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'history' && (
          <>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Clock className="text-emerald-400" />
              Reading History
            </h2>
            {pastBorrows.length === 0 ? (
              <div className="glass p-12 text-center rounded-[2.5rem] border border-white/5">
                <p className="text-slate-500">No past activity found.</p>
              </div>
            ) : (
              <div className="glass rounded-[2.5rem] overflow-hidden border border-white/10">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/10 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
                        <th className="p-6">Book</th>
                        <th className="p-6">Borrowed</th>
                        <th className="p-6">Returned</th>
                        <th className="p-6">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {pastBorrows.map(record => (
                        <tr key={record._id} className="hover:bg-white/5 transition-colors">
                          <td className="p-6">
                            <p className="font-black text-white text-lg">{record.bookId?.title}</p>
                            <p className="text-xs font-bold text-slate-500">by {record.bookId?.author}</p>
                          </td>
                          <td className="p-6 text-sm font-bold text-slate-400">{new Date(record.borrowDate).toLocaleDateString()}</td>
                          <td className="p-6 text-sm font-bold text-slate-400">{new Date(record.returnDate).toLocaleDateString()}</td>
                          <td className="p-6">{getStatusBadge(record)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
