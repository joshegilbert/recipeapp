require('dotenv').config();

const config = {
  // Server configuration
  server: {
    port: process.env.PORT || 8080,
    baseUrl: process.env.BASE_URL || `http://localhost:${process.env.PORT || 8080}`,
  },

  // MongoDB configuration
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017',
    dbName: process.env.MONGODB_DB || 'recipeapp',
  },

  // Email checking configuration (optional)
  email: {
    // checkInterval: 2 * 60 * 1000, // every 2 minutes
  },

  session: {
    secret: process.env.SESSION_SECRET || 'voiceJournalSecretKey123',
    expiryDays: process.env.SESSION_EXPIRY_DAYS || 30,
  },
};

module.exports = config;
