const {MongoClient} = require("mongodb");
const initdata = require("./initdb.js");

const uri = `mongodb://db_experimentservice:27017`;


const client = new MongoClient(uri)

client.connect().then(() => {
    console.log("Connection established");
    const db = client.db("experiments");
    const collection = db.collection("experiments");
    client.db("experiments").collection("experiments").deleteMany({}).then(() => {
        console.log("Collection cleared");
        collection.insertMany(initdata).then(() => {
            console.log("Initial data inserted");
            collection.find({}).toArray().then((data) => {
                console.log("Data: ", data);
            }).catch((err) => {
                console.log("Error reading data", err);
            });

        }).catch((err) => {
            console.log("Error inserting initial data", err);
        });
    }).catch((err) => {
        console.log("Error clearing collection", err);
    });
}).catch((err) => {
    console.log("Error connecting to DB", err);
});

async function getExperiments() {
    return client.db("experiments").collection("experiments").find({}).toArray();
}

async function getExperiment(id) {
    return client.db("experiments").collection("experiments").findOne({id: id});
}

async function createExperiment(experiment) {
    return client.db("experiments").collection("experiments").insertOne(experiment);
}

module.exports = {
    getExperiments,
    getExperiment,
    createExperiment
};
