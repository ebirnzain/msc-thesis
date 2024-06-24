const mongoose = require("mongoose");
const {Experiment, Variant} = require("./models.js");
const initData = require("./init/initdb.js");

const uri = `mongodb://db_experimentservice:27017`;

class DB {
    constructor() {
        this.db = mongoose.connection;
        this.db.on("error", console.error.bind(console, "connection error:"));
        this.db.once("open", function () {
            console.log("Connected to db");
        });
    }

    async connect() {
        await mongoose.connect(uri, {useNewUrlParser: true, useUnifiedTopology: true});

        await Experiment.deleteMany({});
        for (let experiment of initData) {
            await Experiment.create(experiment);
        }
    }

    async close() {
        await mongoose.connection.close();
    }

    async getExperiments() {
        return mongoose.model("Experiment").find();
    }

    async getExperiment(id) {
        return mongoose.model("Experiment").findById(id);
    }

    async createExperiment(experiment) {
        return mongoose.model("Experiment").create(experiment);
    }

    async updateExperiment(id, experiment) {
        return mongoose.model("Experiment").findByIdAndUpdate(id, experiment);
    }

    async deleteExperiment(id) {
        return mongoose.model("Experiment").findByIdAndDelete(id);
    }

}

db = new DB();
db.connect()

module.exports = db;