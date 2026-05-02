const mongoose = require('mongoose');
require('dotenv').config();
const Book = require('./models/Book');

const updateImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected. Fetching book covers from Google Books...');

    const books = await Book.find({});

    // Local images map for specific books we know we already have
    const localImageMap = {
      'To Kill a Mockingbird': '/images/mockingbird.png',
      '1984': '/images/1984.png',
      'The Great Gatsby': '/images/gatsby.png',
      'Clean Code': '/images/cleancode.png',
      'The Pragmatic Programmer': '/images/pragmatic.png',
      'Atomic Habits': '/images/atomic_habits.png',
      'The Alchemist': '/images/alchemist.png',
      'Brave New World': '/images/brave_new_world.png',
      '11 rules for life: secrets to level up': '/images/11_rules_for_life.png',
      '400 days': '/images/400_days.png',
      '12 Years: My Messed-up Love Story': '/images/12_years.png'
    };

    let updatedCount = 0;

    for (const book of books) {
      let newImageUrl = '';

      if (localImageMap[book.title]) {
        newImageUrl = localImageMap[book.title];
      }
      else if (book.isbn) {
        try {
          // Use Google Books API to find the real cover using the ISBN
          const cleanIsbn = book.isbn.replace(/-/g, '');
          const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${cleanIsbn}`);
          const data = await response.json();

          if (data.items && data.items.length > 0) {
            const volumeInfo = data.items[0].volumeInfo;
            if (volumeInfo.imageLinks && volumeInfo.imageLinks.thumbnail) {
              // Ensure URL is https
              newImageUrl = volumeInfo.imageLinks.thumbnail.replace('http:', 'https:');
              // Optionally remove the zoom=1 parameter to get a slightly better quality image
              newImageUrl = newImageUrl.replace('&zoom=1', '&zoom=0');
            }
          }
        } catch (err) {
          console.log(`Failed to fetch from Google Books for: ${book.title}`);
        }
      }

      // If Google Books failed or didn't have it, fallback to the abstract background
      // so we don't get the invisible transparent blocks again
      if (!newImageUrl) {
        newImageUrl = '/images/bg-abstract.png';
      }

      if (book.imageUrl !== newImageUrl) {
        book.imageUrl = newImageUrl;
        await book.save();
        console.log(`Updated poster for: ${book.title}`);
        updatedCount++;
      }
    }

    console.log(`\nSuccess! Updated ${updatedCount} books.`);
    process.exit(0);
  } catch (err) {
    console.error('Error updating images:', err);
    process.exit(1);
  }
};

updateImages();
