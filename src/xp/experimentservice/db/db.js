const mongoose = require("mongoose");
const {Experiment} = require("./models/experiment.js");
const {experiments, control} = require("./init/initData.js");
const {Variant} = require("./models/variant");
const {VariantBuilder} = require("../services/variantBuilder");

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

        return mongoose.model("Experiment").find(filters);
    }

    async getExperiment(id) {
        return mongoose.model("Experiment").findById(id);
    }

    async createExperiment(experiment) {
        if (!experiment.variants) {
            experiment.variants = [];
        }
        experiment.variants = experiment.variants.map(v => new VariantBuilder(v).toModel());
        return mongoose.model("Experiment").create(experiment);
    }

    async updateExperiment(id, variant){
        let experiment = await mongoose.model("Experiment").findById(id);
        experiment.variants.push(new VariantBuilder(variant).toModel());
        return mongoose.model("Experiment").findByIdAndUpdate(id, experiment);
    }

    async deleteExperiment(id) {
        return mongoose.model("Experiment").findByIdAndDelete(id);
    }

    async getVariants(filters) {
        filters = {}; //TODO
        return mongoose.model("Variant").find(filters);
    }

}

db = new DB();
db.connect();

module.exports = db;