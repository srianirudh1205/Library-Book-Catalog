const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { addReview, getBookReviews, deleteReview } = require('../controllers/reviewController');

// @route   POST api/reviews
// @desc    Add a review
// @access  Private
router.post('/', authMiddleware, addReview);

// @route   GET api/reviews/book/:bookId
// @desc    Get reviews for a book
// @access  Public
router.get('/book/:bookId', getBookReviews);

// @route   DELETE api/reviews/:id
// @desc    Delete a review
// @access  Private
router.delete('/:id', authMiddleware, deleteReview);

module.exports = router;
