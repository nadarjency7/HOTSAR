require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb+srv://HotStar:Jency@cluster0.d7jafnl.mongodb.net/HotStarDB?retryWrites=true&w=majority')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Connection Error:", err));

// Define MongoDB Schema & Model
const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    subscription: String
});

const User = mongoose.model('HotStar', UserSchema);

// API to Add Data
app.post('/addUser', async (req, res) => {
    const { name, email, phone, subscription } = req.body;
    const newUser = new User({ name, email, phone, subscription });
    
    try {
        await newUser.save();
        res.send("User Added Successfully!");
    } catch (err) {
        res.status(500).send("Error Adding User");
    }
});

// API to Get User Profile
app.get('/getUser', async (req, res) => {
    try {
        const user = await User.findOne();
        res.json(user);
    } catch (err) {
        res.status(500).send("Error Fetching User");
    }
});
const PORT = process.env.PORT || 3000;  // Change port to 3000

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is running');
});
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
});
