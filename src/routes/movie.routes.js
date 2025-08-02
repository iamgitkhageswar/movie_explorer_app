const express = require('express');
const router = express.Router();
const {getMovies } = require('../controllers/movie.controller.js');


router.get('/',getMovies);

module.exports = router;
