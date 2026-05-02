const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Book = require('./models/Book');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding');

    // Clear existing
    await User.deleteMany({});
    await Book.deleteMany({});

    // Create Admin
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    const admin = new User({
      name: 'Admin User',
      email: 'admin@library.com',
      password: hashedPassword,
      role: 'admin',
    });
    await admin.save();
    console.log('Admin user created (admin@library.com / admin123)');

    // 100 Books (10 categories x 10 books)
    const books = [
      // Fiction
      { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', description: 'The Jazz Age in Long Island.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg', isbn: '978-0743273565' },
      { title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', description: 'Racial injustice in the American South.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780060935467-L.jpg', isbn: '978-0060935467' },
      { title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', description: 'A journey of self-discovery.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg', isbn: '978-0062315007' },
      { title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Fiction', description: 'Teenage angst and alienation.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780316769174-L.jpg', isbn: '978-0316769174' },
      { title: 'Brave New World', author: 'Aldous Huxley', category: 'Fiction', description: 'A futuristic society of control.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg', isbn: '978-0060850524' },
      { title: 'Animal Farm', author: 'George Orwell', category: 'Fiction', description: 'A political allegory of power.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg', isbn: '978-0451526342' },
      { title: 'The Midnight Library', author: 'Matt Haig', category: 'Fiction', description: 'Choices that define a life.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg', isbn: '978-0525559474' },
      { title: 'Little Fires Everywhere', author: 'Celeste Ng', category: 'Fiction', description: 'Weight of secrets in Shaker Heights.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780735224292-L.jpg', isbn: '978-0735224292' },
      { title: 'Normal People', author: 'Sally Rooney', category: 'Fiction', description: 'Complex relationship of two young adults.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781984822178-L.jpg', isbn: '978-1984822178' },
      { title: 'The Goldfinch', author: 'Donna Tartt', category: 'Fiction', description: 'A young man haunted by a painting.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780316055437-L.jpg', isbn: '978-0316055437' },

      // Science Fiction (Dune series + extras)
      { title: 'Dune', author: 'Frank Herbert', category: 'Science Fiction', description: 'Deluxe Edition (1965).', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780593099322-L.jpg', isbn: '978-0593099322' },
      { title: 'Dune Messiah', author: 'Frank Herbert', category: 'Science Fiction', description: 'Deluxe Edition (1969).', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780593201732-L.jpg', isbn: '978-0593201732' },
      { title: 'Children of Dune', author: 'Frank Herbert', category: 'Science Fiction', description: 'Deluxe Edition (1976).', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780593201749-L.jpg', isbn: '978-0593201749' },
      { title: 'God Emperor of Dune', author: 'Frank Herbert', category: 'Science Fiction', description: 'Deluxe Edition (1981).', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780593201756-L.jpg', isbn: '978-0593201756' },
      { title: 'Heretics of Dune', author: 'Frank Herbert', category: 'Science Fiction', description: 'Deluxe Edition (1984).', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780593201763-L.jpg', isbn: '978-0593201763' },
      { title: 'Chapterhouse: Dune', author: 'Frank Herbert', category: 'Science Fiction', description: 'Deluxe Edition (1985).', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780593201770-L.jpg', isbn: '978-0593201770' },
      { title: '1984', author: 'George Orwell', category: 'Science Fiction', description: 'Big Brother is watching.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg', isbn: '978-0451524935' },
      { title: 'Project Hail Mary', author: 'Andy Weir', category: 'Science Fiction', description: 'Science and survival.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg', isbn: '978-0593135204' },
      { title: 'Foundation', author: 'Isaac Asimov', category: 'Science Fiction', description: 'Psychohistory and the fall of empires.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780553293357-L.jpg', isbn: '978-0553293357' },
      { title: 'The Martian', author: 'Andy Weir', category: 'Science Fiction', description: 'Stuck on Mars.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780804139021-L.jpg', isbn: '978-0804139021' },

      // Technology
      { title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', description: 'Mastering software craftsmanship.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg', isbn: '978-0132350884' },
      { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', category: 'Technology', description: 'Your journey to mastery.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg', isbn: '978-0135957059' },
      { title: 'Refactoring', author: 'Martin Fowler', category: 'Technology', description: 'Improving existing code.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780134757599-L.jpg', isbn: '978-0134757599' },
      { title: 'Design Patterns', author: 'Erich Gamma', category: 'Technology', description: 'Reusable object-oriented software.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780201633610-L.jpg', isbn: '978-0201633610' },
      { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', category: 'Technology', description: 'Unearthing the best of JS.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780596517748-L.jpg', isbn: '978-0596517748' },
      { title: 'Code Complete', author: 'Steve McConnell', category: 'Technology', description: 'A practical guide to software construction.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780735619678-L.jpg', isbn: '978-0735619678' },
      { title: 'The Mythical Man-Month', author: 'Frederick Brooks', category: 'Technology', description: 'Essays on software engineering.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780201835953-L.jpg', isbn: '978-0201835953' },
      { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', category: 'Technology', description: 'Modern introduction to programming.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781593279509-L.jpg', isbn: '978-1593279509' },
      { title: 'Grokking Algorithms', author: 'Aditya Bhargava', category: 'Technology', description: 'An illustrated guide.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781617292231-L.jpg', isbn: '978-1617292231' },
      { title: 'Soft Skills', author: 'John Sonmez', category: 'Technology', description: 'Life manual for developers.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781617292392-L.jpg', isbn: '978-1617292392' },

      // Self-Help
      { title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', description: 'Tiny changes, remarkable results.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg', isbn: '978-0735211292' },
      { title: '11 Rules for Life', author: 'Chetan Bhagat', category: 'Self-Help', description: 'Modern life wisdom.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9789356244122-L.jpg', isbn: '978-9356244122' },
      { title: 'Can\'t Hurt Me', author: 'David Goggins', category: 'Self-Help', description: 'Master your mind.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg', isbn: '978-1544512280' },
      { title: 'The 7 Habits of Highly Effective People', author: 'Stephen Covey', category: 'Self-Help', description: 'Personal change through habits.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780743269513-L.jpg', isbn: '978-0743269513' },
      { title: 'How to Win Friends and Influence People', author: 'Dale Carnegie', category: 'Self-Help', description: 'Master communication.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg', isbn: '978-0671027032' },
      { title: 'Man\'s Search for Meaning', author: 'Viktor Frankl', category: 'Self-Help', description: 'Finding purpose in suffering.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg', isbn: '978-0807014295' },
      { title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', category: 'Self-Help', description: 'Counterintuitive approach to a good life.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg', isbn: '978-0062457714' },
      { title: 'Daring Greatly', author: 'Brené Brown', category: 'Self-Help', description: 'The power of vulnerability.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781592407330-L.jpg', isbn: '978-1592407330' },
      { title: 'Meditations', author: 'Marcus Aurelius', category: 'Self-Help', description: 'Stoic philosophy for life.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780812968255-L.jpg', isbn: '978-0812968255' },
      { title: 'The Power of Now', author: 'Eckhart Tolle', category: 'Self-Help', description: 'Spiritual enlightenment.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg', isbn: '978-1577314806' },

      // Productivity
      { title: 'Deep Work', author: 'Cal Newport', category: 'Productivity', description: 'Focused success.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg', isbn: '978-1455586691' },
      { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', category: 'Productivity', description: 'Systems of thought.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780374275631-L.jpg', isbn: '978-0374275631' },
      { title: 'Getting Things Done', author: 'David Allen', category: 'Productivity', description: 'Stress-free productivity.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780142000281-L.jpg', isbn: '978-0142000281' },
      { title: 'The 4-Hour Workweek', author: 'Timothy Ferriss', category: 'Productivity', description: 'Escape the 9-5.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780307465351-L.jpg', isbn: '978-0307465351' },
      { title: 'Essentialism', author: 'Greg McKeown', category: 'Productivity', description: 'The disciplined pursuit of less.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780804137386-L.jpg', isbn: '978-0804137386' },
      { title: 'Eat That Frog!', author: 'Brian Tracy', category: 'Productivity', description: 'Stop procrastinating.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781576754221-L.jpg', isbn: '978-1576754221' },
      { title: 'The One Thing', author: 'Gary Keller', category: 'Productivity', description: 'Surprisingly simple truth behind results.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781885167774-L.jpg', isbn: '978-1885167774' },
      { title: 'Indistractable', author: 'Nir Eyal', category: 'Productivity', description: 'Control your attention.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781948836302-L.jpg', isbn: '978-1948836302' },
      { title: 'Make Time', author: 'Jake Knapp', category: 'Productivity', description: 'Focus on what matters.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780525572428-L.jpg', isbn: '978-0525572428' },
      { title: 'The Power of Habit', author: 'Charles Duhigg', category: 'Productivity', description: 'Why we do what we do.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781400069286-L.jpg', isbn: '978-1400069286' },

      // Finance
      { title: 'The Psychology of Money', author: 'Morgan Housel', category: 'Finance', description: 'Wealth, greed, and happiness.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg', isbn: '978-0857197689' },
      { title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', category: 'Finance', description: 'What the rich teach their kids.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg', isbn: '978-1612680194' },
      { title: 'The Intelligent Investor', author: 'Benjamin Graham', category: 'Finance', description: 'Definitive book on value investing.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780060555665-L.jpg', isbn: '978-0060555665' },
      { title: 'The Little Book of Common Sense Investing', author: 'John C. Bogle', category: 'Finance', description: 'Only way to guarantee your fair share.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780470102107-L.jpg', isbn: '978-0470102107' },
      { title: 'I Will Teach You to Be Rich', author: 'Ramit Sethi', category: 'Finance', description: 'Automated personal finance.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780761147480-L.jpg', isbn: '978-0761147480' },
      { title: 'The Richest Man in Babylon', author: 'George S. Clason', category: 'Finance', description: 'Ancient secrets of wealth.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780451205360-L.jpg', isbn: '978-0451205360' },
      { title: 'A Random Walk Down Wall Street', author: 'Burton Malkiel', category: 'Finance', description: 'Time-tested strategy for investing.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780393081435-L.jpg', isbn: '978-0393081435' },
      { title: 'The Millionaire Next Door', author: 'Thomas J. Stanley', category: 'Finance', description: 'Surprising secrets of wealth.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780671015206-L.jpg', isbn: '978-0671015206' },
      { title: 'Your Money or Your Life', author: 'Vicki Robin', category: 'Finance', description: 'Transform your relationship with money.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780143115762-L.jpg', isbn: '978-0143115762' },
      { title: 'Think and Grow Rich', author: 'Napoleon Hill', category: 'Finance', description: 'Success through positive thinking.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg', isbn: '978-1585424337' },

      // History
      { title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', description: 'Brief history of humankind.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg', isbn: '978-0062316097' },
      { title: 'Guns, Germs, and Steel', author: 'Jared Diamond', category: 'History', description: 'Fates of human societies.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780393038910-L.jpg', isbn: '978-0393038910' },
      { title: 'The Silk Roads', author: 'Peter Frankopan', category: 'History', description: 'A new history of the world.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781101912379-L.jpg', isbn: '978-1101912379' },
      { title: 'Homo Deus', author: 'Yuval Noah Harari', category: 'History', description: 'Brief history of tomorrow.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062464316-L.jpg', isbn: '978-0062464316' },
      { title: '21 Lessons for the 21st Century', author: 'Yuval Noah Harari', category: 'History', description: 'Urgent issues of today.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780525512172-L.jpg', isbn: '978-0525512172' },
      { title: 'SPQR', author: 'Mary Beard', category: 'History', description: 'A history of ancient Rome.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780871404237-L.jpg', isbn: '978-0871404237' },
      { title: 'The Rise and Fall of the Third Reich', author: 'William L. Shirer', category: 'History', description: 'History of Nazi Germany.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781451651683-L.jpg', isbn: '978-1451651683' },
      { title: 'The Lessons of History', author: 'Will Durant', category: 'History', description: 'A survey of human heritage.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781439149959-L.jpg', isbn: '978-1439149959' },
      { title: 'Team of Rivals', author: 'Doris Kearns Goodwin', category: 'History', description: 'Political genius of Lincoln.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780684824901-L.jpg', isbn: '978-0684824901' },
      { title: 'The Wright Brothers', author: 'David McCullough', category: 'History', description: 'The story of flight.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781476728742-L.jpg', isbn: '978-1476728742' },

      // Mystery
      { title: 'The Silent Patient', author: 'Alex Michaelides', category: 'Mystery', description: 'Shocking act of violence.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg', isbn: '978-1250301697' },
      { title: 'Gone Girl', author: 'Gillian Flynn', category: 'Mystery', description: 'Missing wife, toxic marriage.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780307588364-L.jpg', isbn: '978-0307588364' },
      { title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', category: 'Mystery', description: 'Cold case mystery.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780307269751-L.jpg', isbn: '978-0307269751' },
      { title: 'And Then There Were None', author: 'Agatha Christie', category: 'Mystery', description: 'The ultimate mystery.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062073471-L.jpg', isbn: '978-0062073471' },
      { title: 'The Da Vinci Code', author: 'Dan Brown', category: 'Mystery', description: 'Conspiracy and symbols.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780385504201-L.jpg', isbn: '978-0385504201' },
      { title: 'Big Little Lies', author: 'Liane Moriarty', category: 'Mystery', description: 'Secrets of suburban lives.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780399167065-L.jpg', isbn: '978-0399167065' },
      { title: 'The Woman in the Window', author: 'A.J. Finn', category: 'Mystery', description: 'Agoraphobic woman witnesses a crime.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062678416-L.jpg', isbn: '978-0062678416' },
      { title: 'Sharp Objects', author: 'Gillian Flynn', category: 'Mystery', description: 'Troubled past meets dark present.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780307341556-L.jpg', isbn: '978-0307341556' },
      { title: 'The Guest List', author: 'Lucy Foley', category: 'Mystery', description: 'Murder at a wedding.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062868671-L.jpg', isbn: '978-0062868671' },
      { title: 'The Couple Next Door', author: 'Shari Lapena', category: 'Mystery', description: 'A missing baby and hidden truths.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780735221086-L.jpg', isbn: '978-0735221086' },

      // Fantasy
      { title: 'The Hobbit', author: 'J.R.R. Tolkien', category: 'Fantasy', description: 'Bilbo’s grand adventure.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780618260300-L.jpg', isbn: '978-0618260300' },
      { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', category: 'Fantasy', description: 'The boy who lived.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780590353403-L.jpg', isbn: '978-0590353403' },
      { title: 'A Game of Thrones', author: 'George R.R. Martin', category: 'Fantasy', description: 'Winter is coming.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780553103540-L.jpg', isbn: '978-0553103540' },
      { title: 'The Name of the Wind', author: 'Patrick Rothfuss', category: 'Fantasy', description: 'The story of Kvothe.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780756404079-L.jpg', isbn: '978-0756404079' },
      { title: 'Mistborn: The Final Empire', author: 'Brandon Sanderson', category: 'Fantasy', description: 'A world of ash and magic.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780765311788-L.jpg', isbn: '978-0765311788' },
      { title: 'The Way of Kings', author: 'Brandon Sanderson', category: 'Fantasy', description: 'Stormlight Archive begins.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780765326355-L.jpg', isbn: '978-0765326355' },
      { title: 'American Gods', author: 'Neil Gaiman', category: 'Fantasy', description: 'War between old and new gods.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780380973651-L.jpg', isbn: '978-0380973651' },
      { title: 'Circe', author: 'Madeline Miller', category: 'Fantasy', description: 'Life of a Greek goddess.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780316556347-L.jpg', isbn: '978-0316556347' },
      { title: 'The Night Circus', author: 'Erin Morgenstern', category: 'Fantasy', description: 'A magical competition.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780385534635-L.jpg', isbn: '978-0385534635' },
      { title: 'The Blade Itself', author: 'Joe Abercrombie', category: 'Fantasy', description: 'Dark and gritty fantasy.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781591025948-L.jpg', isbn: '978-1591025948' },

      // Biography
      { title: 'Steve Jobs', author: 'Walter Isaacson', category: 'Biography', description: 'The story of Apple’s visionary.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781451648539-L.jpg', isbn: '978-1451648539' },
      { title: 'Elon Musk', author: 'Ashlee Vance', category: 'Biography', description: 'SpaceX, Tesla, and the future.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062301239-L.jpg', isbn: '978-0062301239' },
      { title: 'Becoming', author: 'Michelle Obama', category: 'Biography', description: 'Life of the former First Lady.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781524763138-L.jpg', isbn: '978-1524763138' },
      { title: 'Long Walk to Freedom', author: 'Nelson Mandela', category: 'Biography', description: 'Struggle against apartheid.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780316545228-L.jpg', isbn: '978-0316545228' },
      { title: 'Shoe Dog', author: 'Phil Knight', category: 'Biography', description: 'The story of Nike.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781501135910-L.jpg', isbn: '978-1501135910' },
      { title: 'Open', author: 'Andre Agassi', category: 'Biography', description: 'Life on and off the court.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780307268198-L.jpg', isbn: '978-0307268198' },
      { title: 'Alexander Hamilton', author: 'Ron Chernow', category: 'Biography', description: 'Founding father’s life.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781594200090-L.jpg', isbn: '978-1594200090' },
      { title: 'Leonardo da Vinci', author: 'Walter Isaacson', category: 'Biography', description: 'The ultimate Renaissance man.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9781501139154-L.jpg', isbn: '978-1501139154' },
      { title: 'The Diary of a Young Girl', author: 'Anne Frank', category: 'Biography', description: 'Hiding from the Nazis.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780385473781-L.jpg', isbn: '978-0385473781' },
      { title: 'Churchill: A Life', author: 'Martin Gilbert', category: 'Biography', description: 'Definitive biography of Winston Churchill.', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780805023961-L.jpg', isbn: '978-0805023961' }
    ];

    await Book.insertMany(books);
    console.log(`${books.length} sample books added`);

    mongoose.disconnect();
    console.log('Seeding completed. Exiting.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
