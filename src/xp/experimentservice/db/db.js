const {MongoClient} = require("mongodb");

const uri = "mongodb://experiment_db:27017";

const client = new MongoClient(uri);

client.connect().then(() => {
    console.log("Connection established");
}).catch((err) => {
    console.log("Error connecting to DB", err);
});
