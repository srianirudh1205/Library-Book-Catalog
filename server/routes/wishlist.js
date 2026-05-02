const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { toggleWishlist, getWishlist } = require('../controllers/wishlistController');

// @route   POST api/wishlist/toggle/:bookId
// @desc    Toggle book in wishlist
// @access  Private
router.post('/toggle/:bookId', authMiddleware, toggleWishlist);

// @route   GET api/wishlist
// @desc    Get user wishlist
// @access  Private
router.get('/', authMiddleware, getWishlist);

module.exports = router;
