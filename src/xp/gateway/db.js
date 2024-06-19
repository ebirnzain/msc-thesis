// mongo client

const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

client.connect().then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.log("Error connecting to MongoDB", err);
});

const db = client.db(process.env.MONGO_DB);

const getExperiments = async () => {
    return db.collection("experiments").find().toArray();
}