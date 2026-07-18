import mongoose from 'mongoose';

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/learn-frame-hub', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

console.log('Database setup complete. Make sure MongoDB is running on your system.');
console.log('To install MongoDB locally:');
console.log('1. Download from https://www.mongodb.com/try/download/community');
console.log('2. Install and start the MongoDB service');
console.log('3. Run: npm run server');

process.exit(0);