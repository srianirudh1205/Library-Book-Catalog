const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

const router = express.Router();

// Public routes
router.get('/', getAllBooks);
router.get('/:id', getBookById);

// Admin only routes
router.post('/', [authMiddleware, adminMiddleware], createBook);
router.put('/:id', [authMiddleware, adminMiddleware], updateBook);
router.delete('/:id', [authMiddleware, adminMiddleware], deleteBook);

module.exports = router;
