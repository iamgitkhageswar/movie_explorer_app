const express = require('express')
const app = express()
const port = 3000 || process.env.PORT
const bodyParser = require('body-parser')
const dotenv = require('dotenv').config()
const connectDb = require('./src/config/db')
const cors = require('cors');


//middleware
app.use(cors())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.json())
app.use("/api/v1/auth/", require('./src/routes/auth.routes'))
app.use("/api/v1/movies/", require('./src/routes/movie.routes.js'))

connectDb()
app.get('/', (req, res) => {
    res.send('Hello World!')
    })
app.listen(port, () => { 
    console.log(`Example app listening at http://localhost:${port}`)
}
);