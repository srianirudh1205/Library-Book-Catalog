const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const {
  borrowBook,
  returnBook,
  getBorrowHistory,
  getAllBorrowRecords
} = require('../controllers/borrowController');

const router = express.Router();

// User routes
router.post('/', authMiddleware, borrowBook);
router.put('/return/:id', authMiddleware, returnBook);
router.get('/history', authMiddleware, getBorrowHistory);

// Admin routes
router.get('/all', [authMiddleware, adminMiddleware], getAllBorrowRecords);

module.exports = router;
