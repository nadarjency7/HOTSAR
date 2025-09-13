require('dotenv').config();
const { MongoClient } = require('mongodb');

// Get MongoDB URI from .env
const uri = process.env.MONGODB_URI;

if (!uri) {
    console.log("MongoDB URI NOT Found! Check your .env file.");
    process.exit(1);
}

async function testConnection() {
    try {
        const client = new MongoClient(uri);
        await client.connect();
        console.log("✅ Connected to MongoDB!");
        await client.close();
    } catch (error) {
        console.error("❌ MongoDB Connection Failed!", error);
    }
}

testConnection();