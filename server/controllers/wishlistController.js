const User = require('../models/User');

// @desc    Toggle book in wishlist
// @route   POST /api/wishlist/toggle/:bookId
exports.toggleWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { bookId } = req.params;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const index = user.wishlist.indexOf(bookId);
    let action = '';

    if (index === -1) {
      user.wishlist.push(bookId);
      action = 'added';
    } else {
      user.wishlist.splice(index, 1);
      action = 'removed';
    }

    await user.save();
    res.json({ message: `Book ${action} successfully`, wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get wishlist books
// @route   GET /api/wishlist
exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('wishlist');
    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
