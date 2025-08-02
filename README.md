# 🎬 Movie Explorer API

A backend service built with **Node.js**, **Express**, and **MongoDB**, integrated with the **TMDB API** to fetch and store movie data, including genres and top cast members. Users can filter, sort, and search movies.

---

## 🚀 Features

- ✅ Sync movies from TMDB (with genres and top 5 cast)
- ✅ Filter by genre, year
- ✅ Search by title or cast name
- ✅ Sort by popularity, vote, etc.
- ✅ Pagination support
- ✅ MongoDB (via Mongoose)

---

## 🔧 Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- TMDB API
- Axios
- Postman for testing

---

## 📦 API Endpoints
localhost:3000/api/v1/auth/login
localhost:3000/api/v1/auth/register
http://localhost:3000/api/v1/movies
http://localhost:3000/api/v1/movies?year=2025&genres=Action
http://localhost:3000/api/v1/movies?search=Tom
http://localhost:3000/api/v1/movies?sort_by=vote_average&order=desc
