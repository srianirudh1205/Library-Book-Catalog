const Review = require('../models/Review');
const Book = require('../models/Book');

// Add a review
exports.addReview = async (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;
    const userId = req.user.id;

    // Check if user already reviewed this book
    const existingReview = await Review.findOne({ book: bookId, user: userId });
    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this book' });
    }

    const review = new Review({
      book: bookId,
      user: userId,
      rating,
      comment
    });

    await review.save();

    // Update book rating stats
    const reviews = await Review.find({ book: bookId });
    const numReviews = reviews.length;
    const averageRating = reviews.reduce((acc, curr) => acc + curr.rating, 0) / numReviews;

    await Book.findByIdAndUpdate(bookId, {
      averageRating: averageRating.toFixed(1),
      numReviews
    });

    // Populate user info before sending back
    const populatedReview = await review.populate('user', 'name email');

    res.status(201).json(populatedReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get reviews for a book
exports.getBookReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ book: req.params.bookId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a review (Admin or Owner)
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Check if user is owner or admin
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const bookId = review.book;
    await review.deleteOne();

    // Update book rating stats
    const reviews = await Review.find({ book: bookId });
    const numReviews = reviews.length;
    const averageRating = numReviews > 0 
      ? reviews.reduce((acc, curr) => acc + curr.rating, 0) / numReviews
      : 0;

    await Book.findByIdAndUpdate(bookId, {
      averageRating: averageRating.toFixed(1),
      numReviews
    });

    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
