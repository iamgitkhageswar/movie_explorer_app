const mongoose = require('mongoose');

const CastSchema = new mongoose.Schema({
  tmdbId: { type: Number, unique: true }, // TMDB person ID
  name: String,
  character: String
});

module.exports = mongoose.model('Cast', CastSchema);
