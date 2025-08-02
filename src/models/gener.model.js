const mongoose = require('mongoose');

const GenreSchema = new mongoose.Schema({
  tmdbId: { type: Number, unique: true }, // TMDB genre ID
  name: String
});

module.exports = mongoose.model('Genre', GenreSchema);
