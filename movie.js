const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect('mongodb+srv://your-mongodb-url', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Movie Schema
const MovieSchema = new mongoose.Schema({
    title: String,
    genre: String,
    rating: Number,
    releaseYear: Number
});

const Movie = mongoose.model('Movie', MovieSchema);

// ✅ Insert a Movie
app.post('/addMovie', async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        await newMovie.save();
        res.json({ success: true, message: "Movie added successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error adding movie", error });
    }
});

// ✅ Fetch Movies
app.get('/movies', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: "Error fetching movies", error });
    }
});

// ✅ Update a Movie
app.put('/updateMovie/:id', async (req, res) => {
    try {
        await Movie.findByIdAndUpdate(req.params.id, req.body);
        res.json({ success: true, message: "Movie updated successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error updating movie", error });
    }
});

// ✅ Delete a Movie
app.delete('/deleteMovie/:id', async (req, res) => {
    try {
        await Movie.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Movie deleted successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting movie", error });
    }
});

// Start Server
app.listen(5000, () => console.log("Server running on port 5000"));
