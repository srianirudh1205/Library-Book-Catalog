const BorrowRecord = require('../models/BorrowRecord');
const Book = require('../models/Book');

// @desc    Borrow a book
// @route   POST /api/borrow
exports.borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    // Check if book is available
    // Prevent Admins from borrowing books
    if (req.user.role === 'admin') {
      return res.status(403).json({ message: 'Administrators cannot borrow books. Please use a student account.' });
    }

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (!book.availabilityStatus) return res.status(400).json({ message: 'Book is not available' });

    // Calculate due date (e.g., 14 days from now)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const record = new BorrowRecord({
      userId,
      bookId,
      dueDate,
    });

    await record.save();

    // Update book status
    book.availabilityStatus = false;
    await book.save();

    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Return a book
// @route   PUT /api/borrow/return/:id
exports.returnBook = async (req, res) => {
  try {
    const recordId = req.params.id;
    const userId = req.user.id;

    const record = await BorrowRecord.findById(recordId);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    
    // Check if user is returning their own book or is an admin
    if (record.userId.toString() !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    
    if (record.status === 'returned') return res.status(400).json({ message: 'Book already returned' });

    record.status = 'returned';
    record.returnDate = new Date();
    await record.save();

    // Update book status
    const book = await Book.findById(record.bookId);
    if (book) {
      book.availabilityStatus = true;
      await book.save();
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get user's borrow history
// @route   GET /api/borrow/history
exports.getBorrowHistory = async (req, res) => {
  try {
    const records = await BorrowRecord.find({ userId: req.user.id }).populate('bookId');
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all borrow records (Admin only)
// @route   GET /api/borrow/all
exports.getAllBorrowRecords = async (req, res) => {
  try {
    const records = await BorrowRecord.find().populate('bookId').populate('userId', 'name email');
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
