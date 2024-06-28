const mongoose = require("mongoose");
const {Experiment} = require("./models/experiment.js");
const {experiments, control} = require("./init/initData.js");
const {Variant} = require("./models/variant");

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
        for (let experiment of experiments) {
            await Experiment.create(experiment);
        }
        Variant.deleteMany({});
        await Variant.create(control);
    }

    async close() {
        await mongoose.connection.close();
    }

    async getExperiments(filters) {
        if (!filters) {
            filters = {};
        }

        if (filters.deployed) {
            filters.deployed = filters.deployed === "true";
        }
        console.log("Filters: ", filters);
        return mongoose.model("Experiment").find(filters);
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

    async getVariants(filters) {
        console.log("Get variants with filters: ", filters);
        if (!filters) {
            filters = {};
        }

        if (filters.isControl === "true") {
            filters["delta"] = 0;
        }

        filters = {};

        return mongoose.model("Variant").find(filters);
    }

}

db = new DB();
db.connect();

module.exports = db;