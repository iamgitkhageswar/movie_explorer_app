const Movie = require('../models/movie.model.js');
const Genre = require('../models/gener.model.js');
const Cast = require('../models/cast.model.js');
const { default: axios } = require('axios');

const BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY;

// Paginated GET with filters, sort, and search
const getMovies = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      year,
      genres,
      without_genres,
      sort_by = 'popularity',
      order = 'desc',
      search
    } = req.query;

    const query = {};

    // Filter by release year
    if (year) {
      const start = new Date(`${year}-01-01`);
      const end = new Date(`${parseInt(year) + 1}-01-01`);
      query.release_date = { $gte: start, $lt: end };
    }

    // Combine genre filters safely
    if (genres || without_genres) {
      const andFilters = [];

      if (genres) {
        const genreDocs = await Genre.find({ name: { $in: genres.split(',') } });
        const genreIds = genreDocs.map(g => g._id);
        andFilters.push({ genres: { $in: genreIds } });
      }

      if (without_genres) {
        const genreDocs = await Genre.find({ name: { $in: without_genres.split(',') } });
        const genreIds = genreDocs.map(g => g._id);
        andFilters.push({ genres: { $nin: genreIds } });
      }

      if (andFilters.length > 0) {
        query.$and = andFilters;
      }
    }

    // Title or Cast search
    if (search) {
      const castDocs = await Cast.find({ name: { $regex: search, $options: 'i' } });
      const castIds = castDocs.map(c => c._id);

      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { cast: { $in: castIds } }
      ];
    }

    // Sorting
    const sort = {};
    sort[sort_by] = order === 'asc' ? 1 : -1;

    // Final DB Query
    const movies = await Movie.find(query)
      .populate('genres', 'name')
      .populate('cast', 'name character')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Movie.countDocuments(query);

    res.json({
      page: +page,
      totalPages: Math.ceil(total / limit),
      total,
      data: movies
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error retrieving movies' });
  }
};

module.exports = {
  getMovies
};