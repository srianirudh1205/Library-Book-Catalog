import { useState, useEffect } from 'react';
import axios from 'axios';
import { Book, Users, Plus, Trash2, Edit3, X, Check, Type, Tag, AlignLeft, Hash, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';

const AdminPanel = () => {
  const [books, setBooks] = useState([]);
  const [records, setRecords] = useState([]);
  const [activeTab, setActiveTab] = useState('inventory');
  const [loading, setLoading] = useState(true);
  const [recordFilter, setRecordFilter] = useState('all'); // 'all', 'active', 'returned'
  const [bookFilter, setBookFilter] = useState('all'); // 'all', 'available', 'borrowed'
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({ title: '', author: '', category: '', description: '', imageUrl: '', isbn: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [booksRes, recordsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/books'),
        axios.get('http://localhost:5000/api/borrow/all')
      ]);
      setBooks(booksRes.data);
      setRecords(recordsRes.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`http://localhost:5000/api/books/${id}`);
        setBooks(books.filter(b => b._id !== id));
      } catch (err) {
        alert('Failed to delete book');
      }
    }
  };

  const handleOpenModal = (book = null) => {
    if (book) {
      setEditingBook(book);
      setFormData({ title: book.title, author: book.author, category: book.category, description: book.description, imageUrl: book.imageUrl || '', isbn: book.isbn || '' });
    } else {
      setEditingBook(null);
      setFormData({ title: '', author: '', category: '', description: '', imageUrl: '', isbn: '' });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        const res = await axios.put(`http://localhost:5000/api/books/${editingBook._id}`, formData);
        setBooks(books.map(b => b._id === editingBook._id ? res.data : b));
      } else {
        const res = await axios.post('http://localhost:5000/api/books', formData);
        setBooks([res.data, ...books]); // Add to top of list
      }
      setShowModal(false);
    } catch (err) {
      console.error('Save error:', err);
      alert(`Failed to save book: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500 px-6 pt-20 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
        <p className="text-slate-300">Manage library inventory and monitor borrowing activities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div 
          className={`glass p-8 rounded-[2.5rem] flex items-center gap-6 cursor-pointer transition-all hover:scale-[1.02] active:scale-95 group ${activeTab === 'inventory' && bookFilter === 'all' ? 'ring-2 ring-indigo-500 bg-white/10' : 'hover:bg-white/5'}`}
          onClick={() => { setActiveTab('inventory'); setBookFilter('all'); }}
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-indigo-600/10">
            <Book size={32} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Total Catalog</p>
            <p className="text-4xl font-black text-white leading-none">{books.length}</p>
          </div>
        </div>
        <div 
          className={`glass p-8 rounded-[2.5rem] flex items-center gap-6 cursor-pointer transition-all hover:scale-[1.02] active:scale-95 group ${((activeTab === 'activity' && recordFilter === 'active') || (activeTab === 'inventory' && bookFilter === 'borrowed')) ? 'ring-2 ring-rose-500 bg-white/10' : 'hover:bg-white/5'}`}
          onClick={() => { setActiveTab('inventory'); setBookFilter('borrowed'); }}
        >
          <div className="w-16 h-16 rounded-2xl bg-rose-600/20 flex items-center justify-center text-rose-400 group-hover:bg-rose-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-rose-600/10">
            <Users size={32} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Out on Loan</p>
            <p className="text-4xl font-black text-white leading-none">{books.filter(b => !b.availabilityStatus).length}</p>
          </div>
        </div>
        <div 
          className={`glass p-8 rounded-[2.5rem] flex items-center gap-6 cursor-pointer transition-all hover:scale-[1.02] active:scale-95 group ${activeTab === 'inventory' && bookFilter === 'available' ? 'ring-2 ring-emerald-500 bg-white/10' : 'hover:bg-white/5'}`}
          onClick={() => { setActiveTab('inventory'); setBookFilter('available'); }}
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-600/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-emerald-600/10">
            <Check size={32} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">On Shelves</p>
            <p className="text-4xl font-black text-white leading-none">{books.filter(b => b.availabilityStatus).length}</p>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden">
        <div className="flex border-b border-white/10">
          <button 
            className={`px-8 py-4 font-semibold text-sm transition-colors ${activeTab === 'inventory' ? 'border-b-2 border-indigo-400 text-indigo-400' : 'text-slate-400 hover:text-white'}`}
            onClick={() => setActiveTab('inventory')}
          >
            Book Inventory
          </button>
          <button 
            className={`px-8 py-4 font-semibold text-sm transition-colors ${activeTab === 'activity' ? 'border-b-2 border-indigo-400 text-indigo-400' : 'text-slate-400 hover:text-white'}`}
            onClick={() => setActiveTab('activity')}
          >
            Borrowing Activity
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'inventory' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Catalog Management</h2>
                  <div className="flex gap-2 mt-2">
                    {['all', 'available', 'borrowed'].map(filter => (
                      <button
                        key={filter}
                        onClick={() => setBookFilter(filter)}
                        className={`text-xs px-3 py-1.5 rounded-lg transition-all font-bold uppercase tracking-wider ${
                          bookFilter === filter 
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                            : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={() => handleOpenModal()}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-xl flex items-center gap-2 transition"
                >
                  <Plus size={18} /> Add New Book
                </button>
              </div>

              <div className="overflow-x-auto pb-4">
                <table className="w-full text-left border-separate border-spacing-y-3">
                  <thead>
                    <tr className="text-slate-500 text-[10px] font-black uppercase tracking-[0.25em]">
                      <th className="px-6 py-4">Knowledge Asset</th>
                      <th className="px-6 py-4">Author / Creator</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books
                      .filter(book => {
                        if (bookFilter === 'available') return book.availabilityStatus;
                        if (bookFilter === 'borrowed') return !book.availabilityStatus;
                        return true;
                      })
                      .map(book => {
                        const activeRecord = records.find(r => r.bookId?._id === book._id && r.status !== 'returned');
                        return (
                          <tr key={book._id} className="group hover:scale-[1.01] transition-all duration-300">
                            <td className="px-6 py-5 bg-white/5 first:rounded-l-2xl border-y border-l border-white/5 group-hover:border-indigo-500/30 group-hover:bg-white/10 transition-all">
                              <p className="font-black text-white text-lg group-hover:text-indigo-400 transition-colors">{book.title}</p>
                              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Ref: {book._id.slice(-6)}</p>
                            </td>
                            <td className="px-6 py-5 bg-white/5 border-y border-white/5 group-hover:border-indigo-500/30 group-hover:bg-white/10 transition-all text-slate-300 font-bold">
                              {book.author}
                            </td>
                            <td className="px-6 py-5 bg-white/5 border-y border-white/5 group-hover:border-indigo-500/30 group-hover:bg-white/10 transition-all">
                              <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
                                {book.category}
                              </span>
                            </td>
                            <td className="px-6 py-5 bg-white/5 border-y border-white/5 group-hover:border-indigo-500/30 group-hover:bg-white/10 transition-all">
                              {book.availabilityStatus ? (
                                <span className="text-emerald-400 text-[10px] font-black bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 uppercase tracking-widest">Available</span>
                              ) : (
                                <div className="flex flex-col gap-1.5">
                                  <span className="text-rose-400 text-[10px] font-black bg-rose-500/10 px-3 py-1.5 rounded-full border border-rose-500/20 uppercase tracking-widest w-max">Borrowed</span>
                                  {activeRecord && (
                                    <span className="text-[9px] text-slate-500 font-bold ml-1 uppercase tracking-tighter italic">by {activeRecord.userId?.name}</span>
                                  )}
                                </div>
                              )}
                            </td>
                            <td className="px-6 py-5 bg-white/5 last:rounded-r-2xl border-y border-r border-white/5 group-hover:border-indigo-500/30 group-hover:bg-white/10 transition-all text-right">
                              <div className="flex justify-end gap-2">
                                <button onClick={() => handleOpenModal(book)} className="p-3 text-indigo-400 hover:bg-indigo-500 hover:text-white rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20" title="Edit">
                                  <Edit3 size={18} />
                                </button>
                                <button onClick={() => handleDeleteBook(book._id)} className="p-3 text-rose-400 hover:bg-rose-500 hover:text-white rounded-xl transition-all shadow-lg hover:shadow-rose-500/20" title="Delete">
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
                {books.filter(book => {
                  if (bookFilter === 'available') return book.availabilityStatus;
                  if (bookFilter === 'borrowed') return !book.availabilityStatus;
                  return true;
                }).length === 0 && (
                  <div className="p-12 text-center text-slate-500">
                    No books found matching this filter.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
                  <div className="flex gap-2 mt-2">
                    {['all', 'active', 'returned'].map(filter => (
                      <button
                        key={filter}
                        onClick={() => setRecordFilter(filter)}
                        className={`text-xs px-3 py-1.5 rounded-lg transition-all font-bold uppercase tracking-wider ${
                          recordFilter === filter 
                            ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20' 
                            : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 border-y border-white/10 text-slate-300 text-sm uppercase tracking-wider">
                      <th className="p-4 font-semibold">User</th>
                      <th className="p-4 font-semibold">Book</th>
                      <th className="p-4 font-semibold">Borrowed On</th>
                      <th className="p-4 font-semibold">Due/Returned</th>
                      <th className="p-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {records
                      .filter(record => {
                        if (recordFilter === 'active') return record.status === 'borrowed' || record.status === 'overdue';
                        if (recordFilter === 'returned') return record.status === 'returned';
                        return true;
                      })
                      .map(record => (
                        <tr key={record._id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4">
                            <p className="font-medium text-white">{record.userId?.name}</p>
                            <p className="text-xs text-slate-400">{record.userId?.email}</p>
                          </td>
                          <td className="p-4 text-slate-200">{record.bookId?.title}</td>
                          <td className="p-4 text-sm text-slate-300">{new Date(record.borrowDate).toLocaleDateString()}</td>
                          <td className="p-4 text-sm text-slate-300">
                            {record.status === 'returned' 
                              ? new Date(record.returnDate).toLocaleDateString() 
                              : new Date(record.dueDate).toLocaleDateString()
                            }
                          </td>
                          <td className="p-4">
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                              record.status === 'returned' ? 'bg-emerald-500/10 text-emerald-400' :
                              record.status === 'overdue' ? 'bg-rose-500/10 text-rose-400' : 'bg-indigo-500/10 text-indigo-400'
                            }`}>
                              {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
                {records.filter(record => {
                  if (recordFilter === 'active') return record.status === 'borrowed' || record.status === 'overdue';
                  if (recordFilter === 'returned') return record.status === 'returned';
                  return true;
                }).length === 0 && (
                  <div className="p-12 text-center text-slate-500">
                    No borrowing records found matching this filter.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Add/Edit Book */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-xl animate-in fade-in">
          <div className="glass-dark w-full max-w-2xl rounded-[3rem] shadow-[0_0_50px_-12px_rgba(79,70,229,0.3)] overflow-hidden border border-white/10 ring-1 ring-white/5">
            
            {/* Modal Header */}
            <div className="relative p-8 border-b border-white/10 overflow-hidden">
              <div className="absolute top-0 right-0 p-12 bg-indigo-500/10 blur-[60px] rounded-full"></div>
              <div className="relative flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                    {editingBook ? <Edit3 size={24} className="text-white" /> : <Plus size={24} className="text-white" />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight">{editingBook ? 'Update Masterpiece' : 'Add New Entry'}</h3>
                    <p className="text-slate-400 text-sm font-medium">Populate the library catalog with fresh knowledge</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowModal(false)} 
                  className="text-slate-400 hover:text-white transition-all p-2.5 hover:bg-white/10 rounded-2xl border border-transparent hover:border-white/10"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-8">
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
                      placeholder="e.g. The Great Gatsby"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                      <Users size={14} className="text-indigo-400" /> Author
                    </label>
                    <input 
                      required 
                      type="text" 
                      value={formData.author} 
                      onChange={e => setFormData({...formData, author: e.target.value})} 
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium" 
                      placeholder="e.g. F. Scott Fitzgerald"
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
                        placeholder="Fiction"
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
                        placeholder="Optional" 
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
                      placeholder="Brief overview of the book..."
                    ></textarea>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">
                      <LinkIcon size={14} className="text-indigo-400" /> Cover Image URL
                    </label>
                    <div className="relative group">
                      <input 
                        type="text" 
                        placeholder="https://example.com/cover.jpg" 
                        value={formData.imageUrl} 
                        onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
                        className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 focus:outline-none transition-all text-white font-medium text-sm placeholder:text-white/10" 
                      />
                      {formData.imageUrl && (
                        <div className="mt-4 relative h-32 rounded-2xl overflow-hidden border border-white/10 bg-white/5 group-hover:border-indigo-500/50 transition-colors">
                           <img 
                            src={formData.imageUrl} 
                            alt="Preview" 
                            className="w-full h-full object-cover opacity-80"
                            onError={(e) => e.target.style.display = 'none'}
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">Image Preview</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-10 flex flex-col sm:flex-row justify-end gap-4 border-t border-white/10 mt-8">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)} 
                  className="order-2 sm:order-1 px-8 py-4 text-slate-400 font-bold hover:text-white hover:bg-white/5 rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                  Discard Changes
                </button>
                <button 
                  type="submit" 
                  className="order-1 sm:order-2 px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all hover:-translate-y-1 shadow-xl shadow-indigo-600/20 active:scale-95 flex items-center justify-center gap-3 group"
                >
                  {editingBook ? 'Update Catalog' : 'Save New Book'}
                  <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <Check size={14} />
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
